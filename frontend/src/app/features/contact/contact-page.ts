import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_CONTENT } from '../../core/data/portfolio.data';
import { sanitizeHref } from '../../core/utils/safe-url';
import { EmailCta } from '../../shared/components/email-cta/email-cta';

@Component({
  selector: 'app-contact-page',
  imports: [RouterLink, EmailCta],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.css',
})
export class ContactPage {
  protected readonly contact = CONTACT_CONTENT;
  protected readonly safeMailtoHref = sanitizeHref(CONTACT_CONTENT.mailtoHref);
}
