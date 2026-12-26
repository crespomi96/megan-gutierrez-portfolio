import { describe, expect, it } from 'vitest';
import { AVAILABLE_MEDIA_PATHS, hasMediaAsset } from '../core/data/media-manifest.generated';
import { ABOUT_CONTENT, CLIENT_SPOTLIGHTS, PROFILE } from '../core/data/portfolio.data';
import { isSafeHref } from '../core/utils/safe-url';

describe('Media and brand guardrails', () => {
  it('backs every reel with either a real local video asset or a safe social link', () => {
    for (const client of CLIENT_SPOTLIGHTS) {
      for (const reel of client.reels) {
        const hasLocalVideo =
          hasMediaAsset(reel.mediaPath) && /\.(mp4|webm)$/i.test(reel.mediaPath);
        const hasExternalLink = isSafeHref(reel.socialUrl ?? '');
        expect(
          hasLocalVideo || hasExternalLink,
          `Reel "${reel.id}" must have a local .mp4/.webm file or safe socialUrl`,
        ).toBe(true);
      }
    }
  });

  it('indexes every portrait, reel poster, social graphic, and client logo in the manifest', () => {
    expect(AVAILABLE_MEDIA_PATHS.has(ABOUT_CONTENT.portraitPath)).toBe(true);

    for (const client of CLIENT_SPOTLIGHTS) {
      if (client.logoPath) {
        expect(
          AVAILABLE_MEDIA_PATHS.has(client.logoPath),
          `Logo for "${client.slug}" missing from manifest: ${client.logoPath}`,
        ).toBe(true);
      }
      if (client.websiteUrl) {
        expect(
          isSafeHref(client.websiteUrl),
          `Website URL for "${client.slug}" must be safe: ${client.websiteUrl}`,
        ).toBe(true);
      }
      for (const reel of client.reels) {
        if (reel.posterPath) {
          expect(
            AVAILABLE_MEDIA_PATHS.has(reel.posterPath),
            `Poster for "${reel.id}" missing from manifest: ${reel.posterPath}`,
          ).toBe(true);
        }
      }
      for (const graphic of client.graphics) {
        expect(
          AVAILABLE_MEDIA_PATHS.has(graphic.mediaPath),
          `Graphic for "${graphic.id}" missing from manifest: ${graphic.mediaPath}`,
        ).toBe(true);
      }
    }
  });

  it('preserves exact Canva-sampled brand hex accents for every client', () => {
    const bySlug = new Map(CLIENT_SPOTLIGHTS.map((client) => [client.slug, client]));
    expect(bySlug.get('prima-cafe')?.accentColor.toUpperCase()).toBe('#F70D8A');
    expect(bySlug.get('goddard-school')?.accentColor.toUpperCase()).toBe('#0D0073');
    expect(bySlug.get('all-breed-care')?.accentColor.toUpperCase()).toBe('#D42341');
    expect(PROFILE.brandColors.allBreedCrimson.toUpperCase()).toBe('#D42341');
  });
});
