import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_CONTENT, PROFILE } from '../../../core/data/portfolio.data';
import { sanitizeHref } from '../../../core/utils/safe-url';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT_CONTENT;
  protected readonly safeMailtoHref = sanitizeHref(CONTACT_CONTENT.mailtoHref);
  protected readonly currentYear = new Date().getFullYear();
}
