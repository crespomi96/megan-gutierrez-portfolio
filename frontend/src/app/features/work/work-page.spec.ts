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

  it('renders Prima Coffee, The Goddard School metrics, and All Breed Care by slug', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/work/prima-coffee');
    let text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('Prima Coffee');
    expect(text).toContain('BOTTLED LATTES');
    expect(text).toContain('Blueberry Scones');

    await harness.navigateByUrl('/work/goddard-school');
    text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('The Goddard School');
    expect(text).toContain('1.3 Million');
    expect(text).toContain('Views');
    expect(text).toContain('210.6K');
    expect(text).toContain('Likes');
    expect(text).not.toContain('Feed Graphics & Promos');

    await harness.navigateByUrl('/work/all-breed-care');
    text = harness.routeNativeElement?.textContent ?? '';
    expect(text).toContain('All Breed Care');
    expect(text).toContain('DOG WALKING & PETSITTING');
    expect(text).toContain('less scrolling / more throwing');
  });

  it('navigates between client spotlights with ArrowRight and ArrowLeft keys', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/work/prima-coffee');
    expect(router.url).toBe('/work/prima-coffee');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/work/goddard-school');
    expect(harness.routeNativeElement?.textContent).toContain('1.3 Million');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(router.url).toBe('/work/prima-coffee');
    expect(harness.routeNativeElement?.textContent).toContain('Prima Coffee');
  });

  it('ignores arrow key navigation when focus is inside a text input', async () => {
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);

    await harness.navigateByUrl('/work/prima-coffee');

    const input = document.createElement('input');
    document.body.appendChild(input);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await harness.fixture.whenStable();
    document.body.removeChild(input);

    expect(router.url).toBe('/work/prima-coffee');
  });
});
