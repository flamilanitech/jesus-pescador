import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home-page/home-page.component').then(
        (m) => m.HomePageComponent
      )
  },
  {
    path: 'bible',
    loadComponent: () =>
      import('./features/bible/pages/bible-reader-page/bible-reader-page.component').then(
        (m) => m.BibleReaderPageComponent
      )
  },
  {
    path: 'parables',
    loadComponent: () =>
      import('./features/parables/pages/parables-page/parables-page.component').then(
        (m) => m.ParablesPageComponent
      )
  },
  {
    path: 'parables/:id',
    loadComponent: () =>
      import(
        './features/parables/components/parables-single-page/parables-single-page.component'
      ).then((m) => m.ParablesSinglePageComponent)
  },
  {
    path: 'proverbs',
    loadComponent: () =>
      import('./features/proverbs/pages/proverbs-page/proverbs-page.component').then(
        (m) => m.ProverbsPageComponent
      )
  },
  {
    path: 'posts',
    loadComponent: () =>
      import('./features/posts/pages/posts-page/posts-page.component').then(
        (m) => m.PostsPageComponent
      )
  },
  { path: '**', redirectTo: '' }
];
