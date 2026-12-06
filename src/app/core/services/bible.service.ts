import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  BIBLE_TRANSLATIONS,
  BibleTranslation,
  DEFAULT_BIBLE_TRANSLATION_ID
} from '../constants/bible-translations';

const STORAGE_KEY = 'bible_translation_id';

@Injectable({
  providedIn: 'root'
})
export class BibleService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://bible-api.com';

  readonly translations: BibleTranslation[] = BIBLE_TRANSLATIONS;
  readonly selectedTranslationId = signal<string>(this.loadInitialTranslation());
  readonly selectedTranslation = computed<BibleTranslation>(() => {
    const currentId = this.selectedTranslationId();
    return (
      this.translations.find((t) => t.id === currentId) ??
      this.translations[0]
    );
  });

  setTranslation(translationId: string): void {
    const exists = this.translations.some((t) => t.id === translationId);
    if (!exists) {
      return;
    }

    this.selectedTranslationId.set(translationId);
    try {
      localStorage.setItem(STORAGE_KEY, translationId);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  getVerse(reference: string, translationId?: string): Observable<any> {
    const translation = translationId ?? this.selectedTranslationId();
    return this.http.get(
      `${this.apiUrl}/${encodeURIComponent(reference)}?translation=${encodeURIComponent(translation)}`
    );
  }

  private loadInitialTranslation(): string {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && BIBLE_TRANSLATIONS.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    return DEFAULT_BIBLE_TRANSLATION_ID;
  }
}
