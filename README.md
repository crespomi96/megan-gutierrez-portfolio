# Megan Gutierrez Portfolio

Welcome to the portfolio website for **Megan Gutierrez**, a creative marketing and social media specialist helping hospitality, education, and pet care brands connect with their communities.

The site is built as a fast, modern single-page website using **Angular 22** and is prepared for hosting on **Firebase Hosting**. It combines a warm, editorial look (cream, burgundy, dusty blue, and warm tan) with a dark, phone-friendly "reel theater" showcase for short-form vertical videos.

## What Is Inside

The website is organized into five connected screens, framed by a consistent header, footer, friendly pop-up message bar, and a mobile bottom dock for easy thumb navigation on phones:

- **Home (`/`)**: Introduces Megan, shares key proof highlights (`1.3 Million` Views, `210.6K` Likes, and `3` Featured Brand Partnerships), and offers a mini interactive Story Deck preview.
- **Client Work & Story Deck (`/work/:slug`)**: A dark theater-style case study showcase for **Prima Coffee**, **The Goddard School**, and **All Breed Care**. Visitors can switch brands using the top progress bars, Previous/Next buttons, or keyboard arrow keys, and swipe through 9:16 vertical reels on mobile.
- **About (`/about`)**: Megan's personal story in three paragraphs, paired with an arched portrait frame and industry focus tags (`Fitness`, `Hospitality`, `Education`, and `Pet Care`).
- **Skills (`/skills`)**: Four dusty-blue cards covering creative design, social media management, marketing and communication, and organization, followed by an Additional Strengths strip.
- **Contact (`/contact`)**: A warm invitation to collaborate with a direct `mailto:` email link, a one-click Copy Email button (with a pop-up confirmation), and social channel pills that stay neatly labeled as "Coming Soon" until live links are added.

Behind the scenes, an automatic media check-in script (`frontend/scripts/sync-media.mjs`) scans the media folder before the site starts, builds, or runs tests. If a photo or video has already been dropped in, it displays right away. If not, the site shows a clean labeled placeholder card so visitors never see broken images or empty video players.

## Quick Start (Running Locally)

You will need **Node.js 22** (or a compatible recent version) installed on your computer. Open a terminal and run:

```bash
cd frontend
npm install
npm start
```

Then open your browser to `http://localhost:4200`. Every time you edit a file or add a photo or video to the media folder, the preview updates smoothly.

Other helpful commands inside `frontend/`:

- `npm run sync-media`: Rescans `frontend/public/media/` and refreshes the media check-in list (this also runs automatically before `start`, `build`, and `test`).
- `npm run build`: Builds the finished production website inside `frontend/dist/frontend/browser/`.
- `npm test -- --watch=false`: Runs the automated checks once to confirm links, client switching, and privacy rules all pass.
- `npx prettier --check .`: Checks that code and files follow consistent formatting.

## Documentation Guides

- [How the Portfolio Works](docs/how-the-portfolio-works.md): A plain-English walkthrough (with a visual map) showing how one master portfolio binder feeds every screen of the site.
- [Updating Content and Media](docs/updating-content-and-media.md): A step-by-step owner's handbook for adding real videos and photos, turning on social links, editing text, and staying safe with privacy.
- [Media Drop-In Checklist](frontend/public/media/README.md): The exact folder and filename table for all 17 photos and videos used across the portfolio.

## Phase 1 vs. Phase 2

- **Phase 1 (Ready Now)**: All five screens, the interactive Story Deck, mobile bottom dock, automatic media check-in, clean placeholder cards, automated tests, and `firebase.json` hosting rules (SPA rewrites and security headers) are built and ready locally. The project is configured for an SSH GitHub remote (`git@github.com:crespomi96/megan-gutierrez-portfolio.git`).
- **Phase 2 (Coming Next)**: Push the repository to GitHub, drop Megan's real headshot, vertical reels, and feed graphics into `frontend/public/media/`, paste live LinkedIn, Instagram, and TikTok links into the data file, and deploy the site live on Firebase Hosting.

## Privacy Note

For safety and privacy, personal phone numbers and private credentials are intentionally never stored in this repository. All project inquiries go through email (`mailto:`) and verified public social profiles.
