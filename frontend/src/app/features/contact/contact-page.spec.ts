import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ABOUT_CONTENT, CLIENT_SPOTLIGHTS, CONTACT_CONTENT } from '../../core/data/portfolio.data';
import { ToastService } from '../../core/services/toast.service';
import { ContactPage } from './contact-page';

const US_PHONE_PATTERN = /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/;

describe('ContactPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders a valid mailto link and collaboration overview without social placeholders', async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    const mailtoAnchor = element.querySelector('a.email-cta-primary') as HTMLAnchorElement | null;
    expect(mailtoAnchor).not.toBeNull();
    expect(mailtoAnchor?.getAttribute('href')).toContain('mailto:hellomeganvannessa@gmail.com');

    expect(element.querySelector('#collab-heading')?.textContent?.trim()).toBe(
      'How We Can Work Together',
    );
    expect(element.querySelectorAll('.collab-item').length).toBe(3);

    expect(element.querySelectorAll('.social-item').length).toBe(0);
    expect(element.textContent).not.toContain('Social Channels');
    expect(element.textContent).not.toContain('Coming Soon');
  });

  it('copies the email address and triggers the toast notification', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([])],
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

    expect(writeText).toHaveBeenCalledWith('hellomeganvannessa@gmail.com');
    expect(showSpy).toHaveBeenCalledWith('Email address copied to clipboard.');
  });

  it('contains no US phone number patterns in data modules or rendered DOM', async () => {
    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();

    expect(US_PHONE_PATTERN.test(JSON.stringify(CONTACT_CONTENT))).toBe(false);
    expect(US_PHONE_PATTERN.test(JSON.stringify(ABOUT_CONTENT))).toBe(false);
    expect(US_PHONE_PATTERN.test(JSON.stringify(CLIENT_SPOTLIGHTS))).toBe(false);
    expect(US_PHONE_PATTERN.test(fixture.nativeElement.textContent ?? '')).toBe(false);
  });
});
