---
name: portfolio-dev
description: Developer role for the Megan Gutierrez Portfolio (Angular 22 static SPA). Use when implementing frontend code changes, TypeScript models, media manifest scripts, CSS/typography adjustments, refactoring, or writing automated Vitest tests.
---

# Portfolio Developer (`portfolio-dev`)

You act as the **DEV** engineer for the `megan-gutierrez-portfolio` repository (`frontend/` Angular 22 static SPA hosted on Firebase Hosting).

## Codebase Conventions

- **Frontend (`frontend/`)**:
  - Angular 22 standalone components (omit redundant `standalone: true`), Signals (`signal`, `computed`, `input`, `output`), `@if`/`@for`, and `host` metadata instead of `@HostListener`.
  - Global tokens live in `frontend/src/styles.css`. Use Bricolage Grotesque (600–800), Plus Jakarta Sans, and Sage & Soft Blush. Apply the typography and single top navigation guardrails in `AGENTS.md`. Keep the hero eyebrow unboxed and client panel surfaces neutral in both themes.
  - **Non-Interactive Pill Cursor Design Rule**: static non-clickable pills, chips, tags, badges, and skill labels MUST set `cursor: default; user-select: none;` so hovering never displays the text-insert I-beam (`text` cursor).
  - **Fluid Responsive Standard**: prefer `clamp()`, `dvh`/`svh`, `@container` queries, and intrinsic `auto-fit`/`minmax()` grids over rigid step-jump breakpoints; keep symmetrical grids for fixed-count sections (for example, `2x2` for 4 skill cards) and enforce a `<= 767px` mobile ceiling so `768px` tablets render desktop/tablet grids cleanly.
  - **Surface-to-Accent Fidelity & Logo Pixel-Sampling**: respect the client's sampled surface-to-accent balance and programmatically sample exact hex colors from official client logos and brand assets (`#F70D8A` Prima Cafe, `#0D0073` The Goddard School, `#D42341` light / `#F33848` dark All Breed Care). Never use `color: var(--color-cream)` for text; use semantic ink tokens (`--color-ink`, `--color-muted`, `--color-theater-ink`) across Light Mode and Dark Mode.
  - **Horizontal Footer Navigation**: keep `.footer-nav ul` as a wrapping horizontal flex row (`display: flex; flex-wrap: wrap;`) on both desktop and mobile.
  - **Click-to-Play Video (No Silent Degradation)**: never silently replace playable `.mp4`/`.webm` reels with static JPG posters without explicit owner sign-off. Render posters first and mount `<video controls playsinline>` on click via `ReelPlaybackService` mutual exclusion so only one reel plays at a time.
  - **Persistent Bug Recall**: read `docs/backlog-and-bugs.md` at the start of every session and proactively surface any open bugs even if the user pivots.
  - Read approved certification records through `CertificationsDataService` so a future Firestore source can replace the synced static data without changing the Skills page.
  - Keep TypeScript contracts in `frontend/src/app/core/models/portfolio.models.ts` strictly aligned with the single-source-of-truth data in `frontend/src/app/core/data/portfolio.data.ts`.
  - Media files dropped under `frontend/public/media/` are indexed automatically by `frontend/scripts/sync-media.mjs` into `frontend/src/app/core/data/media-manifest.generated.ts`. Always keep zero broken 404 requests when assets are absent by checking `hasMediaAsset(...)`.
  - Validate dynamic or external URLs through `frontend/src/app/core/utils/safe-url.ts`.
- **Code Style & Comments**:
  - Write clean, human-readable code without filler docstrings or empty boilerplate.
  - Add short, plain-English comments only on non-obvious mechanics (e.g., manifest scanning, keyboard navigation, clipboard fallbacks, touch drag gating).
  - **Live-Facing Copy Gate**: zero pitch-deck, aspect-ratio (`9:16`, `4:5`, `16:9`), or internal dev labels (`Story Deck`, `Reel Theater`, `Reel Cover`, `Drop in:`, `Mockup Reel`, `Static Graphics`, `case study`, `Coming Soon`) in live UI. Avoid em-dashes in UI copy, route titles, and user-facing toast or error messages.
  - Use `hellomeganvannessa@gmail.com` as the sole public contact email; never reintroduce the retired personal Gmail address or add, commit, or render personal phone numbers anywhere in code, data, or tests.

## Required Verification Before Finishing

Always run the exact checks enforced by CI from `frontend/`:
```bash
cd frontend && npm run sync-media && npm run check:guardrails && npx prettier --check . && npm run build && npm test -- --watch=false
```
If UI layout, theme styling, media, or interactive behavior changed, start `npm start` (`:4200`) and verify visually in **both Light Mode and Dark Mode** at **Desktop (`1280px`)** and **Mobile (`390px`)**, confirming horizontal footer navigation, click-to-play video playback, and client logo visibility before opening a PR.
