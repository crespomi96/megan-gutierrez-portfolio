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
4. **Privacy Rule (Sole Public Email & No Personal Phone Numbers)**:
   - Never add, hardcode, commit, or render personal phone numbers anywhere in source code, data files, metadata, documentation, commit messages, or tests.
   - Use `hellomeganvannessa@gmail.com` as the **sole public contact email** everywhere (`mailto:` links, footer, contact copy, and tests). Never reintroduce the retired personal Gmail address anywhere in tracked files (enforced automatically by `npm run check:guardrails` and `./scripts/publish-repo.sh --verify-only`).
   - Public contact flows must use email (`mailto:`) and verified social profile links only.
5. **Consistent Main Sync & OPS Health Checks**:
   - Before starting new work in any session, run `GIT_TERMINAL_PROMPT=0 git fetch origin` and check drift against `origin/main` so work never builds on stale commits.
   - `portfolio-ops` must consistently check `origin/main`, open PRs (`gh pr list`), and recent GitHub Actions runs (`gh run list`) and surface any failing CI, deploy, or Dependabot issues immediately.
6. **Copy & Style Baseline**:
   - Avoid em-dashes in UI copy, route titles, metadata, and user-facing messages; use commas, periods, or colons instead.
7. **Local Sandbox Hygiene (npm & Coreutils First)**:
   - Standard development, build, test, and verification sessions should stick to `npm`/`npx`, `node`, `git`, and local Linux coreutils. Avoid `curl` and `wget` in routine workflows; `portfolio-ops` monitors sandbox hygiene and flags unnecessary outbound network commands.

## Permanent Guardrails

1. **No Silent Degradation & Mandatory Clarification**:
   - Never silently replace playable video with static images, skip requested features, or stub behaviors to hit budgets or pass tests without explicit owner sign-off. Ask to clarify whenever requirements are ambiguous.
2. **Live-Facing Copy Gate**:
   - Zero pitch-deck, aspect-ratio (`9:16`, `4:5`, `16:9`), or internal dev labels (`Story Deck`, `Reel Theater`, `Reel Cover`, `Drop in:`, `Mockup Reel`, `Static Graphics`, `case study`, `Coming Soon`) in live UI.
3. **Logo Pixel-Sampling & Dual-Theme Contrast**:
   - Sample exact hex colors programmatically from official client logos and brand assets (`#F70D8A` Prima Cafe, `#0D0073` The Goddard School, `#D42341` light / `#F33848` dark All Breed Care) and never use `color: var(--color-cream)` for text.
4. **Dual-Theme & Multi-Viewport Visual QA**:
   - Before opening a PR, verify BOTH Light Mode and Dark Mode in the browser at Desktop (`1280px`) and Mobile (`390px`) including horizontal footer navigation, video playback, and logo visibility.
5. **Persistent Bug & Backlog Recall**:
   - Read `docs/backlog-and-bugs.md` at the start of every session and proactively resurface any open bug even if the user pivots to another topic.
6. **One Mobile Web Navigation**:
   - At widths up to `767px`, use one sticky top row for Home, About, Work, Skills, and Contact. Every link needs a tap target at least `44px` in both dimensions. Check zero horizontal overflow at `375px` and `390px`. Do not add a second primary menu, navigation drawer, or `mobile-dock`.
7. **Typography and Client Panels**:
   - Use Bricolage Grotesque (600–800) for display text and Plus Jakarta Sans for body text. Disable ligatures with `font-variant-ligatures: none` and `font-feature-settings: 'liga' 0, 'clig' 0`. Never set `text-rendering: optimizeLegibility`.
   - Use Sage & Soft Blush for portfolio chrome. Leave the hero eyebrow unboxed. Keep Home Client Spotlights and work page panels neutral across themes. Limit client colors to brand accents and logo treatments.
8. **Copy and Certifications**:
   - Welcome all industries alongside Megan's actual fitness, hospitality, education, and pet care experience. Keep email and Copy Email available while the Google Form is pending.
   - Read approved certification records through `CertificationsDataService`. Keep data free of unverified credentials, and preserve the service interface when introducing a remote data source.
