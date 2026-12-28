import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { routes } from '../../app.routes';

describe('WorkPage Client Spotlights', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders Prima Cafe, The Goddard School metrics, and All Breed Care by slug', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/work/prima-cafe');
    let text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Prima Cafe');
    expect(text).toContain('BOTTLED LATTES');
    expect(text).toContain('Blueberry Scones');
    expect(text).toContain('Campaign Snapshot');
    expect(text).toContain('Social Graphics');
    expect(text).not.toContain('Story Deck Hint');
    expect(text).not.toContain('9:16 short-form video showcase');
    expect(text.toUpperCase()).not.toContain('REEL COVER');
    expect(harness.routeNativeElement?.querySelector('a.client-logo-link')).toBeNull();

    const primaPosters = Array.from(
      harness.routeNativeElement?.querySelectorAll('img.reel-poster-img') ?? [],
    ) as HTMLImageElement[];
    expect(primaPosters.length).toBe(3);
    expect(primaPosters[0].getAttribute('src')).toBe('/media/prima-cafe/poster-event-coffee.jpg');

    await harness.navigateByUrl('/work/goddard-school');
    text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('The Goddard School');
    expect(text).toContain('1.3 Million');
    expect(text).toContain('Views');
    expect(text).toContain('210.6K');
    expect(text).toContain('Likes');
    expect(text).toContain('Focus Areas');
    expect(text).not.toContain('Social Graphics');

    const goddardLogoLink = harness.routeNativeElement?.querySelector(
      'a.client-logo-link',
    ) as HTMLAnchorElement | null;
    expect(goddardLogoLink).not.toBeNull();
    expect(goddardLogoLink?.getAttribute('href')).toBe('https://www.goddardschool.com/');
    expect(goddardLogoLink?.getAttribute('rel')).toContain('noopener');
    expect(goddardLogoLink?.getAttribute('target')).toBe('_blank');
    expect(goddardLogoLink?.querySelector('img.client-logo-img')?.getAttribute('src')).toBe(
      '/media/goddard-school/logo-goddard-school.png',
    );

    const goddardPosters =
      harness.routeNativeElement?.querySelectorAll('img.reel-poster-img') ?? [];
    expect(goddardPosters.length).toBe(5);

    await harness.navigateByUrl('/work/all-breed-care');
    text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('All Breed Care');
    expect(text).toContain('DOG WALKING & PETSITTING');
    expect(text).toContain('less scrolling / more throwing');
    expect(text).toContain('Client Update');
    expect(text).not.toContain('Mockup Reel');

    const allBreedLogoLink = harness.routeNativeElement?.querySelector(
      'a.client-logo-link',
    ) as HTMLAnchorElement | null;
    expect(allBreedLogoLink).not.toBeNull();
    expect(allBreedLogoLink?.getAttribute('href')).toBe('https://www.allbreedcare.com/');
    expect(allBreedLogoLink?.querySelector('img.client-logo-img')?.getAttribute('src')).toBe(
      '/media/all-breed-care/logo-all-breed-care.png',
    );

    const allBreedPosters =
      harness.routeNativeElement?.querySelectorAll('img.reel-poster-img') ?? [];
    expect(allBreedPosters.length).toBe(4);
  });

  it('keeps client navigation above the work and ends each page with its media', async () => {
    const harness = await RouterTestingHarness.create();

    for (const slug of ['prima-cafe', 'goddard-school', 'all-breed-care']) {
      await harness.navigateByUrl('/work/' + slug);
      const page = harness.routeNativeElement!;
      expect(page.querySelectorAll('.theater-topbar [role="tab"]')).toHaveLength(3);
      expect(page.querySelectorAll('.theater-topbar .deck-btn')).toHaveLength(2);
      expect(page.querySelector('.case-study-pager')).toBeNull();
      const lastSection = slug === 'goddard-school' ? '.reels-section' : '.graphics-section';
      expect(page.querySelector(lastSection + ':last-child')).not.toBeNull();
    }
  });

  it('mounts reel video on click, enforces mutual exclusion, and stops playback on client switch', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/work/prima-cafe');
    const root = harness.routeNativeElement!;

    expect(root.querySelectorAll('video.reel-video').length).toBe(0);
    const playButtons = Array.from(
      root.querySelectorAll('button.reel-poster-btn'),
    ) as HTMLButtonElement[];
    expect(playButtons.length).toBe(3);

    playButtons[0].click();
    harness.detectChanges();
    expect(root.querySelectorAll('video.reel-video').length).toBe(1);
    expect(root.querySelector('video.reel-video')?.getAttribute('src')).toBe(
      '/media/prima-cafe/reel-event-coffee.mp4',
    );

    const updatedPlayButtons = Array.from(
      root.querySelectorAll('button.reel-poster-btn'),
    ) as HTMLButtonElement[];
    expect(updatedPlayButtons.length).toBe(2);
    updatedPlayButtons[0].click();
    harness.detectChanges();
    expect(root.querySelectorAll('video.reel-video').length).toBe(1);
    expect(root.querySelector('video.reel-video')?.getAttribute('src')).toBe(
      '/media/prima-cafe/reel-holiday-espresso.mp4',
    );

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/work/goddard-school');
    expect(root.querySelectorAll('video.reel-video').length).toBe(0);
  });

  it('sets data-client for Canva-faithful per-client theming', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/work/prima-cafe');
    expect(
      harness.routeNativeElement?.querySelector('.work-theater')?.getAttribute('data-client'),
    ).toBe('prima-cafe');

    await harness.navigateByUrl('/work/goddard-school');
    expect(
      harness.routeNativeElement?.querySelector('.work-theater')?.getAttribute('data-client'),
    ).toBe('goddard-school');

    await harness.navigateByUrl('/work/all-breed-care');
    expect(
      harness.routeNativeElement?.querySelector('.work-theater')?.getAttribute('data-client'),
    ).toBe('all-breed-care');
  });

  it('navigates between client spotlights with ArrowRight and ArrowLeft keys', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/work/prima-cafe');
    expect(router.url).toBe('/work/prima-cafe');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/work/goddard-school');
    expect(harness.routeNativeElement?.textContent).toContain('1.3 Million');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/work/prima-cafe');
    expect(harness.routeNativeElement?.textContent).toContain('Prima Cafe');
  });

  it('ignores arrow key navigation when focus is inside a text input', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/work/prima-cafe');

    const input = document.createElement('input');
    document.body.appendChild(input);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await harness.fixture.whenStable();
    document.body.removeChild(input);

    expect(router.url).toBe('/work/prima-cafe');
  });
});
