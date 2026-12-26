# Media Drop-In Checklist

Drop Megan Gutierrez's real headshot, vertical reels, and feed graphics into this folder (`frontend/public/media/`) using the exact subfolder and filename paths below.

Right now, this folder holds no media files, so the website automatically displays clean, labeled placeholder cards with zero broken links. The moment you drop a file in and start or build the site, the automatic check-in script (`frontend/scripts/sync-media.mjs`) spots it and swaps the placeholder out for the real photo or playable video.

## Recommended Formats

- **Vertical Reels**: `.mp4` (or `.webm`), `9:16` vertical orientation (for example, `1080 x 1920`). Keep file sizes reasonably compressed so videos load quickly on mobile data.
- **Portrait and Feed Graphics**: `.jpg` (or `.webp`, `.jpeg`, `.png`), `4:5` portrait orientation works best for both Megan's arch portrait on the About screen and the static promo cards on the Work screen.

## How to Activate Your Files

1. Create the subfolders below inside `frontend/public/media/` (`portraits/`, `prima-coffee/`, `goddard-school/`, `all-breed-care/`).
2. Place each file using the exact name in the **Save As (inside `frontend/public/media/`)** column.
3. Run `npm start` or `npm run build` inside `frontend/` (or run `npm run sync-media` directly). The script automatically updates `frontend/src/app/core/data/media-manifest.generated.ts`.

## Complete Drop-In Checklist (17 Files Total)

| #   | Screen / Client    | Type             | Title / Description                                | Save As (inside `frontend/public/media/`)    | Site Path (`portfolio.data.ts`)                     |
| --- | ------------------ | ---------------- | -------------------------------------------------- | -------------------------------------------- | --------------------------------------------------- |
| 1   | About              | Portrait (`4:5`) | Megan Gutierrez headshot                           | `portraits/megan-headshot.jpg`               | `/media/portraits/megan-headshot.jpg`               |
| 2   | Prima Coffee       | Reel (`9:16`)    | POV: you ordered Prima coffee for your event       | `prima-coffee/reel-event-coffee.mp4`         | `/media/prima-coffee/reel-event-coffee.mp4`         |
| 3   | Prima Coffee       | Reel (`9:16`)    | TIS THE SEASON (holiday espresso)                  | `prima-coffee/reel-holiday-espresso.mp4`     | `/media/prima-coffee/reel-holiday-espresso.mp4`     |
| 4   | Prima Coffee       | Reel (`9:16`)    | Spring days call for coffee you can take anywhere. | `prima-coffee/reel-spring-blossom.mp4`       | `/media/prima-coffee/reel-spring-blossom.mp4`       |
| 5   | Prima Coffee       | Graphic (`4:5`)  | BOTTLED LATTES (coffee subscription graphic)       | `prima-coffee/graphic-bottled-lattes.jpg`    | `/media/prima-coffee/graphic-bottled-lattes.jpg`    |
| 6   | Prima Coffee       | Graphic (`4:5`)  | Blueberry Scones (pastry promo)                    | `prima-coffee/graphic-blueberry-scones.jpg`  | `/media/prima-coffee/graphic-blueberry-scones.jpg`  |
| 7   | The Goddard School | Reel (`9:16`)    | PRESCHOOL FASHION                                  | `goddard-school/reel-preschool-fashion.mp4`  | `/media/goddard-school/reel-preschool-fashion.mp4`  |
| 8   | The Goddard School | Reel (`9:16`)    | can't believe this plane flew so close!            | `goddard-school/reel-plane-flyover.mp4`      | `/media/goddard-school/reel-plane-flyover.mp4`      |
| 9   | The Goddard School | Reel (`9:16`)    | Classroom anatomy riddle                           | `goddard-school/reel-anatomy-riddle.mp4`     | `/media/goddard-school/reel-anatomy-riddle.mp4`     |
| 10  | The Goddard School | Reel (`9:16`)    | Why have this...? (classroom clip)                 | `goddard-school/reel-why-have-this.mp4`      | `/media/goddard-school/reel-why-have-this.mp4`      |
| 11  | The Goddard School | Reel (`9:16`)    | Classroom Moment (hand and shoe interaction)       | `goddard-school/reel-classroom-moment.mp4`   | `/media/goddard-school/reel-classroom-moment.mp4`   |
| 12  | All Breed Care     | Reel (`9:16`)    | DOG WALKING & PETSITTING promo                     | `all-breed-care/reel-dog-walking-promo.mp4`  | `/media/all-breed-care/reel-dog-walking-promo.mp4`  |
| 13  | All Breed Care     | Reel (`9:16`)    | Your cats run the house. We just follow the rules. | `all-breed-care/reel-cats-run-the-house.mp4` | `/media/all-breed-care/reel-cats-run-the-house.mp4` |
| 14  | All Breed Care     | Reel (`9:16`)    | 9:00 AM lock-screen notification mockup            | `all-breed-care/reel-9am-notification.mp4`   | `/media/all-breed-care/reel-9am-notification.mp4`   |
| 15  | All Breed Care     | Reel (`9:16`)    | Looking for a dog walker near Wake Forest?         | `all-breed-care/reel-wake-forest-walker.mp4` | `/media/all-breed-care/reel-wake-forest-walker.mp4` |
| 16  | All Breed Care     | Graphic (`4:5`)  | Waiting patiently, for my next scheduled snack.    | `all-breed-care/graphic-scheduled-snack.jpg` | `/media/all-breed-care/graphic-scheduled-snack.jpg` |
| 17  | All Breed Care     | Graphic (`4:5`)  | less scrolling / more throwing                     | `all-breed-care/graphic-less-scrolling.jpg`  | `/media/all-breed-care/graphic-less-scrolling.jpg`  |

## Breakdown by Section

- **About Portrait**: 1 image
- **Prima Coffee**: 3 vertical reels + 2 feed graphics (5 files)
- **The Goddard School**: 5 vertical reels (5 files)
- **All Breed Care**: 4 vertical reels + 2 feed graphics (6 files)
- **Total**: 17 files

## Need a Different Format?

If your file is `.webp` or `.png` instead of `.jpg` (or `.webm` instead of `.mp4`), update the matching `portraitPath` or `mediaPath` inside `frontend/src/app/core/data/portfolio.data.ts`, then run `npm run sync-media` (or restart `npm start`). For full step-by-step help, see [`docs/updating-content-and-media.md`](../../../docs/updating-content-and-media.md).
