import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';

describe('App shell and routing', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
    document.documentElement.style.colorScheme = '';
  });

  it('renders the skip link, navbar wordmark, main landmark, footer, and primary navigation', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.skip-link')?.getAttribute('href')).toBe('#main-content');
    expect(element.querySelector('.brand-wordmark')?.textContent).toContain('Megan Gutierrez');
    expect(element.querySelector('main#main-content')).not.toBeNull();
    expect(element.querySelector('footer.site-footer')).not.toBeNull();

    const primaryNav = element.querySelector('nav[aria-label="Primary navigation"]');
    expect(primaryNav).not.toBeNull();
    expect(primaryNav?.querySelector('a[href="/contact"]')).not.toBeNull();
  });

  it('toggles light and dark theme via the navbar theme button', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.flushEffects();

    const toggle = fixture.nativeElement.querySelector(
      'button.theme-toggle',
    ) as HTMLButtonElement | null;
    expect(toggle).not.toBeNull();
    expect(toggle?.getAttribute('aria-pressed')).toBe('false');
    expect(document.documentElement.dataset['theme']).toBe('light');

    toggle?.click();
    fixture.detectChanges();
    TestBed.flushEffects();
    expect(toggle?.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('keeps the Work navigation link active across all /work/* routes', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/work/goddard-school');
    await fixture.whenStable();
    fixture.detectChanges();

    const workLink = element.querySelector('nav[aria-label="Primary navigation"] a[href="/work"]');
    expect(workLink?.classList.contains('is-active')).toBe(true);
    expect(workLink?.getAttribute('aria-current')).toBe('page');

    const homeLink = element.querySelector('nav[aria-label="Primary navigation"] a[href="/"]');
    expect(homeLink?.classList.contains('is-active')).toBe(false);
    expect(homeLink?.getAttribute('aria-current')).toBeNull();

    await router.navigateByUrl('/skills');
    await fixture.whenStable();
    fixture.detectChanges();

    const skillsLink = element.querySelector(
      'nav[aria-label="Primary navigation"] a[href="/skills"]',
    );
    expect(skillsLink?.classList.contains('is-active')).toBe(true);
    expect(skillsLink?.getAttribute('aria-current')).toBe('page');
    expect(workLink?.classList.contains('is-active')).toBe(false);
  });

  it('redirects /work and legacy /work/prima-coffee to /work/prima-cafe', async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    }).compileComponents();

    const router = TestBed.inject(Router);
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/');
    const workLink = harness.routeNativeElement?.querySelector(
      '.hero-actions a[href="/work/prima-cafe"]',
    );
    expect(workLink?.textContent?.trim()).toBe('Explore Client Work');
    expect(harness.routeNativeElement?.textContent).not.toContain('Client Spotlights');

    await harness.navigateByUrl('/work');
    expect(router.url).toBe('/work/prima-cafe');
    expect(harness.routeNativeElement?.textContent).toContain('Prima Cafe');

    await harness.navigateByUrl('/work/prima-coffee');
    expect(router.url).toBe('/work/prima-cafe');
    expect(harness.routeNativeElement?.textContent).toContain('Prima Cafe');

    await harness.navigateByUrl('/about');
    expect(harness.routeNativeElement?.textContent).toContain('Raleigh-Durham Triangle');

    await harness.navigateByUrl('/skills');
    expect(harness.routeNativeElement?.textContent).toContain('ADDITIONAL STRENGTHS');

    await harness.navigateByUrl('/contact');
    expect(harness.routeNativeElement?.textContent).toContain("LET'S CONNECT");
  });
});
