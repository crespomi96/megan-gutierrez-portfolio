# Media Asset Manifest

This folder (`frontend/public/media/`) holds all **31 real harvested assets** used across Megan Gutierrez's portfolio website: 1 portrait, 4 social graphics, 12 reel posters, 12 compressed `.mp4` reels, and 2 official client logo PNGs.

Every time you run `npm start`, `npm run build`, or `npm test` inside `frontend/`, the automatic check-in script (`frontend/scripts/sync-media.mjs`) scans this folder and refreshes `frontend/src/app/core/data/media-manifest.generated.ts`.

## Storage & Bandwidth Summary

- **Total harvested assets**: **31 files** (1 portrait + 4 graphics + 12 reel posters + 12 compressed `.mp4` reels + 2 client logo PNGs)
- **Combined asset size**: `28,838,110` bytes (`27.502 MiB` / **`28.838 MB`** decimal)
- **Image and poster subtotal (19 files)**: `2,617,294` bytes (`2.496 MiB` / **`2.617 MB`** decimal; includes `153,315` bytes for the 2 trimmed client logo PNGs)
- **Compressed `.mp4` video subtotal (12 files)**: `26,220,816` bytes (`25.006 MiB` / **`26.221 MB`** decimal), compressed from `58,967,556` raw bytes (`58.968 MB` decimal, **`55.5%`** reduction)
- **Budget status**: **`57.7%` of the `50 MB` decimal cap** (`55.0%` of `50 MiB`), and well under the `35 MB` target. Largest single file is `all-breed-care/reel-wake-forest-walker.mp4` at `4,501,244` bytes (`4.293 MiB` / `4.501 MB` decimal, **`45.0%` of the `10 MB` cap**, under the `5 MB` per-file target).
- **Click-to-play bandwidth behavior**: Reels mount `<video>` elements only on tap (`preload="none"` until a visitor clicks Play), so initial page visits transfer only images, posters, and logos (`~2.62 MB` uncached across the entire site). On Firebase Spark (`360 MB/day` Hosting transfer), that supports roughly **137 full uncached image-only site visits/day** (much higher with browser caching and single-page browsing), vs about **12 visits/day** if a single visitor played every single reel end to end without caching.

## Complete Live Asset Table (31 Files Total)

