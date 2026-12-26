# How the Portfolio Works

Welcome to the behind-the-scenes tour of Megan Gutierrez's portfolio website. This guide is written in plain English so you can see exactly how words, colors, theme choices, photos, reel posters, and links travel onto each screen, without heavy developer jargon.

## Table of Contents

- [The Big Picture: One Master Binder, a Theme Switch, and a Check-In List](#the-big-picture-one-master-binder-a-theme-switch-and-a-check-in-list)
- [Visual Map: How Information Travels Through the Site](#visual-map-how-information-travels-through-the-site)
- [The Outer Frame (Stays With You on Every Page)](#the-outer-frame-stays-with-you-on-every-page)
- [Screen by Screen Walkthrough](#screen-by-screen-walkthrough)
  - [1. Home Screen (`/`)](#1-home-screen-)
  - [2. Client Work and Story Deck (`/work/:slug`)](#2-client-work-and-story-deck-workslug)
  - [3. About Screen (`/about`)](#3-about-screen-about)
  - [4. Skills Screen (`/skills`)](#4-skills-screen-skills)
  - [5. Contact Screen (`/contact`)](#5-contact-screen-contact)
- [The 3-Step Reel Card Decision (Zero Broken Links)](#the-3-step-reel-card-decision-zero-broken-links)
- [Quick Technical Note (For Developers)](#quick-technical-note-for-developers)

---

## The Big Picture: One Master Binder, a Theme Switch, and a Check-In List

Instead of scattering Megan's bio, client stories, colors, and skills across dozens of separate pages, the website leans on four simple helpers:

1. **The Master Portfolio Binder (`frontend/src/app/core/data/portfolio.data.ts`)**: One neatly organized binder holding every headline, paragraph, brand color, metric, client story, skill card, and link. Change something once in this binder and every screen that reads it updates automatically.
2. **The Front-Desk Check-In List (`frontend/src/app/core/data/media-manifest.generated.ts`)**: Every time the site starts, builds, or tests, a small helper script (`frontend/scripts/sync-media.mjs`) scans `frontend/public/media/` and records the exact photo, poster, and video files currently sitting inside. Right now, it indexes all **17 real harvested images and reel posters**.
3. **The Theme Switch (`frontend/src/app/core/services/theme.service.ts`)**: Known in code as `ThemeService`, this helper remembers whether the visitor wants **Light Mode** (the popping default inspired by Megan's brand palette) or **Dark Mode**. It saves that choice quietly in the visitor's browser (`localStorage` under `'mg-portfolio-theme'`) so refreshing the page keeps their preferred look.
4. **The Link Safety Helper (`frontend/src/app/core/utils/safe-url.ts`)**: Anytime the site prepares an email link, social channel button, or optional reel link, this helper double-checks that the address is safe (allowing normal `https://`, `http://`, `mailto:`, and internal `/` links while blocking unsafe formats).

---

## Visual Map: How Information Travels Through the Site

```mermaid
flowchart TD
    Binder["Master Portfolio Binder (portfolio.data.ts): PROFILE, HERO_CONTENT, ABOUT_CONTENT, CLIENT_SPOTLIGHTS, SKILL_CATEGORIES, ADDITIONAL_STRENGTHS, CONTACT_CONTENT"]
    MediaFolder["Media Folder (frontend/public/media/): 17 harvested images and posters"]
    SyncScript["Check-In Script (sync-media.mjs)"]
    CheckIn["Front-Desk Check-In List (media-manifest.generated.ts): AVAILABLE_MEDIA_PATHS / hasMediaAsset"]
    Theme["Theme Switch (ThemeService): Light or Dark mode saved in browser"]
    Safety["Link Safety Helper (safe-url.ts): checks web and mailto links"]
    Toast["Pop-Up Toast Helper (toast.service.ts)"]

    Frame["Outer App Frame (Top Bar with Theme Toggle, Mobile Bottom Dock, Footer, Toast Popup)"]

    Home["Home Screen ('/')"]
    Work["Client Work and Story Deck ('/work/:slug')"]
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
    Binder --> Work
    CheckIn --> Work
    Safety --> Work
    Binder --> About
    CheckIn --> About
    Binder --> Skills
    Binder --> Contact
    Safety --> Contact
    Toast --> Contact

    Theme -- "Applies Light or Dark colors everywhere" --> Home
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
- **Top Bar (`navbar`)**: Reads `PROFILE` (Megan's name) and connects to `ThemeService`. On desktop screens, it shows the `MG` monogram, Megan's name, **Home**, **About**, **Work**, **Skills**, the **Sun/Moon Light & Dark Mode toggle**, and the burgundy **Work With Me** button leading to `/contact`. On phone-sized screens (`768px` wide or smaller), it slims down to keep Megan's name, the **Sun/Moon toggle**, and a crisp **About** button on one comfortable row.
- **Mobile Bottom Dock (`mobile-dock`)**: Visible only on phone-sized screens (`768px` wide or smaller), this floating pill sits under the visitor's thumb with four `44px+` tap targets: **Home**, **Work** (pointing to `/work/prima-cafe` and staying highlighted on any `/work/*` page), **Skills**, and **Email** (launching Megan's `mailto:` address after checking it with `safe-url.ts`). Extra space is reserved at the bottom of phone screens so the footer never hides behind the dock.
- **Footer (`footer`)**: Reads `PROFILE` and `CONTACT_CONTENT`, lists quick links to all five screens, shows **Raleigh-Durham Triangle, NC** and her bachelor's degree in progress, and links her email safely.
- **Pop-Up Toast Message (`toast`)**: Listens to `toast.service.ts`. When a visitor copies Megan's email address, a gentle confirmation slides into view above the dock on phones (or near the bottom corner on desktop), announces itself to screen readers, and dismisses automatically or when tapped **Close**.

---

## Screen by Screen Walkthrough

### 1. Home Screen (`/`)

- **What arrives here**: `PROFILE` (name, role, tagline, Raleigh-Durham Triangle location, bachelor's degree note), `HERO_CONTENT` (headline, intro, buttons, industries, proof numbers), and `CLIENT_SPOTLIGHTS` (the three brand stories).
- **How the screen uses it**:
  - Pairs Megan's story and freelance partner pitch with industry pills (`Hospitality`, `Education`, `Pet Care`) and two buttons: **Work With Me** (`/contact`) and **Explore Client Work** (`/work/prima-cafe`).
  - Displays a snapshot card beside the hero quoting Megan's tagline, location, and degree progress.
  - Highlights standout results in the proof strip: **`1.3 Million` Views**, **`210.6K` Likes** (both from The Goddard School), and **`3` Featured Brand Partnerships**.
  - Features the **Interactive Story Deck** preview (`Prima Cafe`, `Goddard`, `All Breed`) with three top segment bars, summary text, metrics when available, reel/graphic counts, and deliverables.
  - Finishes with a **horizontal Explore rail** linking to **About**, **Skills**, and **Work With Me** (side by side in 3 columns on desktop, and a smooth swipeable row on phones).
- **What happens when a visitor taps a button**: Prev/Next and segment bars swap the preview card instantly. Clicking **Open Full Case Study** sends that brand's web address name tag (`prima-cafe`, `goddard-school`, or `all-breed-care`) straight to the Work screen.

### 2. Client Work and Story Deck (`/work/:slug`)

In plain English, `:slug` is simply a readable **name tag in the web address**:

- `/work/prima-cafe` for **Prima Cafe**
- `/work/goddard-school` for **The Goddard School**
- `/work/all-breed-care` for **All Breed Care**

If someone visits `/work` with no name tag, or follows an older `/work/prima-coffee` link, the site gracefully redirects straight to `/work/prima-cafe` so nobody ever hits a dead end.

- **What arrives here**: `CLIENT_SPOTLIGHTS`, the Front-Desk Check-In List (`hasMediaAsset`), and the Link Safety Helper (`safe-url.ts`).
- **How each brand's personality pops in Light Mode and Dark Mode**:
  - **Prima Cafe (`#F70D8A` hot magenta in Light Mode, `#FF4DAE` in Dark Mode)**: Crisp white/cream story card with an energetic magenta pop frame and soft pink (`#FFE3F2`) accent touches.
  - **The Goddard School (`#0D0073` royal indigo in Light Mode, `#5B7BFF` accents in Dark Mode)**: Bold full-contrast indigo banner card with crisp white lettering and standout **`1.3 Million` Views** and **`210.6K` Likes** spotlight cards.
  - **All Breed Care (`#C83232` crimson red in Light Mode, `#F05252` in Dark Mode)**: Clean editorial canvas with a warm crimson accent rail and highlight framing.
- **Inside the deck**:
  - Top 3-segment tabs, **Prev** / **Next** buttons, and **Left / Right arrow key** shortcuts move smoothly between brands without reloading the whole page (arrow keys pause politely while typing in a form field).
  - The **Vertical Reels** rail shows 9:16 phone-shaped frames (`3` for Prima Cafe, `5` for The Goddard School, `4` for All Breed Care). On phones, it turns into a smooth horizontal swipe-to-scroll rail so visitors can browse reel by reel with zero sideways page wobble.
  - Clients with static promos (`2` for Prima Cafe, `2` for All Breed Care) also show a **Feed Graphics & Promos** gallery displaying the real `.jpg` and `.png` artwork.
  - A bottom three-card pager lets visitors step to the previous client, jump to **Work With Me** (`/contact`), or move to the next client.

### 3. About Screen (`/about`)

- **What arrives here**: `ABOUT_CONTENT` (heading, portrait path, alt text, three authentic bio paragraphs, industry tags, CTA) and `PROFILE` (name, role, Raleigh-Durham Triangle location, degree progress note).
- **How the screen uses it**: Displays Megan's real portrait headshot inside an arch-shaped frame (`media-frame`), paired with her story mentioning the **Raleigh-Durham Triangle** area and her bachelor's degree in Exercise and Sport Science, followed by industry pills (`Fitness`, `Hospitality`, `Education`, `Pet Care`) and buttons to **Work With Me** or **Explore Client Work**.

### 4. Skills Screen (`/skills`)

- **What arrives here**: `SKILL_CATEGORIES` (four grouped tool lists) and `ADDITIONAL_STRENGTHS` (extra highlights).
- **How the screen uses it**: Renders four rounded cards styled in bold **powder blue (`#B8CCD9`)** with olive ink (`#4A5240`) in Light Mode (and dark slate-blue `#253647` with warm cream text in Dark Mode). Static non-clickable pills use a calm arrow cursor so hovering never looks like editable text. A warm gold (`#C4AC86`) divider introduces the **Additional Strengths** strip and a **Work With Me** button.

### 5. Contact Screen (`/contact`)

- **What arrives here**: `CONTACT_CONTENT` (checked through `safe-url.ts` for the `mailto:` inquiry link).
- **How the screen uses it**:
  - Displays **MEGAN GUTIERREZ**, **LET'S CONNECT**, her direct email link, and the reusable `email-cta` pair (**Send an Email** and **Copy Email**).
  - Alongside direct email, the **How We Can Work Together** panel outlines Megan's core services, service area (Raleigh-Durham Triangle & Wake Forest, NC plus remote work), and quick links back to client work and skills. No personal phone numbers or unrequested social links are shown.
  - Personal phone numbers are intentionally kept out of the site for privacy.
  - A future Phase 4 styled inquiry form connected to Google Forms is documented in [`docs/contact-form-plan.md`](contact-form-plan.md).

---

## The 3-Step Reel Card Decision (Zero Broken Links)

Every vertical reel card (`reel-card`) follows a clear three-step priority order so visitors always see a sharp, reliable visual with zero broken players or 404 errors:

1. **Step 1: Real `.mp4` (or `.webm`) video present?** If `hasMediaAsset(reel.mediaPath)` says YES, the card plays the real video using `<video controls playsinline preload="metadata">` (and pairs it with `posterPath` as the cover image if available).
2. **Step 2: Real harvested `.jpg` poster image present?** (This is how all 12 reels display today!) If `hasMediaAsset(reel.posterPath)` says YES, the card displays the full-bleed 9:16 poster image with a dark gradient for crisp readability, the client badge, title, and caption. If Megan adds a `socialUrl`, a safe **Watch on Instagram** (or **Instagram / TikTok**) pill appears automatically; while `socialUrl` is empty, it shows a calm static **Reel Cover** chip.
3. **Step 3: Clean placeholder fallback.** If neither file is present yet, the card shows a styled placeholder with the title, caption, description, and exact drop-in filename hint, making zero broken network requests.

---

## Quick Technical Note (For Developers)

- Built with Angular 22 standalone components, Signals (`signal()`, `computed()`, `input()`, `effect()`), `@if`/`@for` templates, lazy-loaded routes with `PreloadAllModules`, `withViewTransitions()`, and `withInMemoryScrolling()` (`app.config.ts`).
- `ThemeService` initializes immediately in `App`, defaults to `'light'`, guards `localStorage` access against restricted browsing modes, and updates `document.documentElement.dataset['theme']` plus `colorScheme` so every component responds via CSS custom properties in `styles.css`.
- Non-interactive pills, badges, and chips set `cursor: default; user-select: none;` to prevent accidental text-selection I-beam cursors on hover.
- `firebase.json` serves `frontend/dist/frontend/browser`, rewrites all SPA routes to `/index.html`, keeps `/index.html` fresh (`no-cache`), caches hashed bundles and media long-term (`immutable`), and enforces strict HTTP security headers.
