import { Component, computed, inject, input } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { sanitizeHref } from '../../../core/utils/safe-url';

@Component({
  selector: 'app-email-cta',
  templateUrl: './email-cta.html',
  styleUrl: './email-cta.css',
})
export class EmailCta {
  readonly email = input.required<string>();
  readonly mailtoHref = input.required<string>();
  readonly primaryLabel = input('Send an Email');
  readonly copyLabel = input('Copy Email');

  private readonly toast = inject(ToastService);

  protected readonly safeMailtoHref = computed(() => {
    const candidate = sanitizeHref(this.mailtoHref());
    if (candidate) {
      return candidate;
    }
    return sanitizeHref(`mailto:${this.email()}`);
  });

  protected async copyEmail(): Promise<void> {
    const value = this.email().trim();
    if (!value) {
      return;
    }

    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (copied) {
      this.toast.show('Email address copied to clipboard.');
    } else {
      this.toast.show('Could not copy automatically. Please use the email link.');
    }
  }
}
