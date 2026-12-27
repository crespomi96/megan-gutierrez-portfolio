# Megan Gutierrez Portfolio

Welcome to the portfolio website for **Megan Gutierrez**, a creative marketing and social media specialist based in the **Raleigh-Durham Triangle, NC** area. Completing her bachelor's degree in Exercise and Sport Science, Megan helps hospitality, education, and pet care brands grow through authentic storytelling and community connection.

The site is built as a fast, modern single-page website using **Angular 22** and is hosted on **Firebase Hosting**. It pairs a bold, high-contrast **Light Mode** (inspired by Megan's editorial palette and pixel-sampled client brand colors) with a full-site **Dark Mode** toggle.

## What Is Inside

The website is organized into five connected screens, framed by a sticky top bar (with a Light/Dark theme switch), a floating mobile bottom dock, a clean horizontal footer, and a friendly pop-up toast bar:

- **Home (`/`)**: Introduces Megan, highlights key proof numbers (`1.3 Million` Views, `210.6K` Likes, and `3` Featured Brand Partnerships), previews **Client Spotlights** in both Light Mode and Dark Mode, and features a horizontal **Explore** rail across desktop and mobile.
- **Client Work (`/work/:slug`)**: Dedicated brand showcases for **Prima Cafe** (`/work/prima-cafe`), **The Goddard School** (`/work/goddard-school`), and **All Breed Care** (`/work/all-breed-care`). Each brand carries its own pixel-sampled palette (`#F70D8A` magenta for Prima Cafe, `#0D0073` indigo for The Goddard School, `#D42341` red in Light Mode / `#F33848` in Dark Mode for All Breed Care), short-form vertical reels with click-to-play compressed `.mp4` playback, social graphics where applicable, top progress bars, Previous/Next controls, and silent keyboard arrow-key switching. The **Campaign Snapshot** sidebar includes subtle clickable official verification logos for **The Goddard School** (`https://www.goddardschool.com/`) and **All Breed Care** (`https://www.allbreedcare.com/`); Prima Cafe omits a logo per owner decision. (Visiting the older `/work/prima-coffee` address redirects smoothly to `/work/prima-cafe`.)
- **About (`/about`)**: Megan's personal story in three paragraphs, paired with her real arched portrait headshot and industry focus tags (`Fitness`, `Hospitality`, `Education`, and `Pet Care`).
- **Skills (`/skills`)**: Four bold powder-blue cards in Light Mode (and crisp slate-blue in Dark Mode) covering content creation, social media management, marketing and communication, and organization, followed by an Additional Strengths strip.
- **Contact (`/contact`)**: An email-first collaboration page centered on `hellomeganvannessa@gmail.com` with a direct `mailto:` link, a one-click Copy Email button (with pop-up confirmation), and a "How We Can Work Together" overview covering services and service area.

**Real Media & Click-to-Play Sizing:** All **31 harvested media assets** (`1` portrait, `4` social graphics, `12` reel posters, `12` compressed `.mp4` reels, and `2` official client verification logos) live in `frontend/public/media/`, totaling **`28.84 MB`** (`27.50 MiB`, `57.7%` of the `50 MB` cap; largest single file `4.50 MB` vs `10 MB` cap; exact per-file breakdown in [`frontend/public/media/README.md`](frontend/public/media/README.md)). Reels render crisp poster images first (`2.62 MB` across all 19 images, posters, and logos combined) and mount `<video>` on click (`ReelPlaybackService` ensures one reel plays at a time), keeping initial visits light on Firebase Spark (`360 MB/day`). An automatic check-in script (`frontend/scripts/sync-media.mjs`) scans that folder before the site starts, builds, or runs tests so every screen knows which assets are available.

**Light Mode + Dark Mode:** A Sun/Moon toggle in the top bar switches every screen cleanly between Light Mode (the default) and Dark Mode, saving each visitor's preference in their browser.

**Horizontal Footer Navigation:** All five **Explore** links sit in a wrapping horizontal row on both desktop and mobile (maintaining `44px` minimum tap targets on phones).

## Quick Start (Running Locally)

You will need **Node.js 22** (or a compatible recent version) installed on your computer. Open a terminal and run:

```bash
cd frontend
npm install
npm start
```

Then open your browser to `http://localhost:4200`.

Helpful commands inside `frontend/`:

- `npm run sync-media`: Rescans `frontend/public/media/` and refreshes the media check-in list (also runs automatically before `start`, `build`, and `test`).
- `npm run check:guardrails`: Runs automated design, contrast, horizontal footer, live-facing copy, sole-email/phone PII, and media budget checks.
- `npm run build`: Builds the finished production website inside `frontend/dist/frontend/browser/`.
- `npm test -- --watch=false`: Runs the automated Vitest suite (including theme/layout, copy/privacy, and media/brand guardrail specs).
- `npx prettier --check .`: Verifies consistent code and doc formatting.

From the repository root, you can also run the portable verify/publish helper:

```bash
./scripts/publish-repo.sh --verify-only   # Runs sync-media, check:guardrails, Prettier, build, tests, secrets, retired-email/phone scans, and media budget
./scripts/publish-repo.sh                 # Verifies, creates GitHub repo if needed, and pushes over SSH
```

## Documentation Guides

- [Backlog and Bug Tracker](docs/backlog-and-bugs.md): Persistent tracker for open bugs (read at the start of every session), the resolved hotfix log, and deferred owner TODOs (including direct TikTok/Instagram `socialUrl` links for all 12 reels).
- [How the Portfolio Works](docs/how-the-portfolio-works.md): Plain-English walkthrough (with a visual map) showing how the master portfolio binder, `ThemeService`, `ReelPlaybackService`, and front-desk media check-in list power every screen.
- [Updating Content and Media](docs/updating-content-and-media.md): Step-by-step owner's handbook covering media drop-ins, click-to-play video budgets, verification logos, optional reel social links, editing text, and privacy safety checks.
- [Media Asset Manifest](frontend/public/media/README.md): Complete table of all 31 live media assets (exact filenames, byte sizes, MIME types, dimensions/durations, and budget totals).
- [Phase 4 Contact Form Plan](docs/contact-form-plan.md): Planning spec for the future Google Forms-powered lead intake form on `/contact`.

## Roadmap

| Phase | Focus | Status |
| --- | --- | --- |
| **Phase 1** | Core Angular 22 SPA, 5 screens, mobile dock, safe-link helper, privacy rules, and `firebase.json` hosting config | Complete |
| **Phase 2** | Real harvested media (31 assets including 12 click-to-play `.mp4` reels and 2 official client verification logos), `Prima Cafe` rebrand & redirect, Light Mode + Dark Mode Client Spotlights fix, pixel-sampled All Breed Care red (`#D42341` / `#F33848`), horizontal footer Explore links, `hellomeganvannessa@gmail.com` sole public email, and automated guardrails | Complete (hotfix branch) |
| **Phase 3** | Direct TikTok/Instagram reel `socialUrl` links, optional public git history purge evaluation, and custom domain migration off `mvannessag.web.app` | Tracked in [Backlog](docs/backlog-and-bugs.md) |
| **Phase 4** | Styled native contact form on `/contact` connected to Google Forms ([see plan](docs/contact-form-plan.md)) | Planned |

## Privacy Note

For safety and privacy, personal phone numbers, the retired personal Gmail address, and private credentials are intentionally never stored in this repository. All project inquiries go through `hellomeganvannessa@gmail.com` (`mailto:`) and verified public social profiles.
