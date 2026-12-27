import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { routes } from '../app.routes';
import {
  ABOUT_CONTENT,
  ADDITIONAL_STRENGTHS,
  CLIENT_SPOTLIGHTS,
  CONTACT_CONTENT,
  HERO_CONTENT,
  PROFILE,
  SKILL_CATEGORIES,
} from '../core/data/portfolio.data';

const PUBLIC_EMAIL = 'hellomeganvannessa@gmail.com';
const RETIRED_EMAIL = ['mvannessag2025', 'gmail.com'].join('@');
const US_PHONE_PATTERN = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;

const BANNED_COPY_PATTERNS: readonly RegExp[] = [
  /\b9:16\b/i,
  /\b4:5\b/i,
  /\b16:9\b/i,
  /\bstory deck\b/i,
  /\breel theater\b/i,
  /\bdeck hint\b/i,
  /\breel cover\b/i,
  /\bdrop in:/i,
  /\bstatic graphic/i,
  /\bmockup reel\b/i,
  /\bshort-form video showcase\b/i,
  /\bcoming soon\b/i,
  /\bcase study\b/i,
  /—/,
];

function collectStrings(value: unknown, skipKeys: ReadonlySet<string> = new Set()): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStrings(item, skipKeys));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, entry]) =>
      skipKeys.has(key) ? [] : collectStrings(entry, skipKeys),
    );
  }
  return [];
}

function assertCleanText(label: string, text: string): void {
  expect(text.toLowerCase(), `${label} must not contain retired email`).not.toContain(
    RETIRED_EMAIL,
  );
  expect(US_PHONE_PATTERN.test(text), `${label} must not contain a US phone number`).toBe(false);
  for (const pattern of BANNED_COPY_PATTERNS) {
    expect(pattern.test(text), `${label} matched banned pattern ${pattern}: ${text}`).toBe(false);
  }
}

describe('Copy and privacy guardrails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('uses only the public freelance inquiry email in profile and contact data', () => {
    expect(PROFILE.email).toBe(PUBLIC_EMAIL);
    expect(CONTACT_CONTENT.email).toBe(PUBLIC_EMAIL);
    expect(CONTACT_CONTENT.mailtoHref.startsWith(`mailto:${PUBLIC_EMAIL}`)).toBe(true);
  });

  it('contains zero banned pitch-deck terms, em-dashes, phone numbers, or retired emails in data and routes', () => {
    const dataText = collectStrings(
      {
        PROFILE,
        HERO_CONTENT,
        ABOUT_CONTENT,
        CLIENT_SPOTLIGHTS,
        SKILL_CATEGORIES,
        ADDITIONAL_STRENGTHS,
        CONTACT_CONTENT,
      },
      new Set(['aspectRatio']),
    ).join('\n');
    assertCleanText('portfolio.data.ts', dataText);

    const routeText = collectStrings(
      routes.map((route) => ({
        path: route.path,
        title: route.title,
        redirectTo: route.redirectTo,
      })),
    ).join('\n');
    assertCleanText('app.routes.ts', routeText);
  });

  it('renders clean visitor-facing copy across every route and client spotlight', async () => {
    const harness = await RouterTestingHarness.create();
    const urls = [
      '/',
      '/about',
      '/work/prima-cafe',
      '/work/goddard-school',
      '/work/all-breed-care',
      '/skills',
      '/contact',
    ];

    for (const url of urls) {
      await harness.navigateByUrl(url);
      const renderedText = harness.routeNativeElement?.textContent ?? '';
      assertCleanText(`route ${url}`, renderedText);
    }
  });
});
