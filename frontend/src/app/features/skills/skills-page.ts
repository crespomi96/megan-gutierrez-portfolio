import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADDITIONAL_STRENGTHS, SKILL_CATEGORIES } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-skills-page',
  imports: [RouterLink],
  templateUrl: './skills-page.html',
  styleUrl: './skills-page.css',
})
export class SkillsPage {
  protected readonly categories = SKILL_CATEGORIES;
  protected readonly strengths = ADDITIONAL_STRENGTHS;
}
