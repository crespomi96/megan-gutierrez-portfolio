import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { CONTACT_CONTENT } from '../../../core/data/portfolio.data';
import { sanitizeHref } from '../../../core/utils/safe-url';

function extractPathname(url: string): string {
  return url.split(/[?#]/)[0] || '/';
}

@Component({
  selector: 'app-mobile-dock',
  imports: [RouterLink],
  templateUrl: './mobile-dock.html',
  styleUrl: './mobile-dock.css',
})
export class MobileDock {
  private readonly router = inject(Router);

  protected readonly safeMailtoHref = sanitizeHref(CONTACT_CONTENT.mailtoHref);

  // Track finalized navigation URL so Work stays active across all /work/* slugs.
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  private readonly pathname = computed(() => extractPathname(this.currentUrl()));

  protected readonly isHomeActive = computed(() => this.pathname() === '/');
  protected readonly isWorkActive = computed(() => {
    const path = this.pathname();
    return path === '/work' || path.startsWith('/work/');
  });
  protected readonly isSkillsActive = computed(() => {
    const path = this.pathname();
    return path === '/skills' || path.startsWith('/skills/');
  });
}
