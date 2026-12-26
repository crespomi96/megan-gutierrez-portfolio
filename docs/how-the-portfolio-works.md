# How the Portfolio Works

Welcome to the behind-the-scenes tour of Megan Gutierrez's portfolio website. This guide is written in plain English so you can understand exactly how words, numbers, photos, videos, and links travel onto each screen, without needing a computer science degree.

## Table of Contents

- [The Big Picture: One Master Binder and a Front-Desk Check-In List](#the-big-picture-one-master-binder-and-a-front-desk-check-in-list)
- [Visual Map: How Information Travels Through the Site](#visual-map-how-information-travels-through-the-site)
- [The Outer Frame (Stays With You on Every Page)](#the-outer-frame-stays-with-you-on-every-page)
- [Screen by Screen Walkthrough](#screen-by-screen-walkthrough)
  - [1. Home Screen (`/`)](#1-home-screen-)
  - [2. Client Work and Story Deck (`/work/:slug`)](#2-client-work-and-story-deck-workslug)
  - [3. About Screen (`/about`)](#3-about-screen-about)
  - [4. Skills Screen (`/skills`)](#4-skills-screen-skills)
  - [5. Contact Screen (`/contact`)](#5-contact-screen-contact)
- [How Videos and Photos Decide What to Show (Zero Broken Links)](#how-videos-and-photos-decide-what-to-show-zero-broken-links)
- [Quick Technical Note (For Developers)](#quick-technical-note-for-developers)

---

## The Big Picture: One Master Binder and a Front-Desk Check-In List

Instead of scattering Megan's bio, client stories, and skills across dozens of separate pages, the entire website relies on two helpful helpers:

1. **The Master Portfolio Binder (`frontend/src/app/core/data/portfolio.data.ts`)**: Think of this file as one neatly organized binder holding every piece of text, color, metric, client story, skill, and link on the site. If you update Megan's bio or a campaign number once in this binder, every screen that uses it updates automatically.
2. **The Front-Desk Check-In List (`frontend/src/app/core/data/media-manifest.generated.ts`)**: Before the site opens (whenever you start, build, or test it), a small helper script (`frontend/scripts/sync-media.mjs`) peeks inside the `frontend/public/media/` folder and writes down which real photo and video files are actually sitting there. That list acts like a front-desk clipboard so every screen knows instantly whether to play a real file or show a polished placeholder card.

There is also a small **Link Safety Checker** (`frontend/src/app/core/utils/safe-url.ts`). Anytime the site prepares an email link or social media button, this helper double-checks that the address is safe and valid (allowing normal web links like `https://`, `mailto:` email links, and internal pages starting with `/`, while blocking unsafe link formats).

---

## Visual Map: How Information Travels Through the Site

```mermaid
flowchart TD
    Binder["Master Portfolio Binder (portfolio.data.ts): PROFILE, HERO_CONTENT, ABOUT_CONTENT, CLIENT_SPOTLIGHTS, SKILL_CATEGORIES, ADDITIONAL_STRENGTHS, CONTACT_CONTENT, SOCIAL_LINKS"]
    MediaFolder["Media Folder (frontend/public/media/)"]
    SyncScript["Check-In Script (sync-media.mjs)"]
    CheckIn["Front-Desk Check-In List (media-manifest.generated.ts): AVAILABLE_MEDIA_PATHS / hasMediaAsset"]
    Safety["Link Safety Helper (safe-url.ts): checks web and mailto links"]
    Toast["Pop-Up Toast Helper (toast.service.ts)"]

    Frame["Outer App Frame (Top Bar, Mobile Bottom Dock, Footer, Toast Popup)"]

    Home["Home Screen ('/')"]
    Work["Client Work and Story Deck ('/work/:slug')"]
    About["About Screen ('/about')"]
    Skills["Skills Screen ('/skills')"]
    Contact["Contact Screen ('/contact')"]

    MediaFolder --> SyncScript
    SyncScript --> CheckIn

    Binder --> Frame
    Safety --> Frame
    Toast --> Frame

    Binder --> Home
    Binder --> Work
    CheckIn --> Work
    Binder --> About
    CheckIn --> About
    Binder --> Skills
    Binder --> Contact
    Safety --> Contact
    Toast --> Contact

    Home -- "Click client card (passes slug)" --> Work
    Frame -- "Navigates smoothly without full reload" --> Home
    Frame -- "Navigates smoothly" --> Work
    Frame -- "Navigates smoothly" --> About
    Frame -- "Navigates smoothly" --> Skills
    Frame -- "Navigates smoothly" --> Contact
```

---

## The Outer Frame (Stays With You on Every Page)

No matter which screen a visitor opens, the site wraps it inside a steady outer frame (`frontend/src/app/app.html`). That way, navigation always feels familiar and calm:

- **Skip Link**: A hidden-until-focused link at the very top lets keyboard and screen-reader visitors jump straight to the main content.
- **Top Bar (`navbar`)**: Reads `PROFILE` (Megan's name and identity). On desktop screens, it shows the `MG` monogram, Megan's name, and links to **Home**, **About**, **Work**, **Skills**, and a burgundy **Work With Me** button leading to `/contact`. On phone-sized screens (`768px` wide or smaller), it slims down to keep just Megan's name and a quick **About** button so nothing crowds or wraps awkwardly.
- **Mobile Bottom Dock (`mobile-dock`)**: On phone-sized screens (`768px` wide or smaller), a floating bottom bar keeps the four most common taps right under the visitor's thumb: **Home**, **Work**, **Skills**, and **Email** (which opens Megan's `mailto:` email address after passing through the link safety helper). On desktop screens, this dock stays tucked away out of sight. Extra space is reserved at the bottom of phone screens so the footer is never covered by the dock.
- **Footer (`footer`)**: Reads `PROFILE` and `CONTACT_CONTENT`, shows quick links to all five pages, displays Megan's location and school (`UNC-Chapel Hill`), and includes her direct email link after checking it with `safe-url.ts`.
- **Pop-Up Toast Message (`toast`)**: Listens to the small pop-up helper (`toast.service.ts`). Whenever an action needs a friendly confirmation (like copying Megan's email address), a soft pill-shaped message slides into view, announces itself to screen readers, stays for a few seconds, and closes on its own (or when tapped **Close**). On phones, it floats safely above the bottom dock.

---

## Screen by Screen Walkthrough

### 1. Home Screen (`/`)

- **What arrives here**: `PROFILE` (name, role, tagline, location, school), `HERO_CONTENT` (headline, subheadline, buttons, target industries, and proof numbers), and `CLIENT_SPOTLIGHTS` (your master list of three client stories).
- **How the screen uses it**:
  - The opening editorial hero introduces Megan's brand and freelance focus, pairs it with industry pills (`Hospitality`, `Education`, `Pet Care`), and offers two clear buttons: **Work With Me** (`/contact`) and **Explore Client Work** (`/work/prima-coffee`).
  - Beside the hero sits a snapshot card quoting Megan's tagline, location, and school.
  - Below the hero, the proof strip highlights three standout numbers: **`1.3 Million` Views**, **`210.6K` Likes** (both from The Goddard School), and **`3` Featured Brand Partnerships**.
  - Next is the **Interactive Story Deck** preview: a dark theater card with three top segment bars (`Prima`, `Goddard`, `All Breed`). It tracks whichever client is currently highlighted.
  - At the bottom, three explore cards invite visitors to step into **About**, **Skills**, or **Contact**.
- **What happens when a visitor taps a button**:
  - Clicking **Prev**, **Next**, or one of the three client segment bars swaps the preview card immediately, changing its accent color dot, summary, metrics (when present), reel/graphic counts, and deliverables list.
  - Clicking **Open Full Case Study** sends that client's short web address name (`prima-coffee`, `goddard-school`, or `all-breed-care`) to the Work screen so it opens directly to that exact brand.

### 2. Client Work and Story Deck (`/work/:slug`)

First, a quick plain-English note on `:slug`: think of a **slug** as a friendly **name tag in the web address**. Instead of using a confusing number like `/work/2`, the website uses clean, readable words:

- `/work/prima-coffee` for **Prima Coffee**
- `/work/goddard-school` for **The Goddard School**
- `/work/all-breed-care` for **All Breed Care**

If someone visits `/work` with no name tag (or types an unfamiliar name tag), the site politely defaults to **Prima Coffee** so nobody ever lands on a blank error page.

- **What arrives here**: The full `CLIENT_SPOTLIGHTS` list plus the Front-Desk Check-In List (`hasMediaAsset`) inside each reel and graphic frame.
- **How the screen uses it**:
  - The page reads the name tag in the web address, matches it against `CLIENT_SPOTLIGHTS`, and pulls out that single client story object.
  - The dark theater room (`#141318`) shifts its subtle accent glow to match that client's brand color: bright magenta (`#D81B60`) for Prima Coffee, classic navy (`#1B365D`) for The Goddard School, and warm crimson (`#B91C1C`) for All Breed Care.
  - It fills in the client's category pill, title, role, full narrative paragraph, and key focus areas.
  - If that client has headline metrics (like The Goddard School's **`1.3 Million` Views** and **`210.6K` Likes**), bold spotlight cards appear right beneath the story.
  - The **Vertical Reels** rail shows 9:16 phone-shaped video cards (`3` for Prima Coffee, `5` for The Goddard School, `4` for All Breed Care). On desktop, they arrange into a balanced grid. On phones, they turn into a smooth horizontal swipe-to-scroll rail so visitors can flick through them reel by reel without making the whole page scroll sideways.
  - If that client has static graphics (`2` for Prima Coffee and `2` for All Breed Care), a **Feed Graphics & Promos** gallery appears neatly underneath.
  - At the bottom, a three-card pager shows the Previous Spotlight, a burgundy **Work With Me** card, and the Next Spotlight.
- **What happens when a visitor taps a button**:
  - Clicking one of the three top segment tabs, clicking **Prev** / **Next**, tapping a bottom pager card, or pressing the **Left / Right arrow keys** on a keyboard updates the web address name tag and swaps the entire theater room smoothly without reloading the whole website. (Arrow-key shortcuts pause politely if someone is typing in an input field or holding modifier keys.)

### 3. About Screen (`/about`)

- **What arrives here**: `ABOUT_CONTENT` (heading, portrait path and description, three authentic story paragraphs, industry tags, and button label/route) plus `PROFILE` (name, role, school, location, and graduation note).
- **How the screen uses it**:
  - On the left, an arch-shaped portrait frame (`media-frame`) asks the Front-Desk Check-In List whether `megan-headshot.jpg` is sitting in the media folder, with her school and location centered beneath it.
  - On the right, the warm editorial column displays **About Megan**, her graduation note, the three personal story paragraphs, a horizontal divider, industry pills (`Fitness`, `Hospitality`, `Education`, `Pet Care`), and two buttons: **Work With Me** (`/contact`) and **Explore Client Work** (`/work/prima-coffee`).
- **What happens when a visitor taps a button**: Both buttons route smoothly to the Contact or Work screen without a full page refresh.

### 4. Skills Screen (`/skills`)

- **What arrives here**: `SKILL_CATEGORIES` (the master list of four tool groups) and `ADDITIONAL_STRENGTHS` (the extra highlights list).
- **How the screen uses it**:
  - Displays a clean heading and short introduction.
  - Draws four rounded dusty-blue (`#E6EFF6`) cards from `SKILL_CATEGORIES`: **Content Creation & Design**, **Social Media Management**, **Marketing & Communication**, and **Organization & Planning**.
  - Below a warm tan divider sits the **Additional Strengths** strip listing `Brand Storytelling`, `Event Coordination`, `Community Partnerships`, and `Bilingual Communication`.
  - Finishes with a friendly **Work With Me** call to action linking to `/contact`.
- **What happens when a visitor taps a button**: Tapping **Work With Me** brings visitors straight to the Contact screen.

### 5. Contact Screen (`/contact`)

- **What arrives here**: `CONTACT_CONTENT` (eyebrow, heading, invitation copy, email address, `mailto:` link, availability note, and response note) and `SOCIAL_LINKS` (LinkedIn, Instagram, and TikTok).
- **How the screen uses it**:
  - Before any link goes onto the page, it passes through the **Link Safety Checker** (`safe-url.ts`).
  - The main panel shows **MEGAN GUTIERREZ**, **LET'S CONNECT**, the direct email address box, the reusable `email-cta` button pair (**Send an Email** and **Copy Email**), and availability notes.
  - The side panel (**Social Channels**) checks each item in `SOCIAL_LINKS`. While a link's `url` is still empty (or fails the safety check), it appears politely as a rounded **Coming Soon** pill instead of a dead or broken button. The moment a real `https://` profile link is pasted into `portfolio.data.ts`, it automatically transforms into a live clickable card opening safely in a new tab (`target="_blank"` with `rel="noopener noreferrer"`).
  - Personal phone numbers are intentionally left out of this screen and the entire codebase for privacy.
- **What happens when a visitor taps a button**:
  - **Send an Email** opens the visitor's default email app pre-addressed to Megan with the subject line `"Portfolio Inquiry"`.
  - **Copy Email** copies Megan's email address to the clipboard (with a built-in fallback for older browsers) and asks `toast.service.ts` to pop up the friendly message: *"Email address copied to clipboard."*

---

## How Videos and Photos Decide What to Show (Zero Broken Links)

Every photo and video on the site uses a simple yes-or-no check so visitors never hit a broken image icon or a spinning error box:

1. Each item in `portfolio.data.ts` names the exact file path it expects:
   - `ABOUT_CONTENT.portraitPath` for Megan's headshot on the About screen
   - `reel.mediaPath` for each vertical video card in the Work theater
   - `graphic.mediaPath` for each static feed graphic card in the Work theater
2. The media frame (`media-frame`) or reel card (`reel-card`) asks `hasMediaAsset(path)` from the Front-Desk Check-In List (`media-manifest.generated.ts`).
3. **If the answer is YES** (the file is actually in `frontend/public/media/` and indexed by `sync-media.mjs`):
   - A **reel card** displays a real playable `<video controls playsinline preload="metadata">` player with its badge, title, and caption underneath.
   - A **portrait or graphic frame** displays the real `<img>` photo with lazy loading for fast page speed.
4. **If the answer is NO** (the real file has not been dropped in yet):
   - The browser does **not** try to download a missing file, so there are zero broken links or console errors.
   - Instead, visitors see a sleek, color-matched placeholder card showing the title, short caption, description, and a subtle hint naming the exact file to drop in (for example, `Drop in: reel-event-coffee.mp4`).

---

## Quick Technical Note (For Developers)

If you are inspecting the Angular codebase directly:

- Every page and shared element uses Angular 22 standalone components with Signals (`signal()`, `computed()`, `input()`), modern `@if`/`@for` template flow, and lazy-loaded routes configured with `PreloadAllModules`, `withViewTransitions()`, and `withInMemoryScrolling()` in `frontend/src/app/app.config.ts`.
- Keyboard arrow switching on `WorkPage` uses Angular's `host` listener metadata (`'(document:keydown)': 'onKeydown($event)'`).
- `firebase.json` serves `frontend/dist/frontend/browser`, rewrites all routes to `/index.html` for clean SPA deep links (like `/work/goddard-school`), sets strict security headers, keeps `/index.html` fresh (`no-cache`), and caches static media and bundles long-term (`immutable`).
