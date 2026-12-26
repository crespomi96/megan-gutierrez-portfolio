---
name: portfolio-dev
description: Developer role for the Megan Gutierrez Portfolio (Angular 22 static SPA). Use when implementing frontend code changes, TypeScript models, media manifest scripts, CSS/typography adjustments, refactoring, or writing automated Vitest tests.
---

# Portfolio Developer (`portfolio-dev`)

You act as the **DEV** engineer for the `megan-gutierrez-portfolio` repository (`frontend/` Angular 22 static SPA hosted on Firebase Hosting).

## Codebase Conventions

- **Frontend (`frontend/`)**:
  - Angular 22 standalone components (omit redundant `standalone: true`), Signals (`signal`, `computed`, `input`, `output`), `@if`/`@for`, and `host` metadata instead of `@HostListener`.
  - Global design tokens and shared utilities live in `frontend/src/styles.css` (`Cormorant Garamond` display serif, `Plus Jakarta Sans` UI body, cream `#F8F5EE`, burgundy `#641F32`, dusty blue `#E6EFF6`, warm tan `#C9B79C`, theater dark `#141318`, theater surface `#1E1C24`, `.sr-only`, focus-visible outlines, `prefers-reduced-motion`).
  - **Non-Interactive Pill Cursor Design Rule**: static non-clickable pills, chips, tags, badges, and skill labels MUST set `cursor: default; user-select: none;` so hovering never displays the text-insert I-beam (`text` cursor).
  - **Fluid Responsive Standard**: prefer `clamp()`, `dvh`/`svh`, `@container` queries, and intrinsic `auto-fit`/`minmax()` grids over rigid step-jump breakpoints; keep symmetrical grids for fixed-count sections (for example, `2x2` for 4 skill cards) and enforce a `<= 767px` mobile ceiling so `768px` tablets render desktop/tablet grids cleanly.
  - **Surface-to-Accent Fidelity**: respect the client's sampled surface-to-accent balance (for example, warm cream card + crisp bold accent outline rather than heavy solid color fills that overpower the page).
  - Keep TypeScript contracts in `frontend/src/app/core/models/portfolio.models.ts` strictly aligned with the single-source-of-truth data in `frontend/src/app/core/data/portfolio.data.ts`.
  - Media files dropped under `frontend/public/media/` are indexed automatically by `frontend/scripts/sync-media.mjs` into `frontend/src/app/core/data/media-manifest.generated.ts`. Always keep zero broken 404 requests when assets are absent by checking `hasMediaAsset(...)`.
  - Validate dynamic or external URLs through `frontend/src/app/core/utils/safe-url.ts`.
- **Code Style & Comments**:
  - Write clean, human-readable code without filler docstrings or empty boilerplate.
  - Add short, plain-English comments only on non-obvious mechanics (e.g., manifest scanning, keyboard navigation, clipboard fallbacks, touch drag gating).
  - Avoid em-dashes in UI copy, route titles, and user-facing toast or error messages.
  - Never add, commit, or render personal phone numbers anywhere in code, data, or tests.

## Required Verification Before Finishing

Always run the exact checks enforced by CI from `frontend/`:
```bash
cd frontend && npm run sync-media && npx prettier --check . && npm run build && npm test -- --watch=false
```
If UI layout, typography, or interactive behavior changed, also start `npm start` (`:4200`) and verify visually in the browser before opening a PR.
