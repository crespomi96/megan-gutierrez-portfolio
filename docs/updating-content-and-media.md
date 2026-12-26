# Updating Content and Media

This handbook walks you through everyday updates to Megan Gutierrez's portfolio website. You do not need to redesign pages or edit layout code. Almost every update happens in just one folder (for photos, posters, verification logos, and compressed reel videos) or one file (for words, colors, and links).

## Table of Contents

- [At a Glance: Where Everything Lives](#at-a-glance-where-everything-lives)
- [1. Adding or Updating Photos, Posters, Logos, and Reel Videos](#1-adding-or-updating-photos-posters-logos-and-reel-videos)
- [2. Media Storage and Free-Tier Bandwidth Budget](#2-media-storage-and-free-tier-bandwidth-budget)
- [3. Turning On Reel Watch Links and Verification Logos](#3-turning-on-reel-watch-links-and-verification-logos)
- [4. Editing Your Bio, Client Stories, Metrics, or Skills](#4-editing-your-bio-client-stories-metrics-or-skills)
- [5. Checking Your Changes Before Sharing](#5-checking-your-changes-before-sharing)
- [6. Privacy and Safety Checklist](#6-privacy-and-safety-checklist)
- [Future Upgrades and Open Backlog](#future-upgrades-and-open-backlog)

---

## At a Glance: Where Everything Lives

```mermaid
flowchart LR
    Photos["Drop or replace files in frontend/public/media/"]
    Text["Edit words, links, and metrics in portfolio.data.ts"]
    Run["Run npm start, npm run build, or ./scripts/publish-repo.sh --verify-only"]
    AutoScan["sync-media.mjs refreshes manifest and check:guardrails validates rules and budget"]
    Live["Website updates text, Light/Dark styling, logos, videos, and links"]

    Photos --> Run
    Run --> AutoScan
    AutoScan --> Live
    Text --> Live
```

- **Photos, reel posters, official client logos, and compressed `.mp4` videos go in**: `frontend/public/media/`
- **Exact current 31-file manifest and byte sizes**: [`frontend/public/media/README.md`](../frontend/public/media/README.md)
- **All words, brand colors, numbers, and links go in**: `frontend/src/app/core/data/portfolio.data.ts`
- **Auto-generated media check-in list (do not edit by hand)**: `frontend/src/app/core/data/media-manifest.generated.ts`
- **Open bugs and deferred TODOs**: [`docs/backlog-and-bugs.md`](backlog-and-bugs.md)

---

## 1. Adding or Updating Photos, Posters, Logos, and Reel Videos

All **31 real media assets** are saved inside `frontend/public/media/`:

- `frontend/public/media/portraits/` (`1` Megan headshot)
- `frontend/public/media/prima-cafe/` (`2` social graphics + `3` reel posters + `3` compressed `.mp4` reels; no client logo per owner decision)
- `frontend/public/media/goddard-school/` (`5` reel posters + `5` compressed `.mp4` reels + `1` official logo PNG)
- `frontend/public/media/all-breed-care/` (`2` social graphics + `4` reel posters + `4` compressed `.mp4` reels + `1` official logo PNG)

To swap a photo, update a social graphic, replace a client logo, or update a short-form vertical reel:

1. Check the exact folder and filename in [`frontend/public/media/README.md`](../frontend/public/media/README.md).
2. Save the file using the **exact lowercase name** listed there (note that two social graphics use `.png`: `graphic-blueberry-scones.png` and `graphic-less-scrolling.png`, and the two official verification logos use `.png`: `logo-goddard-school.png` and `logo-all-breed-care.png`).
3. Supported formats:
   - **Images, posters, and logos**: `.jpg`, `.jpeg`, `.png`, `.webp` (portrait framing for the About headshot and social graphics; vertical framing for short-form reels).
   - **Playable reel videos**: `.mp4`, `.webm` (H.264 `yuv420p` with `-movflags +faststart` works reliably across desktop and mobile browsers). Every reel displays its clean poster image first and mounts `<video>` only when a visitor clicks Play (`ReelPlaybackService` ensures one video plays at a time).
4. **Do not silently downgrade video to static images**: If a reel ever needs to change from video to poster-only, confirm explicitly with the owner first.
5. Run `npm start` or `npm run build` inside `frontend/`. The check-in script (`npm run sync-media`) runs automatically before `start`, `build`, and `test`, so you never need to edit `media-manifest.generated.ts` by hand.

> **Tip:** If you ever replace a `.jpg` with a `.webp` (or change a filename), update the matching `portraitPath`, `logoPath`, `mediaPath`, or `posterPath` inside `portfolio.data.ts` so the names match exactly.

---

## 2. Media Storage and Free-Tier Bandwidth Budget

Keeping files lightweight makes the website load fast on phones and keeps free Firebase Spark hosting (`360 MB/day` Hosting transfer) comfortable as traffic grows.

- **Single file limit**: **`10 MB` max** per file (`10,485,760` bytes), with a target of **`< 5 MB`** per compressed `.mp4` reel.
- **Total folder limit**: **`50 MB` max** across all of `frontend/public/media/` (`52,428,800` bytes), with a target of **`< 35 MB`**.
- **Current verified usage**: **31 assets totaling `28.84 MB` (`28,838,110` bytes / `27.50 MiB`)**, which is **`57.7%` of the `50 MB` cap** (`19` images, posters, and logos = `2.62 MB`; `12` compressed `.mp4` reels = `26.22 MB`, down `55.5%` from `58.97 MB` raw). Largest single file: `all-breed-care/reel-wake-forest-walker.mp4` at **`4.50 MB`** (`45.0%` of the `10 MB` limit). Full per-file breakdown: [`frontend/public/media/README.md`](../frontend/public/media/README.md).
- **Why click-to-play matters for Firebase Spark (`360 MB/day`)**:
  - Visitors load only lightweight images, posters, and small logo PNGs on page load (`2.62 MB` across the entire portfolio's static imagery, with `0` video bytes downloaded until someone taps Play).
  - Compressed `.mp4` reels transfer on demand only for the specific reel a visitor chooses to watch, balancing real playable video quality with lean daily bandwidth usage.
- **Automatic enforcement**: `npm run check:guardrails`, `.github/workflows/weekly-health.yml`, and `./scripts/publish-repo.sh --verify-only` enforce the `10 MB` per-file and `50 MB` total media caps automatically.

---

## 3. Turning On Reel Watch Links and Verification Logos

### Email-First Contact Page

The `/contact` screen keeps outreach simple and focused on **email** (`hellomeganvannessa@gmail.com` via `Direct Email`, `Send an Email`, and `Copy Email`) alongside the **How We Can Work Together** panel.

### Individual Reel Watch Links on Client Work

Each reel inside `CLIENT_SPOTLIGHTS` has optional `socialUrl` and `platformLabel` fields. Once Megan provides direct TikTok or Instagram links (tracked as `TODO-001` in [`docs/backlog-and-bugs.md`](backlog-and-bugs.md)), pasting a valid `https://` URL into `socialUrl` automatically adds a safe **Watch on** external link below the reel's metadata (`safe-url.ts` validates it first and opens it in a new tab with `rel="noopener noreferrer"`). While `socialUrl` is empty (`''`), no link or placeholder label is shown.

### Official Client Verification Logos

The **Campaign Snapshot** sidebar on `/work/:slug` supports subtle clickable logo verification links when both `logoPath` and `websiteUrl` are set:

- **The Goddard School**: `logo-goddard-school.png` on a dark `#0D0073` plaque (`logoSurface: 'dark'`), linking to `https://www.goddardschool.com/`.
- **All Breed Care**: `logo-all-breed-care.png` on a light `#FFFFFF` plaque (`logoSurface: 'light'`), linking to `https://www.allbreedcare.com/`.
- **Prima Cafe**: No logo fields configured (omitted per owner decision).

### Pixel-Sampled Brand Colors

Always sample client colors programmatically from official logos or brand assets rather than eyeballing hex codes:

- **Prima Cafe**: `#F70D8A` Light Mode / `#FF4DAE` Dark Mode
- **The Goddard School**: `#0D0073` Light Mode / `#5B7BFF` Dark Mode
- **All Breed Care**: `#D42341` Light Mode / `#F33848` Dark Mode

---

## 4. Editing Your Bio, Client Stories, Metrics, or Skills

Because `portfolio.data.ts` is the single master binder for the whole site, one edit updates every screen that uses it:

| Section name in `portfolio.data.ts` | Plain-English meaning | Where it shows up |
| --- | --- | --- |
| `PROFILE` | Name, role, tagline, Raleigh-Durham Triangle location, bachelor's degree note, `hellomeganvannessa@gmail.com`, and pixel-sampled brand colors | Top bar, Home snapshot card, About caption, Footer |
| `HERO_CONTENT` | Opening headline, short intro, buttons, industries, and proof numbers (`1.3 Million` Views, `210.6K` Likes, `3` Partnerships) | Home screen |
| `ABOUT_CONTENT` | Portrait path, alt description, three bio paragraphs, and industry badges | About screen |
| `CLIENT_SPOTLIGHTS` | Master list of the three brand stories (`prima-cafe`, `goddard-school`, `all-breed-care`), including narratives, metrics, reels, posters, social graphics, optional `socialUrl`, verification logo fields, and deliverables | Home **Client Spotlights** preview and **Client Work** showcase |
| `SKILL_CATEGORIES` | The four rounded powder-blue skill cards and their bullet items | Skills screen |
| `ADDITIONAL_STRENGTHS` | Bottom strengths strip | Skills screen |
| `CONTACT_CONTENT` | Headline, invitation copy, `hellomeganvannessa@gmail.com`, `mailto:` link, availability/response notes, collaboration overview, and service area | Contact screen, Footer, and Mobile Bottom Dock |

**Helpful reminders while editing:**

- Keep quote marks and commas matching the lines around them.
- `hellomeganvannessa@gmail.com` is the sole public contact email. If Megan ever switches public emails again, update `PROFILE.email`, `CONTACT_CONTENT.email`, and `CONTACT_CONTENT.mailtoHref` together and update the guardrail test.
- Keep live-facing copy free of em-dashes, aspect-ratio tags, pitch-deck jargon, or internal developer hints (`npm run check:guardrails` checks these automatically).
- Keep each client's `slug` (for example, `prima-cafe`) short, lowercase, and hyphenated because it becomes part of the web address (`/work/prima-cafe`). Note that `/work/prima-coffee` redirects cleanly to `/work/prima-cafe`.

---

## 5. Checking Your Changes Before Sharing

From the **repository root**, the easiest all-in-one check is:

```bash
./scripts/publish-repo.sh --verify-only
```

It runs `sync-media`, `npm run check:guardrails`, Prettier formatting, the production build, all Vitest tests (including guardrail specs), secret-pattern scans, retired-email and US phone scans, and the media budget check (`<= 10 MB`/file, `<= 50 MB` total).

Or run the frontend checks directly inside `frontend/`:

```bash
npm run sync-media
npm run check:guardrails
npx prettier --check .
npm run build
npm test -- --watch=false
```

Before opening a PR with UI, theme, or media updates, also verify visually in **both Light Mode and Dark Mode** at **Desktop (`1280px`)** and **Mobile (`390px`)**, confirming horizontal footer navigation, click-to-play video playback, and client logo visibility.

---

## 6. Privacy and Safety Checklist

Before committing or pushing updates to GitHub:

- [ ] **Sole public email only**: Use `hellomeganvannessa@gmail.com` everywhere and never reintroduce the retired personal Gmail address.
- [ ] **No personal phone numbers**: Never type personal phone numbers into `portfolio.data.ts`, docs, scripts, workflows, tests, or captions.
- [ ] **No passwords, tokens, or private keys**: Never save `.env` files, `.firebaserc`, API keys, or service-account JSONs in tracked folders.
- [ ] **Check live links**: Use full `https://` links for verified client sites and live reel post links; leave unready `socialUrl` values blank (`''`).
- [ ] **Run the secret-pattern scan** from the repository root before pushing:

```bash
git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
```

If that command prints nothing (aside from the documented scan rule itself), and `./scripts/publish-repo.sh --verify-only` passes, you are clean and ready to push.

---

## Future Upgrades and Open Backlog

- Open bugs (none currently) and deferred TODOs (including direct TikTok/Instagram `socialUrl` links for all 12 reels, optional public git history purge evaluation, and custom domain migration off `mvannessag.web.app`) live in [`docs/backlog-and-bugs.md`](backlog-and-bugs.md).
- The planned Phase 4 styled native contact form connected to Google Forms is documented in [`docs/contact-form-plan.md`](contact-form-plan.md).
