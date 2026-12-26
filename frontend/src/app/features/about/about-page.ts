import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ABOUT_CONTENT, PROFILE } from '../../core/data/portfolio.data';
import { MediaFrame } from '../../shared/components/media-frame/media-frame';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, MediaFrame],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
})
export class AboutPage {
  protected readonly about = ABOUT_CONTENT;
  protected readonly profile = PROFILE;
}
