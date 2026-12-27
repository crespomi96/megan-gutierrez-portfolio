import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADDITIONAL_STRENGTHS, SKILL_CATEGORIES } from '../../core/data/portfolio.data';

import { CertificationsDataService } from '../../core/services/certifications-data.service';

@Component({
  selector: 'app-skills-page',
  imports: [RouterLink],
  templateUrl: './skills-page.html',
  styleUrl: './skills-page.css',
})
export class SkillsPage {
  protected readonly certifications = inject(CertificationsDataService).certifications;
  protected readonly categories = SKILL_CATEGORIES;
  protected readonly strengths = ADDITIONAL_STRENGTHS;
}
