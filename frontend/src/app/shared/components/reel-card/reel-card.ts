import { Component, computed, input } from '@angular/core';
import { hasMediaAsset } from '../../../core/data/media-manifest.generated';
import { ReelItem } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-reel-card',
  templateUrl: './reel-card.html',
  styleUrl: './reel-card.css',
})
export class ReelCard {
  readonly reel = input.required<ReelItem>();
  readonly clientName = input.required<string>();
  readonly accentColor = input('#641F32');

  protected readonly hasAsset = computed(() => hasMediaAsset(this.reel().mediaPath));
  protected readonly fileName = computed(() => {
    const parts = this.reel().mediaPath.split('/').filter(Boolean);
    return parts.at(-1) ?? this.reel().mediaPath;
  });
}
