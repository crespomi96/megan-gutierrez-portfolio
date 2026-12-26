# Media Asset Manifest

This folder (`frontend/public/media/`) holds all **17 real harvested images and reel posters** used across Megan Gutierrez's portfolio website.

Every time you run `npm start`, `npm run build`, or `npm test` inside `frontend/`, the automatic check-in script (`frontend/scripts/sync-media.mjs`) scans this folder and refreshes `frontend/src/app/core/data/media-manifest.generated.ts`.

## Storage & Bandwidth Summary

- **Total harvested image assets**: **17 files**
- **Combined image size**: `2,463,979` bytes (`2.350 MiB` / **`2.464 MB`** decimal)
- **Budget status**: **`4.7%` of the `50 MB` total budget**; largest single file is `687,457` bytes (`0.656 MiB`, **`6.6%` of the `10 MB`/file limit**)
- **Firebase Spark free-tier estimate (`360 MB/day` Hosting transfer)**: roughly **146 full uncached image-set visits/day** (much higher with repeat browser caching)
- **Quick optimization note**: The two `600x800` PNG graphics (`prima-cafe/graphic-blueberry-scones.png` and `all-breed-care/graphic-less-scrolling.png`) account for `1.27 MB` (about half of total bytes). Converting them to compressed `.webp` or `.jpg` later would roughly double daily free-tier capacity.

## Complete Live Asset Table (17 Files Total)

| #   | Screen / Client    | Type        | Save Path (inside `frontend/public/media/`)    |   Bytes | MIME Type    | Dimensions | Site Path (`portfolio.data.ts`)                       |
| --- | ------------------ | ----------- | ---------------------------------------------- | ------: | ------------ | ---------- | ----------------------------------------------------- |
| 1   | About              | Portrait    | `portraits/megan-headshot.jpg`                 |  62,083 | `image/jpeg` | `449x799`  | `/media/portraits/megan-headshot.jpg`                 |
| 2   | Prima Cafe         | Graphic     | `prima-cafe/graphic-bottled-lattes.jpg`        |  69,276 | `image/jpeg` | `654x799`  | `/media/prima-cafe/graphic-bottled-lattes.jpg`        |
| 3   | Prima Cafe         | Graphic     | `prima-cafe/graphic-blueberry-scones.png`      | 687,457 | `image/png`  | `600x800`  | `/media/prima-cafe/graphic-blueberry-scones.png`      |
| 4   | Prima Cafe         | Reel Poster | `prima-cafe/poster-event-coffee.jpg`           |  53,308 | `image/jpeg` | `720x1280` | `/media/prima-cafe/poster-event-coffee.jpg`           |
| 5   | Prima Cafe         | Reel Poster | `prima-cafe/poster-holiday-espresso.jpg`       |  46,751 | `image/jpeg` | `720x1280` | `/media/prima-cafe/poster-holiday-espresso.jpg`       |
| 6   | Prima Cafe         | Reel Poster | `prima-cafe/poster-spring-blossom.jpg`         | 123,927 | `image/jpeg` | `720x1280` | `/media/prima-cafe/poster-spring-blossom.jpg`         |
| 7   | The Goddard School | Reel Poster | `goddard-school/poster-preschool-fashion.jpg`  |  82,623 | `image/jpeg` | `720x1280` | `/media/goddard-school/poster-preschool-fashion.jpg`  |
| 8   | The Goddard School | Reel Poster | `goddard-school/poster-plane-flyover.jpg`      |  86,195 | `image/jpeg` | `720x1280` | `/media/goddard-school/poster-plane-flyover.jpg`      |
| 9   | The Goddard School | Reel Poster | `goddard-school/poster-anatomy-riddle.jpg`     |  71,989 | `image/jpeg` | `720x1280` | `/media/goddard-school/poster-anatomy-riddle.jpg`     |
| 10  | The Goddard School | Reel Poster | `goddard-school/poster-why-have-this.jpg`      |  34,415 | `image/jpeg` | `720x1280` | `/media/goddard-school/poster-why-have-this.jpg`      |
| 11  | The Goddard School | Reel Poster | `goddard-school/poster-classroom-moment.jpg`   |  82,664 | `image/jpeg` | `720x1280` | `/media/goddard-school/poster-classroom-moment.jpg`   |
| 12  | All Breed Care     | Graphic     | `all-breed-care/graphic-scheduled-snack.jpg`   |  82,889 | `image/jpeg` | `640x800`  | `/media/all-breed-care/graphic-scheduled-snack.jpg`   |
| 13  | All Breed Care     | Graphic     | `all-breed-care/graphic-less-scrolling.png`    | 585,398 | `image/png`  | `600x800`  | `/media/all-breed-care/graphic-less-scrolling.png`    |
| 14  | All Breed Care     | Reel Poster | `all-breed-care/poster-dog-walking-promo.jpg`  |  95,438 | `image/jpeg` | `720x1280` | `/media/all-breed-care/poster-dog-walking-promo.jpg`  |
| 15  | All Breed Care     | Reel Poster | `all-breed-care/poster-cats-run-the-house.jpg` |  43,741 | `image/jpeg` | `720x900`  | `/media/all-breed-care/poster-cats-run-the-house.jpg` |
| 16  | All Breed Care     | Reel Poster | `all-breed-care/poster-9am-notification.jpg`   | 132,997 | `image/jpeg` | `720x1280` | `/media/all-breed-care/poster-9am-notification.jpg`   |
| 17  | All Breed Care     | Reel Poster | `all-breed-care/poster-wake-forest-walker.jpg` | 122,828 | `image/jpeg` | `720x1280` | `/media/all-breed-care/poster-wake-forest-walker.jpg` |

## Breakdown by Section

- **About Portrait**: 1 image
- **Prima Cafe**: 2 feed graphics + 3 vertical reel posters (5 files)
- **The Goddard School**: 5 vertical reel posters (5 files)
- **All Breed Care**: 2 feed graphics + 4 vertical reel posters (6 files)
- **Total**: **17 files** (`2,463,979` bytes)

## Optionally Adding Real `.mp4` Videos Later

All 12 reels are intentionally served as crisp, fast-loading **poster images** today, with optional `socialUrl` fields ready in `frontend/src/app/core/data/portfolio.data.ts` so visitors can jump out to Instagram or TikTok without burning Hosting bandwidth.

If you ever want to self-host a real video inside this folder:

1. Keep each file well under **`10 MB`** (and all files in this folder under **`50 MB`** total). As a benchmark, one sample `.mp4` clip checked at `2.74 MB` would roughly halve daily Firebase Spark free-tier visits if loaded by visitors.
2. Save the clip using the matching `mediaPath` already reserved inside `portfolio.data.ts` (for example, `prima-cafe/reel-event-coffee.mp4`, `goddard-school/reel-preschool-fashion.mp4`, or `all-breed-care/reel-dog-walking-promo.mp4`).
3. Run `npm run sync-media` (or restart `npm start` / run `npm run build`). The reel card automatically switches from the poster card to a playable `<video controls playsinline preload="metadata">` player using the matching `poster-*.jpg` as its cover frame.

For full step-by-step help and budget checks, see [`docs/updating-content-and-media.md`](../../../docs/updating-content-and-media.md).
