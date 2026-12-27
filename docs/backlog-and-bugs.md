# Backlog and Bug Tracker

This file is the single persistent tracker for **open bugs** and **deferred feature or operations TODOs** on the Megan Gutierrez Portfolio website. It exists so issues never quietly disappear when conversations reset or priorities shift.

## Table of Contents

- [Persistent Recall Workflow (Visual Map)](#persistent-recall-workflow-visual-map)
- [Open Bugs (Proactively Surface Every Session)](#open-bugs-proactively-surface-every-session)
  - [Current Open Bugs](#current-open-bugs)
  - [Resolved Hotfix Log](#resolved-hotfix-log)
- [Feature and Ops TODOs (Deferred by Owner)](#feature-and-ops-todos-deferred-by-owner)
- [Quick Technical Note (For Developers and Agents)](#quick-technical-note-for-developers-and-agents)

---

## Persistent Recall Workflow (Visual Map)

```mermaid
flowchart TD
    Start["New session starts (any agent role)"]
    Read["Read docs/backlog-and-bugs.md first"]
    Check{"Any open bugs listed?"}
    Surface["Proactively surface open bugs before switching topics"]
    Fix["Fix bug, verify Light/Dark and Desktop/Mobile QA, run check:guardrails"]
    Close["Move bug to Resolved Hotfix Log with verification date"]
    Proceed["Proceed with owner's requested task"]

    Start --> Read
    Read --> Check
    Check -- "Yes" --> Surface
    Surface --> Fix
    Fix --> Close
    Surface -- "Owner defers for now" --> Proceed
    Check -- "No" --> Proceed
```

---

## Open Bugs (Proactively Surface Every Session)

> **Mandatory Rule:** Any newly reported bug must be added to **Current Open Bugs** right away. Every agent must read this file at the start of every session and proactively bring open bugs back up, even when the user shifts focus to another topic, until each bug is fixed, verified in the browser (Light Mode and Dark Mode at Desktop `1280px` and Mobile `390px`), and moved into the Resolved Hotfix Log.

### Current Open Bugs

_None open right now._ All six issues from the live-site hotfix have been resolved on branch `hotfix/live-site-bugs-and-guardrails`.

### Resolved Hotfix Log

| ID | Bug Summary | Root Cause | Fix Applied | Status |
| --- | --- | --- | --- | --- |
| BUG-001 | Home Client Spotlights card locked to dark theater styling with unreadable dark-on-dark text | Home preview forced `data-surface="theater"` and mixed `--color-theater-bg` with `color: var(--color-cream)` text tokens | Removed `data-surface="theater"` and dark-only button classes on Home; styled clean Light Mode and Dark Mode cards keyed by `[data-client]` using semantic ink tokens (`--color-ink`, `--color-muted`) and zero `color: var(--color-cream)` rules | Resolved (pending live deploy) |
| BUG-002 | Footer `Explore` links stacked vertically instead of sitting horizontally | `.footer-nav ul` used `display: grid` instead of a wrapping horizontal flex row | Switched `.footer-nav ul` to `display: flex; flex-wrap: wrap;` on desktop and mobile while preserving `44px` minimum tap targets and adjusted desktop `.footer-grid` column widths | Resolved (pending live deploy) |
| BUG-003 | Reels downgraded to static JPG posters without explicit owner sign-off | Reels were kept as poster-only images with `"Reel Cover"` chips instead of harvesting and compressing the real playable `.mp4` videos | Harvested and SHA-256 matched all 12 Canva `.mp4` videos, compressed them with `ffmpeg` within budget caps, and implemented click-to-play `<video>` playback with `ReelPlaybackService` mutual exclusion (posters load first, video mounts on tap) | Resolved (pending live deploy) |
| BUG-004 | Pitch-deck, aspect-ratio, and internal developer labels leaked into live UI | Prototype phrases (`Story Deck`, `Reel Theater`, `Reel Cover`, `Drop in:`, `Mockup Reel`, `Static Graphics`, `case study`, `Coming Soon`, `9:16`) remained in visible templates and data | Replaced with natural client-facing copy (`Client Spotlights`, `Client Work`, `Social Graphics`, `Campaign Snapshot`, `View Spotlight`) and added automated copy gates in `frontend/scripts/check-guardrails.mjs` and Vitest guardrail specs | Resolved (pending live deploy) |
| BUG-005 | Retired personal Gmail address remained in live site config and docs | Early setup used a personal Gmail account instead of Megan's public portfolio contact address | Replaced every active reference with `hellomeganvannessa@gmail.com` across data, templates, tests, and docs, and added a repo-wide non-literal regex guardrail in `check-guardrails.mjs` and `scripts/publish-repo.sh` | Resolved (pending live deploy) |
| BUG-006 | All Breed Care red accent did not match the official client logo | Earlier palette used an eyeballed crimson (`#C83232`) instead of pixel-sampling the official logo | Pixel-sampled the official All Breed Care logo PNG and updated tokens to `#D42341` (Light Mode) and `#F33848` (Dark Mode), plus added subtle clickable verification logos for All Breed Care and The Goddard School | Resolved (pending live deploy) |

---

## Feature and Ops TODOs (Deferred by Owner)

These items are intentionally deferred and should **not** be implemented silently without owner approval:

| ID | Item | Details / Next Action | Owner Dependency |
| --- | --- | --- | --- |
| TODO-001 | Add direct TikTok / Instagram video URLs for all 12 reels | Populate `socialUrl` (and `platformLabel`) for each reel inside `frontend/src/app/core/data/portfolio.data.ts`. The click-to-play card automatically shows a safe **Watch on** link once a valid `https://` URL is present. | Pending live post links from Megan |
| TODO-002 | Evaluate optional public git history purge for the retired personal Gmail address | Pre-hotfix commits on public `main` still contain the retired personal Gmail address in git history. Purging it requires rewriting git history and force-pushing `main` (coordinate with any collaborators or open PRs first). | Owner decision required before rewriting history |
| TODO-003 | Custom domain migration off `mvannessag.web.app` | Set up a custom domain in Firebase Hosting, update DNS records, and refresh live URL checks in `.github/workflows/weekly-health.yml` and documentation once Megan chooses a domain. | Pending domain selection by Megan |
| TODO-004 | Phase 4 optional Google Form contact integration | Build a styled native Angular inquiry form on `/contact` submitting to Google Forms behind the scenes while keeping `mailto:` and Copy Email visible. Full spec: [`docs/contact-form-plan.md`](contact-form-plan.md). | Deferred until post-hotfix launch |

---

## Quick Technical Note (For Developers and Agents)

- Every agent skill (`.agents/skills/*/SKILL.md`) and `AGENTS.md` mandates reading this file at session start.
- Automated enforcement lives in `frontend/scripts/check-guardrails.mjs` (`npm run check:guardrails`), Vitest guardrail suites under `frontend/src/app/guardrails/`, `scripts/publish-repo.sh --verify-only`, and GitHub Actions workflows (`.github/workflows/ci-frontend.yml`, `deploy-firebase.yml`, `weekly-health.yml`).
- Never write the literal retired personal Gmail address or any personal phone number inside this tracker; reference the retired address descriptively only.
