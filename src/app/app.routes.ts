import { Routes } from '@angular/router';

import { HomePageComponent } from './features/home/pages/home-page/home-page.component';
import { BibleReaderPageComponent } from './features/bible/pages/bible-reader-page/bible-reader-page.component';
import { ParablesPageComponent } from './features/parables/pages/parables-page/parables-page.component';
import { ProverbsPageComponent } from './features/proverbs/pages/proverbs-page/proverbs-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'bible', component: BibleReaderPageComponent },
  { path: 'parables', component: ParablesPageComponent },
  { path: 'proverbs', component: ProverbsPageComponent },
  { path: '**', redirectTo: '' }
];
