import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { Footer } from './shared/components/footer/footer';
import { MobileDock } from './shared/components/mobile-dock/mobile-dock';
import { Navbar } from './shared/components/navbar/navbar';
import { Toast } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, MobileDock, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Initialize theme immediately on boot so data-theme syncs before user interaction.
  protected readonly theme = inject(ThemeService);
}
