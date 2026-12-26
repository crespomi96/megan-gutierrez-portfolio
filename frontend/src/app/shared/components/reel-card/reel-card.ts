import { Component, computed, input } from '@angular/core';
import { hasMediaAsset } from '../../../core/data/media-manifest.generated';
import { ReelItem } from '../../../core/models/portfolio.models';
import { sanitizeHref } from '../../../core/utils/safe-url';

@Component({
  selector: 'app-reel-card',
  templateUrl: './reel-card.html',
  styleUrl: './reel-card.css',
})
export class ReelCard {
  readonly reel = input.required<ReelItem>();
  readonly clientName = input.required<string>();
  readonly accentColor = input('#641F32');

  protected readonly hasVideo = computed(() => hasMediaAsset(this.reel().mediaPath));
  protected readonly hasPoster = computed(() => {
    const posterPath = this.reel().posterPath;
    return Boolean(posterPath && hasMediaAsset(posterPath));
  });
  protected readonly safeSocialUrl = computed(() => sanitizeHref(this.reel().socialUrl ?? ''));
  protected readonly fileName = computed(() => {
    const parts = this.reel().mediaPath.split('/').filter(Boolean);
    return parts.at(-1) ?? this.reel().mediaPath;
  });
}
