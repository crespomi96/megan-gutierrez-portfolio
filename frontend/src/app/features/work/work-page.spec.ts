import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { routes } from '../../app.routes';

describe('WorkPage Story / Reel Deck', () => {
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
    expect(text).not.toContain('Feed Graphics & Promos');

    const goddardPosters =
      harness.routeNativeElement?.querySelectorAll('img.reel-poster-img') ?? [];
    expect(goddardPosters.length).toBe(5);

    await harness.navigateByUrl('/work/all-breed-care');
    text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('All Breed Care');
    expect(text).toContain('DOG WALKING & PETSITTING');
    expect(text).toContain('less scrolling / more throwing');

    const allBreedPosters =
      harness.routeNativeElement?.querySelectorAll('img.reel-poster-img') ?? [];
    expect(allBreedPosters.length).toBe(4);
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