| #   | Screen / Client    | Type        | Save Path (inside `frontend/public/media/`)    |     Bytes | MIME Type    | Dimensions / Duration               | Site Path (`portfolio.data.ts`)                       |
| --- | ------------------ | ----------- | ---------------------------------------------- | --------: | ------------ | ----------------------------------- | ----------------------------------------------------- |
| 1   | About              | Portrait    | `portraits/megan-headshot.jpg`                 |    62,083 | `image/jpeg` | `449x799`                           | `/media/portraits/megan-headshot.jpg`                 |
| 2   | Prima Cafe         | Graphic     | `prima-cafe/graphic-blueberry-scones.png`      |   687,457 | `image/png`  | `600x800`                           | `/media/prima-cafe/graphic-blueberry-scones.png`      |
| 3   | Prima Cafe         | Graphic     | `prima-cafe/graphic-bottled-lattes.jpg`        |    69,276 | `image/jpeg` | `654x799`                           | `/media/prima-cafe/graphic-bottled-lattes.jpg`        |
| 4   | Prima Cafe         | Reel Poster | `prima-cafe/poster-event-coffee.jpg`           |    53,308 | `image/jpeg` | `720x1280`                          | `/media/prima-cafe/poster-event-coffee.jpg`           |
| 5   | Prima Cafe         | Reel Poster | `prima-cafe/poster-holiday-espresso.jpg`       |    46,751 | `image/jpeg` | `720x1280`                          | `/media/prima-cafe/poster-holiday-espresso.jpg`       |
| 6   | Prima Cafe         | Reel Poster | `prima-cafe/poster-spring-blossom.jpg`         |   123,927 | `image/jpeg` | `720x1280`                          | `/media/prima-cafe/poster-spring-blossom.jpg`         |
| 7   | Prima Cafe         | Reel Video  | `prima-cafe/reel-event-coffee.mp4`             | 3,259,461 | `video/mp4`  | `720x1280`, `18.99s` (`h264`/`aac`) | `/media/prima-cafe/reel-event-coffee.mp4`             |
| 8   | Prima Cafe         | Reel Video  | `prima-cafe/reel-holiday-espresso.mp4`         | 2,970,165 | `video/mp4`  | `720x1280`, `22.25s` (`h264`/`aac`) | `/media/prima-cafe/reel-holiday-espresso.mp4`         |
| 9   | Prima Cafe         | Reel Video  | `prima-cafe/reel-spring-blossom.mp4`           | 3,702,451 | `video/mp4`  | `540x960`, `23.04s` (`h264`/`aac`)  | `/media/prima-cafe/reel-spring-blossom.mp4`           |
| 10  | The Goddard School | Client Logo | `goddard-school/logo-goddard-school.png`       |    48,155 | `image/png`  | `626x160`                           | `/media/goddard-school/logo-goddard-school.png`       |
| 11  | The Goddard School | Reel Poster | `goddard-school/poster-anatomy-riddle.jpg`     |    71,989 | `image/jpeg` | `720x1280`                          | `/media/goddard-school/poster-anatomy-riddle.jpg`     |
| 12  | The Goddard School | Reel Poster | `goddard-school/poster-classroom-moment.jpg`   |    82,664 | `image/jpeg` | `720x1280`                          | `/media/goddard-school/poster-classroom-moment.jpg`   |
| 13  | The Goddard School | Reel Poster | `goddard-school/poster-plane-flyover.jpg`      |    86,195 | `image/jpeg` | `720x1280`                          | `/media/goddard-school/poster-plane-flyover.jpg`      |
| 14  | The Goddard School | Reel Poster | `goddard-school/poster-preschool-fashion.jpg`  |    82,623 | `image/jpeg` | `720x1280`                          | `/media/goddard-school/poster-preschool-fashion.jpg`  |
| 15  | The Goddard School | Reel Poster | `goddard-school/poster-why-have-this.jpg`      |    34,415 | `image/jpeg` | `720x1280`                          | `/media/goddard-school/poster-why-have-this.jpg`      |
| 16  | The Goddard School | Reel Video  | `goddard-school/reel-anatomy-riddle.mp4`       |   300,931 | `video/mp4`  | `720x1280`, `6.25s` (`h264`/`aac`)  | `/media/goddard-school/reel-anatomy-riddle.mp4`       |
| 17  | The Goddard School | Reel Video  | `goddard-school/reel-classroom-moment.mp4`     | 1,080,432 | `video/mp4`  | `720x1280`, `6.61s` (`h264`/`aac`)  | `/media/goddard-school/reel-classroom-moment.mp4`     |
| 18  | The Goddard School | Reel Video  | `goddard-school/reel-plane-flyover.mp4`        |   661,995 | `video/mp4`  | `720x1280`, `10.69s` (`h264`/`aac`) | `/media/goddard-school/reel-plane-flyover.mp4`        |
| 19  | The Goddard School | Reel Video  | `goddard-school/reel-preschool-fashion.mp4`    | 2,775,818 | `video/mp4`  | `720x1280`, `14.27s` (`h264`/`aac`) | `/media/goddard-school/reel-preschool-fashion.mp4`    |
| 20  | The Goddard School | Reel Video  | `goddard-school/reel-why-have-this.mp4`        | 3,473,542 | `video/mp4`  | `720x1280`, `24.77s` (`h264`/`aac`) | `/media/goddard-school/reel-why-have-this.mp4`        |
| 21  | All Breed Care     | Client Logo | `all-breed-care/logo-all-breed-care.png`       |   105,160 | `image/png`  | `672x549`                           | `/media/all-breed-care/logo-all-breed-care.png`       |
| 22  | All Breed Care     | Graphic     | `all-breed-care/graphic-less-scrolling.png`    |   585,398 | `image/png`  | `600x800`                           | `/media/all-breed-care/graphic-less-scrolling.png`    |
| 23  | All Breed Care     | Graphic     | `all-breed-care/graphic-scheduled-snack.jpg`   |    82,889 | `image/jpeg` | `640x800`                           | `/media/all-breed-care/graphic-scheduled-snack.jpg`   |
| 24  | All Breed Care     | Reel Poster | `all-breed-care/poster-9am-notification.jpg`   |   132,997 | `image/jpeg` | `720x1280`                          | `/media/all-breed-care/poster-9am-notification.jpg`   |
| 25  | All Breed Care     | Reel Poster | `all-breed-care/poster-cats-run-the-house.jpg` |    43,741 | `image/jpeg` | `720x900`                           | `/media/all-breed-care/poster-cats-run-the-house.jpg` |
| 26  | All Breed Care     | Reel Poster | `all-breed-care/poster-dog-walking-promo.jpg`  |    95,438 | `image/jpeg` | `720x1280`                          | `/media/all-breed-care/poster-dog-walking-promo.jpg`  |
| 27  | All Breed Care     | Reel Poster | `all-breed-care/poster-wake-forest-walker.jpg` |   122,828 | `image/jpeg` | `720x1280`                          | `/media/all-breed-care/poster-wake-forest-walker.jpg` |
| 28  | All Breed Care     | Reel Video  | `all-breed-care/reel-9am-notification.mp4`     |   947,138 | `video/mp4`  | `720x1280`, `14.10s` (`h264`/`aac`) | `/media/all-breed-care/reel-9am-notification.mp4`     |
| 29  | All Breed Care     | Reel Video  | `all-breed-care/reel-cats-run-the-house.mp4`   | 1,610,433 | `video/mp4`  | `720x900`, `14.00s` (`h264`/`aac`)  | `/media/all-breed-care/reel-cats-run-the-house.mp4`   |
| 30  | All Breed Care     | Reel Video  | `all-breed-care/reel-dog-walking-promo.mp4`    |   937,206 | `video/mp4`  | `720x1280`, `23.34s` (`h264`/`aac`) | `/media/all-breed-care/reel-dog-walking-promo.mp4`    |
| 31  | All Breed Care     | Reel Video  | `all-breed-care/reel-wake-forest-walker.mp4`   | 4,501,244 | `video/mp4`  | `720x1280`, `13.85s` (`h264`/`aac`) | `/media/all-breed-care/reel-wake-forest-walker.mp4`   |

