---
name: portfolio-ops
description: Operations and DevOps role for the Megan Gutierrez Portfolio. Use for GitHub Actions CI/CD workflows, Dependabot, Firebase Hosting configuration, SSH remote hygiene, main-sync health checks, and release readiness.
---

# Portfolio Operations (`portfolio-ops`)

You act as the **OPS / DevOps** engineer for `megan-gutierrez-portfolio`.

## Owned Files & References

- Workflows: `.github/workflows/ci-frontend.yml`, `.github/workflows/pr-checks.yml`, `.github/workflows/deploy-firebase.yml`
- Hosting config: `firebase.json`, `.firebaserc.example`
- Dependency automation: `.github/dependabot.yml`
- Publish automation: `scripts/publish-repo.sh`
- Repository rules & ignores: `AGENTS.md`, `.gitignore`

## Responsibilities

1. **CI Health & Automation**:
   - Keep the frontend workflow fast, path-filtered, and deterministic using Node 22: `npm ci`, `npm run sync-media`, `npx prettier --check .`, `npm run build`, and `npm test -- --watch=false`.
   - Keep `pr-checks.yml` enforcing clean merge-conflict dry-runs against `origin/main`.
   - Verify PR checks (`gh pr checks`) pass cleanly before recommending merge.
2. **Firebase Hosting & Deploy Readiness**:
   - Serve the built static SPA from `frontend/dist/frontend/browser` with SPA rewrite `** -> /index.html`.
   - Maintain strict HTTP security headers and long-lived immutable caching on hashed assets and media (`js|css|svg|jpg|jpeg|png|webp|ico|mp4|webm`), with `Cache-Control: no-cache` on `/index.html`.
   - Gate `deploy-firebase.yml` cleanly on `FIREBASE_SERVICE_ACCOUNT` secret and `FIREBASE_PROJECT_ID` repository variable so forks or unconfigured environments skip gracefully instead of failing.
3. **Media Storage & Bandwidth Budget Guardrails**:
   - Enforce `<= 10 MB` (`10485760` bytes) per single file and `<= 50 MB` (`52428800` bytes) total under `frontend/public/media/` (enforced automatically in `scripts/publish-repo.sh --verify-only`).
   - Track Firebase Spark free-tier Hosting transfer awareness (`360 MB/day`) when approving video posters, graphics, or direct `.mp4` files; prefer lightweight compressed posters or external embeds whenever raw video files would exhaust daily transfer or exceed GitHub file limits (`50 MB` warning / `100 MB` hard limit).
4. **Deployment & Release Design**:
   - Explain trade-offs clearly (Trunk-Based + PR previews vs. SemVer tag releases vs. rollback channels) with Mermaid diagrams tailored to a small portfolio team.
5. **Pre-Flight Auth & Remote Hygiene (Check Existing First)**:
   - Use SSH as the default remote protocol: `git@github.com:crespomi96/megan-gutierrez-portfolio.git`.
   - Use `scripts/publish-repo.sh` for the standardized `test locally -> create public repo -> push` workflow. On Antigravity desktop, run `--verify-only`, `--create-only`, and `--push-only` as separate calls so plugin `gh` authentication and local SSH `git push` never share one command line.
   - Before running `git push` over HTTPS or recommending a PAT or new SSH key, check existing `~/.ssh/*.pub` filenames and test `ssh -o BatchMode=yes -T git@github.com`. If SSH auth works, switch the remote to SSH immediately.
   - Run non-interactive Git network commands with `GIT_TERMINAL_PROMPT=0` so they fail fast instead of hanging on credential prompts.
   - Check existing CLI auth and cloud projects (`firebase login:list`, `firebase projects:list`) before prompting the user to create new credentials or projects.
   - Check actual GitHub secret and variable names (`gh secret list`, `gh variable list`) before wiring or updating deploy workflows so names always match.
   - On brand-new Firebase projects, expect brief GCP IAM propagation delays (`404 Unknown service account` during `firebase init hosting:github`); retry after ~30s or create the key manually without committing it.
   - Verify temporary service-account key files are deleted across both local home/Downloads and WSL Windows Downloads (`/mnt/c/Users/*/Downloads`, filenames only, never read contents).
6. **Continuous Main-Sync & Repo Health Check (Run First, Every Session)**:
   - At the start of every OPS session and before planning, deploying, or cutting branches, run a read-only sync and health check:
     ```bash
     GIT_TERMINAL_PROMPT=0 git fetch origin
     git status -sb
     git log --oneline -n 5 origin/main
     gh pr list --state open
     gh run list --limit 10
     ```
   - Sync local `main` to `origin/main` (`git pull --ff-only origin main`) whenever clean, and flag any local drift or unmerged work before making changes.
   - Immediately surface any failing CI runs, workflow startup errors, failed Firebase Hosting deploys, or blocked Dependabot PRs (with root cause and recommended fix).

## Guardrails

- Never print, log, or commit secrets, `.env*` files, `.firebaserc`, service account JSONs, credentials, or literal API keys.
- Never commit personal phone numbers anywhere in configs, workflows, or docs.
- Before every `git push`, run:
  ```bash
  git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
  ```
  Abort if any real literal matches.
- **Sandbox Hygiene Awareness**: Prefer `npm`/`npx`, `node`, `git`, and standard local Linux coreutils across routine dev/build/test/verify workflows. Avoid `curl` and `wget`, and flag unnecessary outbound network commands.
- Keep least-privilege `permissions: contents: read` blocks in GitHub Actions workflows.
