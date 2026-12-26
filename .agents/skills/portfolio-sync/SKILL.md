---
name: portfolio-sync
description: Utility command skill for switching devices on Megan Gutierrez Portfolio. Use when the user switches computers or says "sync device", "switch device", "catch up to main", or "git pull" to safely pull origin/main, guard dirty files and unpushed branches, refresh frontend dependencies when changed, and summarize repo status.
---

# Portfolio Device Sync (`portfolio-sync`)

> **Utility Command Skill**: This is a repeatable device-switching utility that complements the repository team roles defined in `portfolio-pm`.

Use this skill whenever the owner or collaborator switches devices and wants to catch up cleanly with `origin/main`.

## Safe Sync Procedure

Run these steps from the repository root in order:

1. **Dirty-Tree Guard**:
   ```bash
   git status --porcelain
   ```
   If any uncommitted changes appear, stop before switching branches or pulling. Report the exact modified files and offer safe stash or commit options.

2. **Non-Interactive Fetch (SSH Remote)**:
   ```bash
   GIT_TERMINAL_PROMPT=0 git fetch --prune origin
   ```
   If `origin` uses HTTPS and hangs or fails credentials, verify SSH auth (`ssh -o BatchMode=yes -T git@github.com`) and switch to `git@github.com:crespomi96/megan-gutierrez-portfolio.git` if authorized.

3. **Unpushed-Branch Guard**:
   ```bash
   git branch -vv
   git log --oneline origin/main..HEAD
   ```
   If currently on a feature branch with commits not yet in `origin/main`, stop and confirm before switching to `main` (those commits remain on the feature branch).

4. **Safe Fast-Forward Pull**:
   ```bash
   git switch main
   git pull --ff-only origin main
   ```

5. **Safe Merged-Branch Cleanup (Optional)**:
   List local branches whose remote tracking branch is `[gone]` and remove only fully merged branches using safe `git branch -d` (never `-D`).

6. **Smart Frontend Dependency Refresh**:
   If `frontend/package.json` or `frontend/package-lock.json` changed in the pulled commit range, run:
   ```bash
   cd frontend && npm ci && npm run sync-media
   ```
   Otherwise just run `cd frontend && npm run sync-media` if new media assets arrived.

7. **Status Banner**:
   Report the updated commit range, latest 5 commits on `origin/main`, clean working tree confirmation, and current open PRs / recent runs:
   ```bash
   git log --oneline -n 5 origin/main
   gh pr list --state open
   gh run list --limit 5
   ```

## Guardrails

- Never run `git reset --hard`, `git checkout -- .`, or `git clean -fd` unless the owner explicitly asks to discard local edits.
- Never print or commit secrets, `.env*`, `.firebaserc`, or personal phone numbers.
