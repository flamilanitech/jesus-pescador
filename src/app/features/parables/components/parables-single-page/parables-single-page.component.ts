import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BreadcrumbComponent } from '../../../bible/components/breadcrumb/breadcrumb.component';
import { PARABLES, Parable } from '../../../../core/constants/parables';
import { BibleService } from '../../../../core/services/bible.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-parables-single-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BreadcrumbComponent,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatFormFieldModule
  ],
  templateUrl: './parables-single-page.component.html',
  styleUrl: './parables-single-page.component.scss',
})
export class ParablesSinglePageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private bibleService = inject(BibleService);

  bibleTranslations = this.bibleService.translations;
  selectedTranslationId = this.bibleService.selectedTranslationId;
  selectedTranslation = this.bibleService.selectedTranslation;

  private baseParable: Parable | null = null;
  parable = signal<Parable | null>(null);
  verses = signal<any[]>([]);
  loading = signal(true);
  error = signal(false);

  async ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      const foundParable = PARABLES[id];

      if (foundParable) {
        this.baseParable = foundParable;
        this.parable.set(foundParable);
        await this.loadParableVerses();
        return;
      }
    }

    this.error.set(true);
    this.loading.set(false);
  }

  async onTranslationChange(translationId: string) {
    this.bibleService.setTranslation(translationId);
    await this.loadParableVerses();
  }

  private async loadParableVerses() {
    if (!this.baseParable) {
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    try {
      const response = await firstValueFrom(
        this.bibleService.getVerse(this.baseParable.reference)
      );
      this.verses.set(response.verses ?? []);
      this.parable.set({
        ...this.baseParable,
        reference: response.reference || this.baseParable.reference
      });
    } catch (e) {
      console.error(e);
      this.error.set(true);
    } finally {
      this.loading.set(false);
    }
  }
}
