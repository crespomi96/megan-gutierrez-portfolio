# Megan Gutierrez Portfolio

Welcome to the portfolio website for **Megan Gutierrez**, a creative marketing and social media specialist based in the **Raleigh-Durham Triangle, NC** area. Completing her bachelor's degree in Exercise and Sport Science, Megan helps hospitality, education, and pet care brands grow through authentic storytelling and community connection.

The site is built as a fast, modern single-page website using **Angular 22** and is prepared for hosting on **Firebase Hosting**. It combines a bold, popping Light Mode inspired by Megan's editorial brand palette (cream, burgundy, powder blue, warm gold, and distinct client colors) with an optional full-site Dark Mode toggle.

## What Is Inside

The website is organized into five connected screens, framed by a sticky top bar (with a Light/Dark theme switch), a floating mobile bottom dock, a clean footer, and a friendly pop-up toast bar:

- **Home (`/`)**: Introduces Megan, highlights key proof numbers (`1.3 Million` Views, `210.6K` Likes, and `3` Featured Brand Partnerships), previews the interactive **Story Deck**, and features a horizontal **Explore** rail across desktop and mobile.
- **Client Work & Story Deck (`/work/:slug`)**: Case study showcase for **Prima Cafe** (`/work/prima-cafe`), **The Goddard School** (`/work/goddard-school`), and **All Breed Care** (`/work/all-breed-care`). Each brand carries its own visual personality, real harvested feed graphics and 9:16 reel posters, top progress bars, Previous/Next controls, and keyboard arrow-key switching. (Visiting the older `/work/prima-coffee` address redirects smoothly to `/work/prima-cafe`.)
- **About (`/about`)**: Megan's personal story in three paragraphs, paired with her real arched portrait headshot and industry focus tags (`Fitness`, `Hospitality`, `Education`, and `Pet Care`).
- **Skills (`/skills`)**: Four bold powder-blue cards in Light Mode (and crisp slate-blue in Dark Mode) covering content creation, social media management, marketing and communication, and organization, followed by an Additional Strengths strip.
- **Contact (`/contact`)**: A warm invitation to collaborate with a direct `mailto:` email link, a one-click Copy Email button (with pop-up confirmation), and social channel pills that stay neatly labeled as "Coming Soon" until live links are added.

**Real Media & Smart Sizing:** All **17 harvested images and reel posters** (`2.46 MB` total, only `4.7%` of the `50 MB` media budget) live in `frontend/public/media/`. An automatic check-in script (`frontend/scripts/sync-media.mjs`) scans that folder before the site starts, builds, or runs tests so every screen knows whether to play a video, display a real poster/photo, or fall back to a clean placeholder card.

**Light Mode + Dark Mode:** A Sun/Moon toggle in the top bar switches every screen cleanly between Light Mode (the default) and Dark Mode, saving each visitor's preference in their browser.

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
- `npm run build`: Builds the finished production website inside `frontend/dist/frontend/browser/`.
- `npm test -- --watch=false`: Runs the automated test suite (theme switching, safe links, client spotlights, mobile dock, and privacy checks).
- `npx prettier --check .`: Verifies consistent code and doc formatting.

From the repository root, you can also run the portable verify/publish helper:

```bash
./scripts/publish-repo.sh --verify-only   # Checks media budget, formatting, build, tests, secrets, and privacy
./scripts/publish-repo.sh                 # Verifies, creates GitHub repo if needed, and pushes over SSH
```

## Documentation Guides

- [How the Portfolio Works](docs/how-the-portfolio-works.md): Plain-English walkthrough (with a visual map) showing how the master portfolio binder, `ThemeService`, and front-desk media check-in list power every screen.
- [Updating Content and Media](docs/updating-content-and-media.md): Step-by-step owner's handbook covering media drop-ins, storage/bandwidth budgets, live social links, editing text, and privacy safety checks.
- [Media Asset Manifest](frontend/public/media/README.md): Complete table of all 17 live images and reel posters (exact filenames, byte sizes, MIME types, dimensions, and optional `.mp4` instructions).
- [Phase 4 Contact Form Plan](docs/contact-form-plan.md): Planning spec for the future Google Forms-powered lead intake form on `/contact`.

## Roadmap (Phases 1 to 4)

| Phase | Focus | Status |
| --- | --- | --- |
| **Phase 1** | Core Angular 22 SPA, 5 screens, mobile dock, safe-link helper, privacy rules, and `firebase.json` hosting config | Complete |
| **Phase 2** | Real harvested media (17 assets), `Prima Cafe` rebrand & redirect, Light Mode + Dark Mode toggle, popping client colors, horizontal Explore rail, and media budget guardrails | In progress / Finishing |
| **Phase 3** | Push to GitHub over SSH, paste live social profile URLs, and launch live on Firebase Hosting | Planned |
| **Phase 4** | Styled native contact form on `/contact` connected to Google Forms ([see plan](docs/contact-form-plan.md)) | Planned |

## Privacy Note

For safety and privacy, personal phone numbers and private credentials are intentionally never stored in this repository. All project inquiries go through email (`mailto:`) and verified public social profiles.
