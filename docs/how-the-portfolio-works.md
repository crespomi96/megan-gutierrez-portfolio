# How the Portfolio Works

Welcome to the behind-the-scenes tour of Megan Gutierrez's portfolio website. This guide is written in plain English so you can see exactly how words, colors, theme choices, photos, playable reel videos, verification logos, and links travel onto each screen, without heavy developer jargon.

## Table of Contents

- [The Big Picture: One Master Binder, a Theme Switch, and a Check-In List](#the-big-picture-one-master-binder-a-theme-switch-and-a-check-in-list)
- [Visual Map: How Information Travels Through the Site](#visual-map-how-information-travels-through-the-site)
- [The Outer Frame (Stays With You on Every Page)](#the-outer-frame-stays-with-you-on-every-page)
- [Screen by Screen Walkthrough](#screen-by-screen-walkthrough)
  - [1. Home Screen (`/`)](#1-home-screen-)
  - [2. Client Work (`/work/:slug`)](#2-client-work-workslug)
  - [3. About Screen (`/about`)](#3-about-screen-about)
  - [4. Skills Screen (`/skills`)](#4-skills-screen-skills)
  - [5. Contact Screen (`/contact`)](#5-contact-screen-contact)
- [The 3-Step Click-to-Play Reel Decision (Zero Broken Links)](#the-3-step-click-to-play-reel-decision-zero-broken-links)
- [Quick Technical Note (For Developers)](#quick-technical-note-for-developers)

---

## The Big Picture: One Master Binder, a Theme Switch, and a Check-In List

Instead of scattering Megan's bio, client stories, colors, and skills across dozens of separate pages, the website leans on five simple helpers:

1. **The Master Portfolio Binder (`frontend/src/app/core/data/portfolio.data.ts`)**: One neatly organized binder holding every headline, paragraph, pixel-sampled brand color, metric, client story, verification logo reference, skill card, and link. Change something once in this binder and every screen that reads it updates automatically.
2. **The Front-Desk Check-In List (`frontend/src/app/core/data/media-manifest.generated.ts`)**: Every time the site starts, builds, or tests, a small helper script (`frontend/scripts/sync-media.mjs`) scans `frontend/public/media/` and records the exact photo, poster, logo, and video files currently sitting inside. Right now, it indexes all **31 real harvested media assets** (`1` portrait, `4` social graphics, `12` reel posters, `12` compressed `.mp4` reels, and `2` official client verification logos).
3. **The Theme Switch (`frontend/src/app/core/services/theme.service.ts`)**: Known in code as `ThemeService`, this helper remembers whether the visitor wants **Light Mode** (the bright, crisp default inspired by Megan's brand palette) or **Dark Mode**. It saves that choice quietly in the visitor's browser (`localStorage` under `'mg-portfolio-theme'`) so refreshing the page keeps their preferred look.
4. **The Reel Playback Coordinator (`frontend/src/app/core/services/reel-playback.service.ts`)**: Known as `ReelPlaybackService`, this helper ensures only one short-form vertical reel plays at a time. Clicking Play on a second reel or switching clients automatically pauses the previous video.
5. **The Link Safety Helper (`frontend/src/app/core/utils/safe-url.ts`)**: Anytime the site prepares an email link (`mailto:hellomeganvannessa@gmail.com`), official client website link, or optional reel social link, this helper double-checks that the address is safe (allowing normal `https://`, `http://`, `mailto:`, and internal `/` links while blocking unsafe formats).

---

## Visual Map: How Information Travels Through the Site

```mermaid
flowchart TD
    Binder["Master Portfolio Binder (portfolio.data.ts): PROFILE, HERO_CONTENT, ABOUT_CONTENT, CLIENT_SPOTLIGHTS, SKILL_CATEGORIES, ADDITIONAL_STRENGTHS, CONTACT_CONTENT"]
    MediaFolder["Media Folder (frontend/public/media/): 31 harvested assets (images, posters, 12 compressed MP4 reels, 2 client logos)"]
    SyncScript["Check-In Script (sync-media.mjs)"]
    CheckIn["Front-Desk Check-In List (media-manifest.generated.ts): AVAILABLE_MEDIA_PATHS / hasMediaAsset"]
    Theme["Theme Switch (ThemeService): Light or Dark mode saved in browser"]
    Playback["Reel Coordinator (ReelPlaybackService): one video plays at a time"]
    Safety["Link Safety Helper (safe-url.ts): checks web and mailto links"]
    Toast["Pop-Up Toast Helper (toast.service.ts)"]

    Frame["Outer App Frame (Top Bar with Theme Toggle, Mobile Bottom Dock, Horizontal Footer, Toast Popup)"]

    Home["Home Screen ('/')"]
    Work["Client Work ('/work/:slug')"]
    About["About Screen ('/about')"]
    Skills["Skills Screen ('/skills')"]
    Contact["Contact Screen ('/contact')"]

    MediaFolder --> SyncScript
    SyncScript --> CheckIn

    Binder --> Frame
    Theme --> Frame
    Safety --> Frame
    Toast --> Frame

    Binder --> Home
    Theme --> Home
    Binder --> Work
    CheckIn --> Work
    Playback --> Work
    Safety --> Work
    Binder --> About
    CheckIn --> About
    Binder --> Skills
    Binder --> Contact
    Safety --> Contact
    Toast --> Contact

    Theme -- "Applies Light or Dark colors everywhere" --> Work
    Theme -- "Applies Light or Dark colors everywhere" --> About
    Theme -- "Applies Light or Dark colors everywhere" --> Skills
    Theme -- "Applies Light or Dark colors everywhere" --> Contact

    Home -- "Click client card (passes slug)" --> Work
    Frame -- "Navigates smoothly without full reload" --> Home
    Frame -- "Navigates smoothly" --> Work
    Frame -- "Navigates smoothly" --> About
    Frame -- "Navigates smoothly" --> Skills
    Frame -- "Navigates smoothly" --> Contact
```

---

## The Outer Frame (Stays With You on Every Page)

No matter which screen a visitor opens, the site wraps it inside a steady outer frame (`frontend/src/app/app.html`):

- **Skip Link**: A hidden-until-focused link at the very top lets keyboard and screen-reader users jump straight to the main content.
- **Top Bar (`navbar`)**: Reads `PROFILE` (Megan's name) and connects to `ThemeService`. On desktop screens, it shows the `MG` monogram, Megan's name, **Home**, **About**, **Work**, **Skills**, the **Sun/Moon Light and Dark Mode toggle**, and the burgundy **Work With Me** button leading to `/contact`. On phone-sized screens (`767px` wide or smaller), it slims down to keep Megan's name, the **Sun/Moon toggle**, and a crisp **About** button on one comfortable row.
- **Mobile Bottom Dock (`mobile-dock`)**: Visible only on phone-sized screens (`767px` wide or smaller), this floating pill sits under the visitor's thumb with four `44px+` tap targets: **Home**, **Work** (pointing to `/work/prima-cafe` and staying highlighted on any `/work/*` page), **Skills**, and **Email** (launching `mailto:hellomeganvannessa@gmail.com` after checking it with `safe-url.ts`). Extra space is reserved at the bottom of phone screens so the footer never hides behind the dock.
- **Footer (`footer`)**: Reads `PROFILE` and `CONTACT_CONTENT`, arranges all five **Explore** links cleanly in a **horizontal wrapping row** on both desktop and mobile (preserving `44px` tap targets on phones), shows **Raleigh-Durham Triangle, NC** and her bachelor's degree in progress, and links `hellomeganvannessa@gmail.com` safely.
- **Pop-Up Toast Message (`toast`)**: Listens to `toast.service.ts`. When a visitor copies Megan's email address, a gentle confirmation slides into view above the dock on phones (or near the bottom corner on desktop), announces itself to screen readers, and dismisses automatically or when tapped **Close**.

---

## Screen by Screen Walkthrough

### 1. Home Screen (`/`)

- **What arrives here**: `PROFILE` (name, role, tagline, Raleigh-Durham Triangle location, bachelor's degree note), `HERO_CONTENT` (headline, intro, buttons, industries, proof numbers), and `CLIENT_SPOTLIGHTS` (the three brand stories).
- **How the screen uses it**:
  - Pairs Megan's story and freelance partner pitch with industry pills (`Hospitality`, `Education`, `Pet Care`) and two buttons: **Work With Me** (`/contact`) and **Explore Client Work** (`/work/prima-cafe`).
  - Displays a snapshot card beside the hero quoting Megan's tagline, location, and degree progress.
  - Highlights standout results in the proof strip: **`1.3 Million` Views**, **`210.6K` Likes** (both from The Goddard School), and **`3` Featured Brand Partnerships**.
  - Features the **Client Spotlights** preview (`Prima Cafe`, `Goddard`, `All Breed`) with a **View All Work** link, three top segment bars, **Campaign Highlights** summary stats, reel and graphic counts (switching to `Focus Areas` when a brand has zero social graphics), and deliverables. In **Light Mode**, the preview renders on a crisp white card framed with the active client's brand accent border and offset shadow. In **Dark Mode**, it flips cleanly to a deep slate surface with a subtle brand glow and high-contrast readable text (never locked to a dark-only box or low-contrast ink).
  - Finishes with a **horizontal Explore rail** linking to **About**, **Skills**, and **Work With Me** (`Background`, `Skills`, `Collaborate`, side by side in 3 columns on desktop, and a smooth swipeable row on phones).
- **What happens when a visitor taps a button**: Prev/Next and segment bars swap the preview card and its `[data-client]` accent theme instantly. Clicking **View Spotlight** sends that brand's web address name tag (`prima-cafe`, `goddard-school`, or `all-breed-care`) straight to the Client Work screen.

### 2. Client Work (`/work/:slug`)

In plain English, `:slug` is simply a readable **name tag in the web address**:

- `/work/prima-cafe` for **Prima Cafe**
- `/work/goddard-school` for **The Goddard School**
- `/work/all-breed-care` for **All Breed Care**

If someone visits `/work` with no name tag, or follows an older `/work/prima-coffee` link, the site gracefully redirects straight to `/work/prima-cafe` so nobody ever hits a dead end.

- **What arrives here**: `CLIENT_SPOTLIGHTS`, the Front-Desk Check-In List (`hasMediaAsset`), the Reel Coordinator (`ReelPlaybackService`), and the Link Safety Helper (`safe-url.ts`).
- **How each brand's personality pops in Light Mode and Dark Mode (pixel-sampled from official assets)**:
  - **Prima Cafe (`#F70D8A` hot magenta in Light Mode, `#FF4DAE` in Dark Mode)**: Crisp white story card with an energetic magenta pop frame and soft pink (`#FFE3F2`) accent touches. No verification logo is displayed for Prima Cafe (omitted per owner decision).
  - **The Goddard School (`#0D0073` royal indigo in Light Mode, `#5B7BFF` accents in Dark Mode)**: Bold full-contrast indigo banner card with crisp white lettering and standout **`1.3 Million` Views** and **`210.6K` Likes** spotlight cards, plus a subtle clickable official logo on a `#0D0073` plaque linking safely to `https://www.goddardschool.com/`.
  - **All Breed Care (`#D42341` red in Light Mode, `#F33848` in Dark Mode)**: Clean symmetrical card matching Prima Cafe and The Goddard School with pixel-sampled All Breed Care red borders, shadows, and accent chips, plus a subtle clickable official logo on a `#FFFFFF` plaque linking safely to `https://www.allbreedcare.com/`.
- **Inside Client Work**:
  - Top 3-segment tabs, **Prev** / **Next** buttons, and silent **Left / Right arrow key** shortcuts move smoothly between brands without reloading the whole page (arrow keys pause politely while typing in a form field, and switching brands stops any currently playing reel).
  - The **Campaign Snapshot** sidebar shows reel counts, social graphic counts (or focus area counts if zero graphics), and for verified partners (The Goddard School and All Breed Care), a subtle clickable official logo link labeled **Official site** that opens safely in a new tab.
  - The **Reels** rail displays short-form vertical reel frames (`3` for Prima Cafe, `5` for The Goddard School, `4` for All Breed Care) with click-to-play compressed `.mp4` videos. On phones, it turns into a smooth horizontal swipe-to-scroll rail so visitors can browse reel by reel with zero sideways page wobble.
  - Clients with static promos (`2` for Prima Cafe, `2` for All Breed Care) also show a **Social Graphics** gallery displaying the real `.jpg` and `.png` artwork.
  - A bottom three-card pager lets visitors step to the previous client, jump to **Work With Me** (`/contact`), or move to the next client.

### 3. About Screen (`/about`)

- **What arrives here**: `ABOUT_CONTENT` (heading, portrait path, alt text, three authentic bio paragraphs, industry tags, CTA) and `PROFILE` (name, role, Raleigh-Durham Triangle location, degree progress note).
- **How the screen uses it**: Displays Megan's real portrait headshot inside an arch-shaped frame (`media-frame`), paired with her story mentioning the **Raleigh-Durham Triangle** area and her bachelor's degree in Exercise and Sport Science, followed by industry pills (`Fitness`, `Hospitality`, `Education`, `Pet Care`) and buttons to **Work With Me** or **Explore Client Work**.

### 4. Skills Screen (`/skills`)

- **What arrives here**: `SKILL_CATEGORIES` (four grouped tool lists) and `ADDITIONAL_STRENGTHS` (extra highlights).
- **How the screen uses it**: Renders four rounded cards styled in bold **powder blue (`#B8CCD9`)** with olive ink (`#4A5240`) in Light Mode (and dark slate-blue `#253647` with high-contrast light ink in Dark Mode). Static non-clickable pills use a calm arrow cursor so hovering never looks like editable text. A warm gold (`#C4AC86`) divider introduces the **Additional Strengths** strip and a **Work With Me** button.

### 5. Contact Screen (`/contact`)

- **What arrives here**: `CONTACT_CONTENT` (checked through `safe-url.ts` for the `mailto:hellomeganvannessa@gmail.com` inquiry link).
- **How the screen uses it**:
  - Displays **MEGAN GUTIERREZ**, **LET'S CONNECT**, her sole public email link (`hellomeganvannessa@gmail.com`), and the reusable `email-cta` pair (**Send an Email** and **Copy Email**).
  - Alongside direct email, the **How We Can Work Together** panel outlines Megan's core services, service area (Raleigh-Durham Triangle and Wake Forest, NC plus remote work), and quick links back to client work and skills.
  - Personal phone numbers and the retired personal Gmail address are intentionally kept out of the site for privacy.
  - A future Phase 4 styled inquiry form connected to Google Forms is documented in [`docs/contact-form-plan.md`](contact-form-plan.md).

---

## The 3-Step Click-to-Play Reel Decision (Zero Broken Links)

Every short-form vertical reel card (`reel-card`) keeps initial page loads light while still offering real playable video on demand:

1. **Step 1: Clean poster first with centered Play button.** When `hasMediaAsset(reel.posterPath)` is true (true for all 12 reels today), the frame renders the crisp poster image with zero text overlays on top of the artwork. Because the paired `.mp4` is verified present via `hasMediaAsset(reel.mediaPath)`, a centered circular play button sits over the poster. Initial page visits transfer **only images and posters** (`0` video bytes until someone taps Play).
2. **Step 2: Real `.mp4` mounts on click (with mutual exclusion).** Tapping the play button tells `ReelPlaybackService` to activate that reel (pausing any other reel currently playing) and mounts `<video controls autoplay playsinline preload="metadata">` with the compressed same-origin `.mp4` file under `/media/`. Below the frame, `.reel-meta` always displays the badge pill, title, caption, and once Megan adds a verified `https://` link in `socialUrl` (tracked in [`docs/backlog-and-bugs.md`](backlog-and-bugs.md)), a safe **Watch on** external link.
3. **Step 3: Clean minimal fallback.** If neither file is present for a future reel draft, the card displays a tidy styled fallback with title and caption and zero internal developer hints, making zero broken network requests.

---

## Quick Technical Note (For Developers)

- Built with Angular 22 standalone components, Signals (`signal()`, `computed()`, `input()`, `viewChild()`, `effect()`), `@if`/`@for` templates, lazy-loaded routes with `PreloadAllModules`, `withViewTransitions()`, and `withInMemoryScrolling()` (`app.config.ts`).
- `ThemeService` initializes immediately in `App`, defaults to `'light'`, guards `localStorage` access against restricted browsing modes, and updates `document.documentElement.dataset['theme']` plus `colorScheme` so every component responds via semantic CSS custom properties in `styles.css`. No CSS file sets `color: var(--color-cream)` for text.
- `ReelPlaybackService` coordinates one active reel at a time and resets cleanly on client navigation in `WorkPage`.
- `npm run check:guardrails` (`frontend/scripts/check-guardrails.mjs`) plus Vitest suites under `frontend/src/app/guardrails/` automatically verify contrast/theme CSS rules, horizontal footer navigation, banned live-facing copy, sole email and phone privacy, media asset existence, pixel-sampled brand hexes, and media size budgets.
- `firebase.json` serves `frontend/dist/frontend/browser`, rewrites all SPA routes to `/index.html`, keeps `/index.html` fresh (`no-cache`), caches hashed bundles and media long-term (`immutable`), and enforces strict HTTP security headers.
