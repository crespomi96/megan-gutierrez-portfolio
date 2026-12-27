import { Injectable, signal } from '@angular/core';

/**
 * Coordinates click-to-play video playback across reel cards so at most one
 * reel plays at a time and navigating away or switching clients stops playback.
 */
@Injectable({
  providedIn: 'root',
})
export class ReelPlaybackService {
  readonly activeReelId = signal<string | null>(null);

  activate(reelId: string): void {
    this.activeReelId.set(reelId);
  }

  deactivate(reelId: string): void {
    if (this.activeReelId() === reelId) {
      this.activeReelId.set(null);
    }
  }

  stopAll(): void {
    this.activeReelId.set(null);
  }
}
