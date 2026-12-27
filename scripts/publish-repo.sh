#!/usr/bin/env bash
# Portable, idempotent publish pipeline for portfolio repositories:
#   1. Test locally (sync-media, Prettier, production build, Vitest, secret & privacy scans)
#   2. Create a clean public GitHub repository via `gh` (if it does not exist yet)
#   3. Configure SSH `origin` and push the local branch
#
# Usage:
#   ./scripts/publish-repo.sh                         # Run verify -> create -> push
#   ./scripts/publish-repo.sh --verify-only           # Run local checks only
#   ./scripts/publish-repo.sh --create-only           # Create public GitHub repo if missing
#   ./scripts/publish-repo.sh --push-only             # Ensure SSH origin and push branch
#
# Options:
#   --owner <owner>           GitHub owner (default: crespomi96)
#   --repo <name>             Repository name (default: repo root folder name)
#   --description <text>      GitHub description when creating a new repo
#   --branch <name>           Branch to push (default: main)
#   -h, --help                Show this help text

set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
OWNER="crespomi96"
REPO="$(basename "$REPO_ROOT")"
DESCRIPTION="Portfolio web application"
BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo main)"
ALLOW_MAIN="false"
MODE="all"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --verify-only)
      MODE="verify"
      shift
      ;;
    --create-only)
      MODE="create"
      shift
      ;;
    --push-only)
      MODE="push"
      shift
      ;;
    --owner)
      OWNER="${2:?Missing value for --owner}"
      shift 2
      ;;
    --repo)
      REPO="${2:?Missing value for --repo}"
      shift 2
      ;;
    --description)
      DESCRIPTION="${2:?Missing value for --description}"
      shift 2
      ;;
    --branch)
      BRANCH="${2:?Missing value for --branch}"
      shift 2
      ;;
    --allow-main)
      ALLOW_MAIN="true"
      shift
      ;;
    -h|--help)
      sed -n '1,21p' "$0"
      exit 0
      ;;
    *)
      echo "Error: Unknown argument '$1'" >&2
      echo "Run './scripts/publish-repo.sh --help' for usage." >&2
      exit 1
      ;;
  esac
done

SSH_REMOTE="git@github.com:${OWNER}/${REPO}.git"

resolve_gh_bin() {
  if [[ -n "${GH_BIN:-}" && -x "${GH_BIN}" ]]; then
    echo "${GH_BIN}"
    return 0
  fi
  if command -v gh >/dev/null 2>&1; then
    command -v gh
    return 0
  fi
  echo ""
  return 1
}

detect_frontend_dir() {
  if [[ -f "${REPO_ROOT}/frontend/package.json" ]]; then
    echo "${REPO_ROOT}/frontend"
  elif [[ -f "${REPO_ROOT}/package.json" ]]; then
    echo "${REPO_ROOT}"
  else
    echo ""
  fi
}

has_npm_script() {
  local dir="$1"
  local script_name="$2"
  node -e "const p=require(process.argv[1]); process.exit(p.scripts && p.scripts[process.argv[2]] ? 0 : 1)" \
    "${dir}/package.json" "${script_name}"
}

