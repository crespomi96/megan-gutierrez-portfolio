import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Megan Gutierrez | Creative Marketing & Social Media Portfolio',
    loadComponent: () => import('./features/home/home-page').then((m) => m.HomePage),
  },
  {
    path: 'about',
    title: 'About | Megan Gutierrez',
    loadComponent: () => import('./features/about/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'work',
    redirectTo: '/work/prima-cafe',
    pathMatch: 'full',
  },
  {
    path: 'work/prima-coffee',
    redirectTo: '/work/prima-cafe',
    pathMatch: 'full',
  },
  {
    path: 'work/:slug',
    title: 'Client Work | Megan Gutierrez',
    loadComponent: () => import('./features/work/work-page').then((m) => m.WorkPage),
  },
  {
    path: 'skills',
    title: 'Skills | Megan Gutierrez',
    loadComponent: () => import('./features/skills/skills-page').then((m) => m.SkillsPage),
  },
  {
    path: 'contact',
    title: 'Contact | Megan Gutierrez',
    loadComponent: () => import('./features/contact/contact-page').then((m) => m.ContactPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
