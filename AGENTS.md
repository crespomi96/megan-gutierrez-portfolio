---
description: Core operational, privacy, and workflow rules for Megan Gutierrez Portfolio agents.
---

# Megan Gutierrez Portfolio Agent Rules

## Check Existing Setup & Auth First (Fail Fast, Don't Hang)

Before asking the user to generate new keys/tokens or running commands that can hang waiting for interactive input:

1. **GitHub Push / Remote Auth (`portfolio-ops` & all agents)**:
   - Use SSH as the primary remote protocol: `git@github.com:crespomi96/megan-gutierrez-portfolio.git`.
   - Before running `git push` against an `https://github.com/...` remote when `git config credential.helper` is unset, check `~/.ssh/` (filenames and `*.pub` only, never read or print private keys) and run `ssh -o BatchMode=yes -T git@github.com`.
   - If SSH authentication succeeds for the repo owner, switch `origin` to `git@github.com:crespomi96/megan-gutierrez-portfolio.git` and push directly instead of hanging on HTTPS credentials or asking the user to create a PAT.
   - Prefix non-interactive Git network commands with `GIT_TERMINAL_PROMPT=0` so missing credentials fail immediately instead of hanging.
   - Standard publish flow (`test locally -> create public repo -> push local repo`): use `./scripts/publish-repo.sh`. On Antigravity desktop, keep `gh` API commands and SSH `git push` commands separate by running `--verify-only`, `--create-only`, and `--push-only` as separate calls so plugin `gh` auth and local SSH keys never collide.
2. **Existing Resources & CLI Auth First**:
   - Always inspect existing local configs and authenticated CLIs (e.g., `~/.ssh/`, `firebase login:list`, `firebase projects:list`, `.firebaserc`) before proposing or creating new keys, tokens, or cloud projects.
3. **Secrets Hygiene (Zero Key Literals in Git)**:
   - Never print, log, or commit private keys (`~/.ssh/id_*`), service account JSONs, `.env*`, `.firebaserc`, tokens, or literal Google/Firebase API keys.
   - Keep Firebase Hosting configuration out of tracked source code (`.firebaserc` is gitignored; copy from `.firebaserc.example` locally).
   - Before every `git push` or security sign-off, run a secret-pattern scan against tracked/staged files:
     ```bash
     git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
     ```
     Abort immediately if any real literal matches.
4. **Privacy Rule (No Personal Phone Numbers)**:
   - Never add, hardcode, commit, or render personal phone numbers anywhere in source code, data files, metadata, documentation, commit messages, or tests.
   - Public contact flows must use email (`mailto:`) and verified social profile links only.
5. **Consistent Main Sync & OPS Health Checks**:
   - Before starting new work in any session, run `GIT_TERMINAL_PROMPT=0 git fetch origin` and check drift against `origin/main` so work never builds on stale commits.
   - `portfolio-ops` must consistently check `origin/main`, open PRs (`gh pr list`), and recent GitHub Actions runs (`gh run list`) and surface any failing CI, deploy, or Dependabot issues immediately.
6. **Copy & Style Baseline**:
   - Avoid em-dashes in UI copy, route titles, metadata, and user-facing messages; use commas, periods, or colons instead.
7. **Local Sandbox Hygiene (npm & Coreutils First)**:
   - Standard development, build, test, and verification sessions should stick to `npm`/`npx`, `node`, `git`, and local Linux coreutils. Avoid `curl` and `wget` in routine workflows; `portfolio-ops` monitors sandbox hygiene and flags unnecessary outbound network commands.
