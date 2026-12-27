import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { hasMediaAsset } from '../../../core/data/media-manifest.generated';
import { ReelItem } from '../../../core/models/portfolio.models';
import { ReelPlaybackService } from '../../../core/services/reel-playback.service';
import { sanitizeHref } from '../../../core/utils/safe-url';

@Component({
  selector: 'app-reel-card',
  templateUrl: './reel-card.html',
  styleUrl: './reel-card.css',
})
export class ReelCard {
  private readonly playback = inject(ReelPlaybackService);
  private readonly destroyRef = inject(DestroyRef);

  readonly reel = input.required<ReelItem>();
  readonly clientName = input.required<string>();
  readonly accentColor = input('#641F32');

  private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('reelVideo');

  protected readonly hasVideo = computed(() => hasMediaAsset(this.reel().mediaPath));
  protected readonly hasPoster = computed(() => {
    const posterPath = this.reel().posterPath;
    return Boolean(posterPath && hasMediaAsset(posterPath));
  });
  protected readonly isPlaying = computed(() => this.playback.activeReelId() === this.reel().id);
  protected readonly safeSocialUrl = computed(() => sanitizeHref(this.reel().socialUrl ?? ''));

  constructor() {
    effect((onCleanup) => {
      const videoEl = this.videoRef()?.nativeElement;
      if (!videoEl || !this.isPlaying()) {
        return;
      }

      try {
        videoEl.play?.()?.catch(() => {
          // Ignore autoplay rejections in restricted browser contexts or jsdom.
        });
      } catch {
        // Ignore synchronous media errors in headless test environments.
      }

      onCleanup(() => {
        try {
          if (typeof videoEl.pause === 'function') {
            videoEl.pause();
          }
        } catch {
          // Ignore pause errors in headless test environments.
        }
      });
    });

    this.destroyRef.onDestroy(() => {
      this.playback.deactivate(this.reel().id);
    });
  }

  protected startPlayback(): void {
    if (this.hasVideo()) {
      this.playback.activate(this.reel().id);
    }
  }

  protected onEnded(): void {
    this.playback.deactivate(this.reel().id);
  }
}
