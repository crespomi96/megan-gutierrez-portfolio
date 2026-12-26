# Updating Content and Media

This handbook walks you through everyday updates to Megan Gutierrez's portfolio website. You do not need to redesign any pages or dig through layout code. Almost every update happens in just one folder (for photos and videos) or one file (for text and links).

## Table of Contents

- [At a Glance: Where Everything Lives](#at-a-glance-where-everything-lives)
- [1. Adding Real Videos and Photos](#1-adding-real-videos-and-photos)
- [2. Turning On Social Media Links (LinkedIn, Instagram, TikTok)](#2-turning-on-social-media-links-linkedin-instagram-tiktok)
- [3. Editing Your Bio, Client Stories, Metrics, or Skills](#3-editing-your-bio-client-stories-metrics-or-skills)
- [4. Checking Your Changes Before Sharing](#4-checking-your-changes-before-sharing)
- [5. Publishing Updates Safely to GitHub](#5-publishing-updates-safely-to-github)
- [6. Privacy and Safety Checklist](#6-privacy-and-safety-checklist)

---

## At a Glance: Where Everything Lives

```mermaid
flowchart LR
    Photos["Drop videos and photos into frontend/public/media/"]
    Text["Edit words, numbers, and links in portfolio.data.ts"]
    Run["Run npm start or npm run build inside frontend/"]
    AutoScan["sync-media.mjs runs automatically and updates media-manifest.generated.ts"]
    Live["Website displays updated text, live social links, and real media"]

    Photos --> Run
    Run --> AutoScan
    AutoScan --> Live
    Text --> Live
```

- **Photos and videos go in**: `frontend/public/media/`
- **Exact filename checklist**: [`frontend/public/media/README.md`](../frontend/public/media/README.md)
- **All words, numbers, and links go in**: `frontend/src/app/core/data/portfolio.data.ts`
- **Auto-generated media check-in list (do not edit by hand)**: `frontend/src/app/core/data/media-manifest.generated.ts`

---

## 1. Adding Real Videos and Photos

Every placeholder card on the website is already waiting for a specific filename. The moment you drop that file into the matching folder, the placeholder automatically turns into a real photo or playable video.

1. Open the exact checklist in [`frontend/public/media/README.md`](../frontend/public/media/README.md).
2. Create the matching subfolders inside `frontend/public/media/` if they do not exist yet:
   - `frontend/public/media/portraits/`
   - `frontend/public/media/prima-coffee/`
   - `frontend/public/media/goddard-school/`
   - `frontend/public/media/all-breed-care/`
3. Copy your files in using the **exact lowercase filenames** listed in the checklist.
   - Supported video formats: `.mp4`, `.webm` (vertical `9:16` works best for reels).
   - Supported image formats: `.jpg`, `.jpeg`, `.png`, `.webp` (`4:5` works best for the About portrait and feed graphics).
4. Start or rebuild the site inside `frontend/`:
   ```bash
   cd frontend
   npm start
   ```
   You do **not** need to run the scan script separately. `npm run sync-media` runs automatically before `npm start`, `npm run build`, and `npm test`. If you want to refresh the check-in list by itself right away, you can run `npm run sync-media` anytime.
5. Do **not** manually edit `media-manifest.generated.ts`. The script rebuilds that file cleanly every time it runs.

> **Tip:** If a file uses a slightly different name or extension (for example, `.webp` instead of `.jpg`), either rename it to match the checklist or update its `mediaPath` (or `portraitPath`) inside `portfolio.data.ts` so both match exactly.

---

## 2. Turning On Social Media Links (LinkedIn, Instagram, TikTok)

Right now, LinkedIn, Instagram, and TikTok are intentionally left blank so the Contact screen shows clean **Coming Soon** pills instead of dead links.

When a social profile is ready to go live:

1. Open `frontend/src/app/core/data/portfolio.data.ts`.
2. Scroll down to `SOCIAL_LINKS` (your list of social channel cards near the bottom of the file).
3. Find the matching entry (`linkedin`, `instagram`, or `tiktok`).
4. Paste the full `https://` web address into `url` and update `handle` with the real username or display name:

```ts
{
  id: 'instagram',
  label: 'Instagram',
  handle: '@yourhandle',
  url: 'https://www.instagram.com/yourhandle/',
  statusNote: 'Live',
}
```

5. Save the file. What happens automatically:
   - Empty `url: ''` keeps the card as a polite **Coming Soon** pill.
   - A valid `https://` web address passes through the link safety helper (`safe-url.ts`) and turns the card into a clickable button that opens safely in a new tab.
   - Any broken or unsafe link format is blocked automatically so visitors stay protected.

---

## 3. Editing Your Bio, Client Stories, Metrics, or Skills

Because `portfolio.data.ts` is the single master binder for the whole website, one edit updates every screen that displays that piece of information.

Open `frontend/src/app/core/data/portfolio.data.ts` and look for the section you want to update:

| Section name in `portfolio.data.ts` | Plain-English meaning | Where it shows up |
| --- | --- | --- |
| `PROFILE` | Name, role, tagline, location, school, graduation note, email, and brand colors | Top bar, Home snapshot card, About caption, Footer |
| `HERO_CONTENT` | Opening headline, short intro, buttons, industries, and proof numbers (`1.3 Million` Views, `210.6K` Likes, `3` Partnerships) | Home screen |
| `ABOUT_CONTENT` | Portrait path, alt description, three bio paragraphs, and industry badges | About screen |
| `CLIENT_SPOTLIGHTS` | Master list of the three client stories (`prima-coffee`, `goddard-school`, `all-breed-care`), including narratives, metrics, reels, graphics, and deliverables | Home preview deck and Work theater |
| `SKILL_CATEGORIES` | The four rounded dusty-blue skill cards and their bullet items | Skills screen |
| `ADDITIONAL_STRENGTHS` | Bottom strengths strip | Skills screen |
| `CONTACT_CONTENT` | Headline, invitation copy, email address, `mailto:` link, and availability/response notes | Contact screen and Footer |
| `SOCIAL_LINKS` | LinkedIn, Instagram, and TikTok profile cards | Contact screen |

**Helpful reminders while editing:**

- Keep quote marks (`'` or `"`) and trailing commas matching the lines around them.
- If you update Megan's email address, update it in all three spots so everything stays in sync: `PROFILE.email`, `CONTACT_CONTENT.email`, and `CONTACT_CONTENT.mailtoHref`.
- Avoid adding em-dashes in copy; commas, colons, periods, or parentheses read cleanly across all screens.
- Keep each client's `slug` (for example, `prima-coffee`) short, lowercase, and hyphenated, because it becomes part of the web address (`/work/prima-coffee`).

---

## 4. Checking Your Changes Before Sharing

After making edits, open a terminal inside `frontend/` and run these quick checks:

```bash
npm run sync-media
npx prettier --check .
npm run build
npm test -- --watch=false
```

What each check confirms:

- `npm run sync-media`: Indexes every photo and video currently in `frontend/public/media/`.
- `npx prettier --check .`: Confirms formatting is tidy (run `npx prettier --write .` if it asks to tidy a file).
- `npm run build`: Makes sure the website builds cleanly with zero errors.
- `npm test -- --watch=false`: Verifies links are safe, all three client spotlights work, keyboard navigation responds properly, the mobile bottom dock displays its four buttons, and no personal phone number slipped in.

---

## 5. Publishing Updates Safely to GitHub

When your updates look good and you are ready to save them to GitHub, you can run one simple helper script from the main project folder:

```bash
./scripts/publish-repo.sh
```

Here is what it does automatically, in order:

1. **Checks everything locally first:** Runs the media check-in scan, formatting check, production build, automated tests, secret scan, and personal phone-number check. If anything looks off, it stops before sending anything online.
2. **Creates the public GitHub home if needed:** Checks whether the public repository already exists under your GitHub account. If it does not exist yet, it creates a clean empty public repository for you.
3. **Sends your updates up safely:** Points your project at the secure SSH address and pushes your `main` branch.

If you ever want to run just one part by itself:

- `./scripts/publish-repo.sh --verify-only` (run all local checks only)
- `./scripts/publish-repo.sh --create-only` (create the public GitHub repository if missing)
- `./scripts/publish-repo.sh --push-only` (push your branch over SSH)

---

## 6. Privacy and Safety Checklist

Before committing or pushing any updates to GitHub, run through this quick checklist:

- [ ] **No personal phone numbers**: Never type personal phone numbers into `portfolio.data.ts`, docs, tests, or image captions. Keep inquiries routed through email (`mailto:`) and public social profiles only.
- [ ] **No passwords, tokens, or private keys**: Never save `.env` files, `.firebaserc`, API keys, or service-account files inside tracked project folders. (`.firebaserc` is already ignored by Git; `.firebaserc.example` is only a placeholder.)
- [ ] **Check social links**: Use full `https://` links for live profiles and leave unready profiles as `url: ''`.
- [ ] **Run the quick secret-pattern scan** from the repository root before pushing:

```bash
git grep -nE "AIza[0-9A-Za-z_-]{20,}|BEGIN (RSA|OPENSSH|EC|PRIVATE) KEY|private_key_id|ghp_|github_pat_"
```

If that command prints nothing, the scan is clean and you are ready to push.

---

## Quick Technical Note (For Developers)

When pushing updates live to Firebase Hosting, `firebase.json` serves the production build from `frontend/dist/frontend/browser`, rewrites all routes to `/index.html`, keeps `/index.html` set to `no-cache`, caches static assets and media long-term (`immutable`), and applies strict security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`).
