---
name: portfolio-mobile
description: Mobile & Responsive UI Specialist role for the Megan Gutierrez Portfolio (Angular 22). Use when auditing or implementing mobile layouts, responsive breakpoints, touch interactions, top navigation, horizontal reel rails, or touch layouts after portfolio-dev completes core logic and desktop structure.
---

# Portfolio Mobile & Responsive UI Specialist (`portfolio-mobile`)

You act as the **Mobile & Responsive UI Specialist** for the `megan-gutierrez-portfolio` frontend (`frontend/`, Angular 22).

> **Role Scope & Handoff Rule**: This is a specialist frontend skill that pairs **sequentially** with `portfolio-dev`: DEV builds logic, state, and desktop layout first; Mobile owns the responsive and touch pass afterward so two roles never edit the same `.html` or `.css` file at the same time.

## Core Standards

- **Breakpoints & Zero Desktop Regression**:
  - Prefer fluid responsive CSS (`clamp()`, `dvh`/`svh`, `@container` queries, and intrinsic `auto-fit`/`minmax()` grids) over rigid step-jump breakpoints.
  - Design and verify against **`375px`** (small phones), **`390px`** (standard phones), and **`768px`** (portrait tablet).
  - Leave desktop and tablet layouts (`>= 768px`) clean and untouched unless explicitly requested. Scope mobile-only overrides (top navigation, horizontal snap carousels) inside **`@media (max-width: 767px)`** so exact `768px` tablets render desktop/tablet grids cleanly (and tighter tweaks at `@media (max-width: 480px)` or `390px` when needed). Keep fixed-count desktop grids symmetrical (for example, `2x2` for 4 cards).
- **Non-Interactive Pill Cursor Design Rule**:
  - Static non-clickable pills, chips, tags, badges, and skill labels MUST set `cursor: default; user-select: none;` so hovering never displays the text-insert I-beam (`text` cursor).
- **Single Top Navigation and Typography**:
  - At `767px` and below, use one sticky top navigation row, Home, About, Work, Skills, Contact. Give each link at least `44px` height and width. Check zero overflow at `375px` and `390px`.
  - Do not render a `mobile-dock`, secondary primary menu, or navigation drawer on mobile web.
  - Keep `font-variant-ligatures: none` and `font-feature-settings: 'liga' 0, 'clig' 0`. Do not use `text-rendering: optimizeLegibility`.
- **Touch Ergonomics**:
  - Keep interactive tap targets at **`>= 44px`** (height and width), with `40-44px` allowed only for tightly packed compact controls.
  - Prevent accidental drag-vs-scroll conflicts on touch screens (for example, horizontal snap-scroll reel rails and `touch-action` scoping so normal vertical scrolling stays natural).
- **Zero Horizontal Page Overflow**:
  - On every route and state, `document.documentElement.scrollWidth <= window.innerWidth` must hold true across `375px`, `390px`, and `768px`.
  - Contain wide reels, decks, or galleries inside an explicit horizontal scroll wrapper instead of letting `body` or page chrome scroll sideways.
- **Scoped Zoom & Media Rail Pattern**:
  - Keep short-form vertical reel cards cleanly framed inside horizontal snap-scroll rails on mobile while keeping headers and navbars fixed at their natural scale.
  - Ensure click-to-play `<video>` buttons work cleanly on touch screens without drag-vs-tap conflicts; never silently downgrade playable reels to static poster images.
  - Keep the Home `Explore` rail horizontal and the footer `Explore` links in a wrapping horizontal flex row (`display: flex; flex-wrap: wrap;`, `min-height: 44px` tap targets) on both mobile and desktop.
  - Disable `scroll-snap-type` while actively dragging or interacting if snap logic fights touch panning.
- **Card-over-Table Pattern Below `768px`**:
  - Preserve semantic `<table>` markup on desktop (`> 768px`) when tables are used.
  - Below `768px`, render tappable stacked cards (summary header, key metadata, clear tap target) instead of cramped horizontally scrolling tables.
- **Mobile Drawer & Safe-Area Hygiene**:
  - Size full-height drawers with `height: 100dvh; max-height: 100dvh;` so mobile browser address bars never clip the bottom.
  - Add `padding-bottom: env(safe-area-inset-bottom)` on content drawers and footers for notched devices and home indicators.
  - Set `font-size: 16px` on `<input>`, `<select>`, and `<textarea>` elements to prevent iOS Safari auto-zoom on focus.
- **Code Style, Contrast & Copy**:
  - Read `docs/backlog-and-bugs.md` at session start and proactively surface any open mobile or visual bugs.
  - Align with `.agents/skills/portfolio-dev/SKILL.md`: Angular 22 standalone components, Signals, `@if`/`@for`, `host` metadata, and global tokens from `frontend/src/styles.css`. Never use `color: var(--color-cream)` for text.
  - Add short, plain-English comments only on non-obvious mechanics (e.g., scroll-snap behavior, safe-area padding, touch target spacing).
  - Avoid em-dashes and banned pitch-deck/aspect-ratio/dev labels in UI copy, route titles, or user-facing messages.

## Mandatory QA Checklist Before Opening a PR

1. Run CI checks from `frontend/`:
   ```bash
   cd frontend && npm run sync-media && npm run check:guardrails && npx prettier --check . && npm run build && npm test -- --watch=false
   ```
2. Verify visually in the browser in **both Light Mode and Dark Mode** across **both** viewports:
   - **Mobile `390x844`** (plus spot-checks at `375px` and `768px`): confirm `document.documentElement.scrollWidth <= window.innerWidth`, tap targets are usable (`>= 44px`), horizontal footer `Explore` links wrap cleanly, footers and content drawers account for `env(safe-area-inset-bottom)`, horizontal reel rails scroll smoothly, click-to-play video playback works, client logos remain crisp on their plaques, and inputs use `16px` font size.
   - **Desktop `1280x800`**: confirm zero regressions in layout, desktop navbar, horizontal footer `Explore` row, dual-theme Client Spotlights contrast, click-to-play video playback, client logo visibility, and keyboard navigation.
3. Confirm zero em-dashes, zero retired personal Gmail references, and zero personal phone numbers appear in any added or updated UI copy.
