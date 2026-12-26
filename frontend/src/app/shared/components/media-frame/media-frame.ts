import { Component, computed, input } from '@angular/core';
import { hasMediaAsset } from '../../../core/data/media-manifest.generated';

@Component({
  selector: 'app-media-frame',
  templateUrl: './media-frame.html',
  styleUrl: './media-frame.css',
})
export class MediaFrame {
  readonly path = input.required<string>();
  readonly alt = input.required<string>();
  readonly label = input('');
  readonly subtitle = input('');
  readonly aspectRatio = input('4 / 5');
  readonly variant = input<'arch' | 'card' | 'theater'>('card');
  readonly accentColor = input('#641F32');

  protected readonly hasAsset = computed(() => hasMediaAsset(this.path()));
  protected readonly fileName = computed(() => {
    const parts = this.path().split('/').filter(Boolean);
    return parts.at(-1) ?? this.path();
  });
}
