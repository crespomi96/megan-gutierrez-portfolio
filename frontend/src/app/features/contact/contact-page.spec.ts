import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ABOUT_CONTENT, CLIENT_SPOTLIGHTS, CONTACT_CONTENT } from '../../core/data/portfolio.data';
import { ToastService } from '../../core/services/toast.service';
import { ContactPage } from './contact-page';

const US_PHONE_PATTERN = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;

describe('ContactPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a valid mailto link and Coming Soon social pills', async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const mailtoAnchor = element.querySelector('a.email-cta-primary') as HTMLAnchorElement | null;
    expect(mailtoAnchor).not.toBeNull();
    expect(mailtoAnchor?.getAttribute('href')).toContain('mailto:mvannessag2025@gmail.com');

    const comingSoonPills = element.querySelectorAll('.status-pill');
    expect(comingSoonPills.length).toBe(3);
    for (const pill of Array.from(comingSoonPills)) {
      expect(pill.textContent?.trim()).toBe('Coming Soon');
    }
    expect(element.querySelectorAll('.social-item.is-live').length).toBe(0);
  });

  it('copies the email address and triggers the toast notification', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    await TestBed.configureTestingModule({
      imports: [ContactPage],
    }).compileComponents();

    const toast = TestBed.inject(ToastService);
    const showSpy = vi.spyOn(toast, 'show');

    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();

    const copyBtn = fixture.nativeElement.querySelector(
      'button.email-cta-copy',
    ) as HTMLButtonElement;
    copyBtn.click();
    await fixture.whenStable();

    expect(writeText).toHaveBeenCalledWith('mvannessag2025@gmail.com');
    expect(showSpy).toHaveBeenCalledWith('Email address copied to clipboard.');
  });

  it('contains no US phone number patterns in data modules or rendered DOM', async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();

    expect(US_PHONE_PATTERN.test(JSON.stringify(CONTACT_CONTENT))).toBe(false);
    expect(US_PHONE_PATTERN.test(JSON.stringify(ABOUT_CONTENT))).toBe(false);
    expect(US_PHONE_PATTERN.test(JSON.stringify(CLIENT_SPOTLIGHTS))).toBe(false);
    expect(US_PHONE_PATTERN.test(fixture.nativeElement.textContent ?? '')).toBe(false);
  });
});
