import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLIENT_SPOTLIGHTS, HERO_CONTENT, PROFILE } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly profile = PROFILE;
  protected readonly hero = HERO_CONTENT;
  protected readonly clients = CLIENT_SPOTLIGHTS;

  protected readonly activeIndex = signal(0);
  protected readonly activeClient = computed(
    () => this.clients[this.activeIndex()] ?? this.clients[0],
  );

  protected selectClient(index: number): void {
    if (index >= 0 && index < this.clients.length) {
      this.activeIndex.set(index);
    }
  }

  protected showPrev(): void {
    const count = this.clients.length;
    this.activeIndex.update((current) => (current - 1 + count) % count);
  }

  protected showNext(): void {
    const count = this.clients.length;
    this.activeIndex.update((current) => (current + 1) % count);
  }
}
