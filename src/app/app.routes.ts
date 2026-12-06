import { Routes } from '@angular/router';

import { HomePageComponent } from './features/home/pages/home-page/home-page.component';
import { BibleReaderPageComponent } from './features/bible/pages/bible-reader-page/bible-reader-page.component';
import { ParablesPageComponent } from './features/parables/pages/parables-page/parables-page.component';
import { ParablesSinglePageComponent } from './features/parables/components/parables-single-page/parables-single-page.component';
import { ProverbsPageComponent } from './features/proverbs/pages/proverbs-page/proverbs-page.component';
import { PostsPageComponent } from './features/posts/pages/posts-page/posts-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'bible', component: BibleReaderPageComponent },
  { path: 'parables', component: ParablesPageComponent },
  { path: 'parables/:id', component: ParablesSinglePageComponent },
  { path: 'proverbs', component: ProverbsPageComponent },
  { path: 'posts', component: PostsPageComponent },
  { path: '**', redirectTo: '' }
];