## Breakdown by Section

- **About Portrait**: 1 image (`portraits/megan-headshot.jpg`)
- **Prima Cafe**: 2 social graphics + 3 reel posters + 3 compressed `.mp4` reels (8 files; no logo PNG harvested per owner decision)
- **The Goddard School**: 1 official logo PNG + 5 reel posters + 5 compressed `.mp4` reels (11 files)
- **All Breed Care**: 1 official logo PNG + 2 social graphics + 4 reel posters + 4 compressed `.mp4` reels (11 files)
- **Total**: **31 files** (`28,838,110` bytes)

## Encoding & Client Logo Notes

- **Video matching**: All 12 Canva `.mp4` reels were paired to their existing local `poster-*.jpg` files using exact SHA-256 verification (12/12 exact matches).
- **Video encoding**: `libx264`, `yuv420p`, `-movflags +faststart`, `aac` stereo `96k` audio. Ten reels use `-crf 28` and `scale='min(720,iw)':-2`. Two larger reels were stepped down to stay under the `5 MB` per-file target: `all-breed-care/reel-wake-forest-walker.mp4` (`-crf 30`, `720x1280`) and `prima-cafe/reel-spring-blossom.mp4` (`-crf 30`, `540x960`).
- **Transparent client logo surfaces**: Both logo PNGs are 8-bit RGBA with transparent backgrounds. `all-breed-care/logo-all-breed-care.png` uses dark/crimson ink (render on a light surface), while `goddard-school/logo-goddard-school.png` uses white ink (render on a dark surface such as `#0d0073`).
- **Adding or replacing media**: Follow [`docs/updating-content-and-media.md`](../../../docs/updating-content-and-media.md), keep each file under `10 MB` (target `< 5 MB`) and the folder under `50 MB` total (target `< 35 MB`), then run `npm run sync-media` inside `frontend/`.
