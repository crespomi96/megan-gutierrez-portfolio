# Updating Content and Media

This handbook walks you through everyday updates to Megan Gutierrez's portfolio website. You do not need to redesign pages or edit layout code. Almost every update happens in just one folder (for photos, posters, and optional videos) or one file (for words, colors, and links).

## Table of Contents

- [At a Glance: Where Everything Lives](#at-a-glance-where-everything-lives)
- [1. Adding or Updating Photos, Posters, and Optional Videos](#1-adding-or-updating-photos-posters-and-optional-videos)
- [2. Media Storage and Free-Tier Bandwidth Budget](#2-media-storage-and-free-tier-bandwidth-budget)
- [3. Turning On Social Media Links and Reel Watch Links](#3-turning-on-social-media-links-and-reel-watch-links)
- [4. Editing Your Bio, Client Stories, Metrics, or Skills](#4-editing-your-bio-client-stories-metrics-or-skills)
- [5. Checking Your Changes Before Sharing](#5-checking-your-changes-before-sharing)
- [6. Privacy and Safety Checklist](#6-privacy-and-safety-checklist)
- [Future Upgrade: Contact Form (Phase 4)](#future-upgrade-contact-form-phase-4)

---

## At a Glance: Where Everything Lives

```mermaid
flowchart LR
    Photos["Drop or replace files in frontend/public/media/"]
    Text["Edit words, links, and metrics in portfolio.data.ts"]
    Run["Run npm start, npm run build, or ./scripts/publish-repo.sh --verify-only"]
    AutoScan["sync-media.mjs refreshes media-manifest.generated.ts and budget check runs"]
    Live["Website updates text, Light/Dark styling, links, and real media"]

    Photos --> Run
    Run --> AutoScan
    AutoScan --> Live
    Text --> Live
```

- **Photos, reel posters, and optional videos go in**: `frontend/public/media/`
- **Exact current 17-file manifest**: [`frontend/public/media/README.md`](../frontend/public/media/README.md)
- **All words, brand colors, numbers, and links go in**: `frontend/src/app/core/data/portfolio.data.ts`
- **Auto-generated media check-in list (do not edit by hand)**: `frontend/src/app/core/data/media-manifest.generated.ts`

---

## 1. Adding or Updating Photos, Posters, and Optional Videos

All **17 real images and reel posters** are already saved inside `frontend/public/media/`:

- `frontend/public/media/portraits/` (Megan's headshot)
- `frontend/public/media/prima-cafe/` (2 feed graphics + 3 reel posters)
- `frontend/public/media/goddard-school/` (5 reel posters)
- `frontend/public/media/all-breed-care/` (2 feed graphics + 4 reel posters)

To swap a photo, add a new graphic, or optionally drop in a real `.mp4` reel video later:

1. Check the exact folder and filename in [`frontend/public/media/README.md`](../frontend/public/media/README.md).
2. Save the file using the **exact lowercase name** listed there (note that two feed graphics use `.png`: `graphic-blueberry-scones.png` and `graphic-less-scrolling.png`).
3. Supported formats:
   - **Images and posters**: `.jpg`, `.jpeg`, `.png`, `.webp` (`4:5` works best for the About portrait and feed graphics; `9:16` works best for vertical reel posters).
   - **Optional videos**: `.mp4`, `.webm` (vertical `9:16`). Whenever a matching `.mp4` file is dropped in, the reel card automatically upgrades from showing the poster cover to playing the real video with controls!
4. Run `npm start` or `npm run build` inside `frontend/`. The check-in script (`npm run sync-media`) runs automatically before `start`, `build`, and `test`, so you never need to edit `media-manifest.generated.ts` by hand.

> **Tip:** If you ever replace a `.jpg` with a `.webp` (or change a filename), update the matching `portraitPath`, `mediaPath`, or `posterPath` inside `portfolio.data.ts` so the names match exactly.

---

## 2. Media Storage and Free-Tier Bandwidth Budget

Keeping files lightweight makes the website load fast on phones and keeps free hosting comfortable as traffic grows.

- **Single file limit**: **`10 MB` max** per file (`10,485,760` bytes).
- **Total folder limit**: **`50 MB` max** across all of `frontend/public/media/` (`52,428,800` bytes).
- **Current usage**: **17 images totaling `2.46 MB` (`2.35 MiB`)**, which is only **`4.7%` of the `50 MB` budget**. The largest single file (`prima-cafe/graphic-blueberry-scones.png`) is `687 KB` (`6.6%` of the `10 MB` limit).
- **Firebase Spark free-tier tip (`360 MB/day` Hosting transfer)**:
  - At `2.46 MB` per full uncached load, the free tier comfortably supports roughly **146 full image-set visits per day** (and far more with repeat browser caching).
  - The two `.png` graphics (`graphic-blueberry-scones.png` and `graphic-less-scrolling.png`) make up about **half (`1.27 MB`)** of the entire media folder. Converting those two PNGs to compressed `.webp` or `.jpg` later would roughly double daily free-tier capacity.
  - Because hosting full `.mp4` videos uses significantly more daily transfer than poster images (a single sample reel is `2.74 MB`), keeping reels as crisp **9:16 poster covers + live Instagram/TikTok links** is the lightest and most budget-friendly approach. If you do self-host video later, consider hosting just one featured highlight reel.

Good news: **`./scripts/publish-repo.sh --verify-only`** checks these `10 MB` per-file and `50 MB` total media limits **automatically** every time it runs, so oversized files cannot slip into a release by accident.

---

## 3. Turning On Social Media Links and Reel Watch Links

### Profile Buttons on the Contact Screen

Right now, LinkedIn, Instagram, and TikTok are intentionally blank so `/contact` displays clean **Coming Soon** pills instead of dead links.

When a profile is ready:

1. Open `frontend/src/app/core/data/portfolio.data.ts`.
2. Scroll to `SOCIAL_LINKS`.
3. Paste the full `https://` address into `url` and update `handle`:

```ts
{
  id: 'instagram',
  label: 'Instagram',
  handle: '@yourhandle',
  url: 'https://www.instagram.com/yourhandle/',
  statusNote: 'Live',
}
```

### Individual Reel Watch Links on the Work Screen

Each reel inside `CLIENT_SPOTLIGHTS` already has optional `socialUrl` and `platformLabel` fields. While `socialUrl` is empty (`''`), the reel poster displays a calm **Reel Cover** chip. The moment you paste a valid `https://` post link into `socialUrl`, it automatically upgrades into a clickable **Watch on Instagram** (or **Watch on Instagram / TikTok**) pill that opens safely in a new tab after passing through `safe-url.ts`.

---

## 4. Editing Your Bio, Client Stories, Metrics, or Skills

Because `portfolio.data.ts` is the single master binder for the whole site, one edit updates every screen that uses it:

| Section name in `portfolio.data.ts` | Plain-English meaning | Where it shows up |
| --- | --- | --- |
| `PROFILE` | Name, role, tagline, Raleigh-Durham Triangle location, bachelor's degree note, email, and brand colors | Top bar, Home snapshot card, About caption, Footer |
| `HERO_CONTENT` | Opening headline, short intro, buttons, industries, and proof numbers (`1.3 Million` Views, `210.6K` Likes, `3` Partnerships) | Home screen |
| `ABOUT_CONTENT` | Portrait path, alt description, three bio paragraphs, and industry badges | About screen |
| `CLIENT_SPOTLIGHTS` | Master list of the three brand stories (`prima-cafe`, `goddard-school`, `all-breed-care`), including narratives, metrics, reels, posters, graphics, and deliverables | Home preview deck and Work showcase |
| `SKILL_CATEGORIES` | The four rounded powder-blue skill cards and their bullet items | Skills screen |
| `ADDITIONAL_STRENGTHS` | Bottom strengths strip | Skills screen |
| `CONTACT_CONTENT` | Headline, invitation copy, email address, `mailto:` link, and availability/response notes | Contact screen, Footer, and Mobile Bottom Dock |
| `SOCIAL_LINKS` | LinkedIn, Instagram, and TikTok profile cards | Contact screen |

**Helpful reminders while editing:**

- Keep quote marks and commas matching the lines around them.
- If you ever change Megan's email address, update all three matching places: `PROFILE.email`, `CONTACT_CONTENT.email`, and `CONTACT_CONTENT.mailtoHref`.
- Avoid em-dashes in copy; commas, colons, periods, or parentheses stay crisp on every device.
- Keep each client's `slug` (for example, `prima-cafe`) short, lowercase, and hyphenated because it becomes part of the web address (`/work/prima-cafe`). Note that `/work/prima-coffee` already redirects cleanly to `/work/prima-cafe`.

---

## 5. Checking Your Changes Before Sharing

From the **repository root**, the easiest all-in-one check is:

```bash
./scripts/publish-repo.sh --verify-only
```

It runs the media budget check (`<= 10 MB`/file, `<= 50 MB` total), indexes media via `sync-media`, checks Prettier formatting, builds the production website, runs all automated tests, and scans for stray secrets or phone numbers.

Or run the frontend checks directly inside `frontend/`:

```bash
npm run sync-media
npx prettier --check .
npm run build
npm test -- --watch=false
```

---

## 6. Privacy and Safety Checklist

Before committing or pushing updates to GitHub:

- [ ] **No personal phone numbers**: Never type personal phone numbers into `portfolio.data.ts`, docs, tests, or captions. Keep inquiries routed through email (`mailto:`) and verified public social profiles.
- [ ] **No passwords, tokens, or private keys**: Never save `.env` files, `.firebaserc`, API keys, or service-account JSONs in tracked folders.
- [ ] **Check live links**: Use full `https://` links for active social profiles and reel post links; leave unready ones blank (`''`).
- [ ] **Run the secret-pattern scan** from the repository root before pushing:

```bash
git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
```

If that command prints nothing (aside from the documented scan rule itself), you are clean and ready to push.

---

## Future Upgrade: Contact Form (Phase 4)

A styled native contact form on `/contact` connected to Google Forms is planned for Phase 4. It is not coded yet so Phase 2 and Phase 3 stay focused and lightweight. Read the full plan in [`docs/contact-form-plan.md`](contact-form-plan.md).
