import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { hasMediaAsset } from '../../core/data/media-manifest.generated';
import { CLIENT_SPOTLIGHTS } from '../../core/data/portfolio.data';
import { ReelPlaybackService } from '../../core/services/reel-playback.service';
import { sanitizeHref } from '../../core/utils/safe-url';
import { MediaFrame } from '../../shared/components/media-frame/media-frame';
import { ReelCard } from '../../shared/components/reel-card/reel-card';

@Component({
  selector: 'app-work-page',
  imports: [RouterLink, ReelCard, MediaFrame],
  templateUrl: './work-page.html',
  styleUrl: './work-page.css',
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
})
export class WorkPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly playback = inject(ReelPlaybackService);

  protected readonly clients = CLIENT_SPOTLIGHTS;
  protected readonly activeIndex = signal(0);

  protected readonly activeClient = computed(
    () => this.clients[this.activeIndex()] ?? this.clients[0],
  );
  protected readonly safeWebsiteUrl = computed(() =>
    sanitizeHref(this.activeClient().websiteUrl ?? ''),
  );
  protected readonly hasClientLogo = computed(() => {
    const logoPath = this.activeClient().logoPath;
    return Boolean(logoPath && hasMediaAsset(logoPath));
  });
  protected readonly prevClient = computed(() => {
    const count = this.clients.length;
    return this.clients[(this.activeIndex() - 1 + count) % count];
  });
  protected readonly nextClient = computed(() => {
    const count = this.clients.length;
    return this.clients[(this.activeIndex() + 1) % count];
  });

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const slug = params.get('slug');
      const index = this.clients.findIndex((client) => client.slug === slug);
      this.playback.stopAll();
      if (index >= 0) {
        this.activeIndex.set(index);
      } else {
        this.activeIndex.set(0);
      }
    });
  }

  protected goToClient(index: number): void {
    const target = this.clients[index];
    if (!target) {
      return;
    }
    this.playback.stopAll();
    this.activeIndex.set(index);
    void this.router.navigate(['/work', target.slug]);
  }

  protected showPrev(): void {
    const count = this.clients.length;
    this.goToClient((this.activeIndex() - 1 + count) % count);
  }

  protected showNext(): void {
    const count = this.clients.length;
    this.goToClient((this.activeIndex() + 1) % count);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    const target = event.target as HTMLElement | null;
    if (target) {
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
        return;
      }
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.showNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.showPrev();
    }
  }
}
