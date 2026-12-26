import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
export class App {}
