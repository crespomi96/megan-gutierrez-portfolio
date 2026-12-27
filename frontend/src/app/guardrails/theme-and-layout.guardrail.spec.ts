import { readFileSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../app';
import { ThemeService } from '../core/services/theme.service';
import { HomePage } from '../features/home/home-page';
import { Footer } from '../shared/components/footer/footer';

describe('Theme and layout guardrails', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
    document.documentElement.style.colorScheme = '';
  });

  it('keeps Home Client Spotlights free of dark-only theater locks and tracks active data-client', async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter([])],
    }).compileComponents();

    const theme = TestBed.inject(ThemeService);
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    TestBed.flushEffects();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('[data-surface="theater"]')).toBeNull();
    expect(element.querySelector('.btn-theater')).toBeNull();
    expect(element.querySelector('.btn-theater-ghost')).toBeNull();

    const preview = element.querySelector('.theater-preview');
    expect(preview?.getAttribute('data-client')).toBe('prima-cafe');

    const tabs = Array.from(element.querySelectorAll('button[role="tab"]')) as HTMLButtonElement[];
    expect(tabs.length).toBe(3);

    tabs[1].click();
    fixture.detectChanges();
    expect(preview?.getAttribute('data-client')).toBe('goddard-school');

    tabs[2].click();
    fixture.detectChanges();
    expect(preview?.getAttribute('data-client')).toBe('all-breed-care');

    theme.setTheme('dark');
    TestBed.flushEffects();
    expect(document.documentElement.dataset['theme']).toBe('dark');

    theme.setTheme('light');
    TestBed.flushEffects();
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('renders one primary navigation with all five destinations and no mobile dock', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const primaryNav = element.querySelectorAll('header nav');
    expect(primaryNav).toHaveLength(1);
    expect(primaryNav[0].getAttribute('aria-label')).toBe('Primary navigation');
    expect(
      [...primaryNav[0].querySelectorAll('a')].map((link) => link.getAttribute('href')),
    ).toEqual(['/', '/about', '/work', '/skills', '/contact']);
    expect(element.querySelector('app-mobile-dock, .mobile-dock, .mobile-about-link')).toBeNull();
  });

  it('disables common ligatures in the global typography', () => {
    const styles = readFileSync('src/styles.css', 'utf8');
    expect(styles).toMatch(/font-variant-ligatures\s*:\s*none;/);
    expect(styles).toMatch(/font-feature-settings\s*:\s*'liga'\s+0\s*,\s*'clig'\s+0;/);
    expect(styles).not.toMatch(/text-rendering\s*:\s*optimizeLegibility/i);
  });

  it('renders 5 footer navigation items and the public inquiry email', async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const navItems = element.querySelectorAll('nav[aria-label="Footer navigation"] ul li');
    expect(navItems.length).toBe(5);

    const footerEmail = element.querySelector('a.footer-email') as HTMLAnchorElement | null;
    expect(footerEmail).not.toBeNull();
    expect(footerEmail?.textContent?.trim()).toBe('hellomeganvannessa@gmail.com');
    expect(footerEmail?.getAttribute('href')).toContain('mailto:hellomeganvannessa@gmail.com');
  });
});
