import { Component } from '@angular/core';
import { CONTACT_CONTENT, SOCIAL_LINKS } from '../../core/data/portfolio.data';
import { isSafeHref, sanitizeHref } from '../../core/utils/safe-url';
import { EmailCta } from '../../shared/components/email-cta/email-cta';

@Component({
  selector: 'app-contact-page',
  imports: [EmailCta],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected readonly contact = CONTACT_CONTENT;
  protected readonly safeMailtoHref = sanitizeHref(CONTACT_CONTENT.mailtoHref);
  protected readonly socialItems = SOCIAL_LINKS.map((link) => {
    const safeUrl = sanitizeHref(link.url);
    return {
      ...link,
      safeUrl,
      isLive: safeUrl.length > 0 && isSafeHref(safeUrl),
    };
  });
}
