import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly message = signal('');
  readonly visible = signal(false);

  private timerId: ReturnType<typeof setTimeout> | null = null;

  show(text: string, durationMs = 3200): void {
    const cleaned = text.trim();
    if (!cleaned) {
      return;
    }

    if (this.timerId !== null) {
      clearTimeout(this.timerId);
    }

    this.message.set(cleaned);
    this.visible.set(true);

    this.timerId = setTimeout(() => {
      this.dismiss();
    }, durationMs);
  }

  dismiss(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.visible.set(false);
    this.message.set('');
  }
}