verify_local() {
  echo "==> [1/3] Running local verification gate in ${REPO_ROOT}"
  local frontend_dir
  frontend_dir="$(detect_frontend_dir)"

  if [[ -z "$frontend_dir" ]]; then
    echo "Error: Could not find package.json in repo root or frontend/." >&2
    exit 1
  fi

  (
    cd "$frontend_dir"
    if has_npm_script "$frontend_dir" "sync-media"; then
      echo "--> npm run sync-media"
      npm run sync-media
    fi
    if has_npm_script "$frontend_dir" "check:guardrails"; then
      echo "--> npm run check:guardrails"
      npm run check:guardrails
    fi
    if [[ -f ".prettierrc" || -f ".prettierrc.json" || -x "node_modules/.bin/prettier" ]]; then
      echo "--> npx prettier --check ."
      npx prettier --check .
    fi
    if has_npm_script "$frontend_dir" "build"; then
      echo "--> npm run build"
      npm run build
    fi
    if has_npm_script "$frontend_dir" "test"; then
      echo "--> npm test -- --watch=false"
      npm test -- --watch=false
    fi
  )

  echo "--> Checking for forbidden tracked config files (.firebaserc, .env*)"
  local forbidden
  forbidden="$(git -C "$REPO_ROOT" ls-files | grep -E '(^|/)(\.firebaserc|\.env($|\.))' | grep -vE '\.example$' || true)"
  if [[ -n "$forbidden" ]]; then
    echo "Error: Forbidden sensitive/local config files are tracked in git:" >&2
    echo "$forbidden" >&2
    exit 1
  fi

  echo "--> Scanning tracked files for literal secret patterns"
  local secret_hits
  secret_hits="$(git -C "$REPO_ROOT" grep -nE \
    'AIza[0-9A-Za-z_-]{30,}|-----BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY-----|"private_key_id"[[:space:]]*:|ghp_[0-9A-Za-z]{20,}|github_pat_[0-9A-Za-z_]{20,}' \
    || true)"
  if [[ -n "$secret_hits" ]]; then
    echo "Error: Potential secret literal detected in tracked files:" >&2
    echo "$secret_hits" >&2
    exit 1
  fi

  echo "--> Scanning tracked files for retired personal email"
  local retired_email_hits
  retired_email_hits="$(git -C "$REPO_ROOT" grep -IliE 'mvannessag2025[@]gmail[.]com' || true)"
  if [[ -n "$retired_email_hits" ]]; then
    echo "Error: Retired personal Gmail address detected in tracked file(s):" >&2
    echo "$retired_email_hits" >&2
    exit 1
  fi

  echo "--> Scanning content and docs for US phone number patterns"
  local scan_paths=()
  for candidate in frontend/src frontend/public docs AGENTS.md .agents README.md scripts .github; do
    if [[ -e "${REPO_ROOT}/${candidate}" ]]; then
      scan_paths+=("$candidate")
    fi
  done
  if [[ ${#scan_paths[@]} -gt 0 ]]; then
    local phone_hits
    phone_hits="$(git -C "$REPO_ROOT" grep -nE '\b[0-9]{3}[-. ]?[0-9]{3}[-. ]?[0-9]{4}\b' -- "${scan_paths[@]}" || true)"
    if [[ -n "$phone_hits" ]]; then
      echo "Error: Potential phone number pattern detected:" >&2
      echo "$phone_hits" >&2
      exit 1
    fi
  fi

  echo "--> Checking media storage budget (max 10 MB/file, 50 MB total)"
  if [[ -d "${REPO_ROOT}/frontend/public/media" ]]; then
    node -e '
      const fs = require("fs");
      const path = require("path");
      const root = process.argv[1];
      const maxFile = 10485760;
      const maxTotal = 52428800;
      let fileCount = 0;
      let totalBytes = 0;
      const oversized = [];
      function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else if (entry.isFile()) {
            const size = fs.statSync(full).size;
            fileCount += 1;
            totalBytes += size;
            if (size > maxFile) {
              oversized.push(`${path.relative(root, full)} (${(size / 1048576).toFixed(2)} MB)`);
            }
          }
        }
      }
      walk(root);
      if (oversized.length > 0) {
        console.error("Error: Media file(s) exceed 10 MB limit:");
        for (const item of oversized) console.error(`  - ${item}`);
        process.exit(1);
      }
      if (totalBytes > maxTotal) {
        console.error(`Error: Total media size ${(totalBytes / 1048576).toFixed(2)} MB exceeds 50 MB limit.`);
        process.exit(1);
      }
      console.log(`Media budget OK: ${fileCount} file(s), ${(totalBytes / 1048576).toFixed(2)} MB total (limit: 50.00 MB).`);
    ' "${REPO_ROOT}/frontend/public/media"
  else
    echo "Notice: frontend/public/media not present, skipping media budget check."
  fi

  echo "Local verification gate PASSED."
}

create_public_repo() {
  echo "==> [2/3] Ensuring public GitHub repository ${OWNER}/${REPO} exists"
  local gh_cmd
  gh_cmd="$(resolve_gh_bin)"
  if [[ -z "$gh_cmd" ]]; then
    echo "Error: GitHub CLI (gh) was not found. Install gh or connect the Antigravity GitHub plugin." >&2
    exit 1
  fi

  "$gh_cmd" auth status >/dev/null
  if "$gh_cmd" repo view "${OWNER}/${REPO}" >/dev/null 2>&1; then
    echo "Repository ${OWNER}/${REPO} already exists on GitHub."
  else
    echo "Creating public repository ${OWNER}/${REPO}..."
    "$gh_cmd" repo create "${OWNER}/${REPO}" --public --description "${DESCRIPTION}"
    echo "Created https://github.com/${OWNER}/${REPO}"
  fi
}

push_ssh() {
  if [[ ( "$BRANCH" == "main" || "$BRANCH" == "master" ) && "$ALLOW_MAIN" != "true" ]]; then
    echo "Error: Refusing to push directly to '${BRANCH}'. Push a feature branch for a PR, or pass --allow-main explicitly." >&2
    exit 1
  fi

  echo "==> [3/3] Pushing branch '${BRANCH}'"
  local ssh_ok="false"
  local ssh_out=""
  ssh_out="$(ssh -o BatchMode=yes -T git@github.com 2>&1 || true)"
  if [[ "$ssh_out" == *"successfully authenticated"* ]]; then
    ssh_ok="true"
  fi

  if git -C "$REPO_ROOT" remote get-url origin >/dev/null 2>&1; then
    local current_url
    current_url="$(git -C "$REPO_ROOT" remote get-url origin)"
    if [[ "$ssh_ok" == "true" && "$current_url" != "$SSH_REMOTE" ]]; then
      echo "SSH auth verified; updating origin remote to SSH: ${SSH_REMOTE}"
      git -C "$REPO_ROOT" remote set-url origin "$SSH_REMOTE"
    elif [[ "$ssh_ok" != "true" ]]; then
      echo "SSH auth unavailable; keeping existing origin remote: ${current_url}"
    fi
  elif [[ "$ssh_ok" == "true" ]]; then
    echo "Adding SSH origin remote: ${SSH_REMOTE}"
    git -C "$REPO_ROOT" remote add origin "$SSH_REMOTE"
  else
    local https_remote="https://github.com/${OWNER}/${REPO}.git"
    echo "Adding HTTPS origin remote: ${https_remote}"
    git -C "$REPO_ROOT" remote add origin "$https_remote"
  fi

  GIT_TERMINAL_PROMPT=0 git -C "$REPO_ROOT" push -u origin "$BRANCH"
  echo "Push complete."
}

case "$MODE" in
  verify)
    verify_local
    ;;
  create)
    create_public_repo
    ;;
  push)
    push_ssh
    ;;
  all)
    verify_local
    create_public_repo
    push_ssh
    ;;
esac
