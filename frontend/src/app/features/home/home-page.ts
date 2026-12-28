import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO_CONTENT, PROFILE } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly profile = PROFILE;
  protected readonly hero = HERO_CONTENT;
}
