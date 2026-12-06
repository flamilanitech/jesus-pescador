import { Component, inject, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BibleService } from '../../../../core/services/bible.service';
import { LibrasVideoService } from '../../../../core/services/libras-video.service';
import { BibleVerse } from '../../models/bible-verse';
import { VerseComponent } from '../../components/verse/verse.component';
import { LibrasVideoBottomSheetComponent } from '../../components/libras-video-bottom-sheet/libras-video-bottom-sheet.component';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import { BIBLE_BOOKS, BibleBook } from '../../../../core/constants/bible-books';
import { BreadcrumbComponent } from '../../components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-bible-reader-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    VerseComponent,
    MatBottomSheetModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatSelectModule,
    MatFormFieldModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    BreadcrumbComponent
  ],
  template: `
    <div class="page-container">
      <app-breadcrumb [icon]="'arrow_back'" [title]="'Jesus Pescador - Palavra de Deus em Libras'"></app-breadcrumb>

      <main class="content">
        <div class="selectors-container">
          <mat-form-field appearance="outline" class="selector">
            <mat-label>Livro</mat-label>
            <mat-select [ngModel]="selectedBook()" (ngModelChange)="onBookChange($event)">
              <mat-option *ngFor="let book of bibleBooks" [value]="book">
                {{ book.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline" class="selector">
            <mat-label>Capítulo</mat-label>
            <mat-select [ngModel]="selectedChapter()" (ngModelChange)="onChapterChange($event)">
              <mat-option *ngFor="let chapter of chaptersArray()" [value]="chapter">
                Capítulo {{ chapter }}
              </mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline" class="selector selector-translation">
            <mat-label>Tradução</mat-label>
            <mat-select [ngModel]="selectedTranslationId()" (ngModelChange)="onTranslationChange($event)">
              <mat-option *ngFor="let translation of bibleTranslations" [value]="translation.id">
                {{ translation.name }}
              </mat-option>
            </mat-select>
          </mat-form-field>
        </div>

        <div class="header">
          <div class="header-title">
            <h2>{{ selectedBook().name }} {{ selectedChapter() }}</h2>
          </div>
          <p class="subtitle">
            {{ selectedTranslation().name }} • Toque em um versículo para ver as opções em Libras
          </p>
        </div>

        <div class="loading-container" *ngIf="loading()">
          <mat-spinner diameter="40"></mat-spinner>
        </div>

        <div class="verses-container" *ngIf="!loading() && verses().length > 0">
          <app-verse
            *ngFor="let verse of verses()"
            [verse]="verse"
            [hasImage]="verse.hasImage || false"
            [isActive]="activeVerseId() === verse.id"
            (verseClick)="openLibrasVideo($event)">
          </app-verse>
        </div>

        <div class="error-container" *ngIf="error()">
          <p>{{ error() }}</p>
        </div>
      </main>

      <div class="floating-audio-controls">
        <button mat-fab *ngIf="audioState() === 'idle'" color="primary" (click)="playAudio()" aria-label="Ouvir capítulo" class="audio-fab">
          <mat-icon>volume_up</mat-icon>
        </button>
        
        <div class="playing-controls" *ngIf="audioState() !== 'idle'">
          <button mat-mini-fab color="primary" (click)="togglePauseAudio()" aria-label="Pausar/Continuar áudio">
            <mat-icon>{{ audioState() === 'paused' ? 'play_arrow' : 'pause' }}</mat-icon>
          </button>
          <button mat-mini-fab color="warn" (click)="stopAudio()" aria-label="Parar áudio">
            <mat-icon>stop</mat-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      display: flex;
      flex-direction: column;
      height: 100vh;
      overflow: hidden;
      background: linear-gradient(180deg, var(--bg-color) 0%, #eef2f3 100%);
    }
    .main-toolbar {
      display: flex;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .content {
      flex: 1;
      overflow-y: auto;
      padding: 24px 16px;
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
      box-sizing: border-box;
    }
    .selectors-container {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
      justify-content: center;
      flex-wrap: wrap;
      background: white;
      padding: 16px 24px;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(59, 64, 88, 0.05);
    }
    .selector {
      flex: 1;
      min-width: 150px;
      max-width: 300px;
    }
    .selector-translation {
      min-width: 220px;
    }
    .header {
      margin-bottom: 32px;
      text-align: center;
    }
    .header-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 8px;
    }
    .header-title h2 {
      color: var(--color-1);
      font-weight: 700;
      font-size: 2.2rem;
      margin: 0;
    }
    .subtitle {
      color: var(--color-3);
      font-size: 1.1rem;
      margin: 0;
      font-weight: 400;
    }
    .verses-container {
      background: white;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 8px 32px rgba(59, 64, 88, 0.08);
      margin-bottom: 32px;
    }
    .loading-container {
      display: flex;
      justify-content: center;
      padding: 60px;
    }
    .error-container {
      color: var(--color-1);
      background: #fde8eb;
      border-radius: 12px;
      text-align: center;
      padding: 20px;
      font-weight: 500;
    }
    .floating-audio-controls {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .playing-controls {
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: white;
      padding: 12px 8px;
      border-radius: 30px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.15);
    }
    .audio-fab {
      box-shadow: 0 4px 15px rgba(0,0,0,0.2) !important;
    }
  `]
})
export class BibleReaderPageComponent implements OnInit, OnDestroy {
  private bibleService = inject(BibleService);
  private librasVideoService = inject(LibrasVideoService);
  private bottomSheet = inject(MatBottomSheet);

  bibleBooks = BIBLE_BOOKS;
  bibleTranslations = this.bibleService.translations;
  selectedTranslationId = this.bibleService.selectedTranslationId;
  selectedTranslation = this.bibleService.selectedTranslation;

  selectedBook = signal<BibleBook>(BIBLE_BOOKS.find(b => b.name === 'João')!);
  selectedChapter = signal<number>(1);

  chaptersArray = computed(() => {
    const book = this.selectedBook();
    return Array.from({ length: book.chapters }, (_, i) => i + 1);
  });

  verses = signal<BibleVerse[]>([]);
  loading = signal(false);
  error = signal('');
  audioState = signal<'idle' | 'playing' | 'paused'>('idle');
  activeVerseId = signal<string | null>(null);

  ngOnInit() {
    this.fetchVerses();
  }

  ngOnDestroy() {
    window.speechSynthesis.cancel();
  }

  playAudio() {
    this.stopAudio(); // Garante que nenhum áudio anterior esteja tocando
    
    const bookName = this.selectedBook().name;
    const chapterNumber = this.selectedChapter();
    
    const titleUtterance = new SpeechSynthesisUtterance(`${bookName}, capítulo ${chapterNumber}.`);
    titleUtterance.lang = 'pt-BR';
    titleUtterance.onstart = () => {
      this.activeVerseId.set(null);
    };
    
    window.speechSynthesis.speak(titleUtterance);
    
    const verses = this.verses();
    verses.forEach((v, index) => {
      const utterance = new SpeechSynthesisUtterance(`Versículo ${v.verse}. ${v.text}`);
      utterance.lang = 'pt-BR';
      
      utterance.onstart = () => {
        this.activeVerseId.set(v.id);
        
        // Auto-scroll para o versículo ativo
        const activeElement = document.querySelector('.active-highlight');
        if (activeElement) {
          activeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
      
      if (index === verses.length - 1) {
        utterance.onend = () => {
          this.audioState.set('idle');
          this.activeVerseId.set(null);
        };
      }
      
      utterance.onerror = () => {
        this.audioState.set('idle');
        this.activeVerseId.set(null);
      };
      
      window.speechSynthesis.speak(utterance);
    });
    
    this.audioState.set('playing');
  }

  stopAudio() {
    window.speechSynthesis.cancel();
    this.audioState.set('idle');
    this.activeVerseId.set(null);
  }

  togglePauseAudio() {
    if (this.audioState() === 'playing') {
      window.speechSynthesis.pause();
      this.audioState.set('paused');
    } else if (this.audioState() === 'paused') {
      window.speechSynthesis.resume();
      this.audioState.set('playing');
    }
  }

  onBookChange(book: BibleBook) {
    this.selectedBook.set(book);
    this.selectedChapter.set(1); // Reset to chapter 1 when book changes
    this.fetchVerses();
  }

  onChapterChange(chapter: number) {
    this.selectedChapter.set(chapter);
    this.fetchVerses();
  }

  onTranslationChange(translationId: string) {
    this.bibleService.setTranslation(translationId);
    this.fetchVerses();
  }

  fetchVerses() {
    const selectedBookObj = this.selectedBook();
    const book = selectedBookObj.name;
    const chapter = this.selectedChapter();
    const reference = `${book} ${chapter}`;
    const translation = this.selectedTranslation();

    // Parar áudio caso troque de capítulo/livro/tradução
    if (this.audioState() !== 'idle') {
      this.stopAudio();
    }

    const isOldTestament = BIBLE_BOOKS.indexOf(selectedBookObj) < 39;
    if (translation.scope === 'nt' && isOldTestament) {
      this.verses.set([]);
      this.loading.set(false);
      this.error.set(
        `A tradução "${translation.name}" contém apenas o Novo Testamento. Escolha um livro a partir de Mateus ou selecione outra tradução.`
      );
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.bibleService.getVerse(reference).pipe(
      map((response: any) => {
        // Map the response from bible-api.com to our model
        if (response && response.verses) {
          return response.verses.map((v: any) => ({
            id: `${book}-${v.chapter}-${v.verse}`,
            book: book,
            chapter: v.chapter,
            verse: v.verse,
            text: v.text.trim()
          }));
        }
        return [];
      })
    ).subscribe({
      next: async (verses) => {
        for (const v of verses) {
          const vRef = `${v.book} ${v.chapter}:${v.verse}`;
          const videos = await firstValueFrom(this.librasVideoService.getVideosByVerse(vRef));
          v.hasImage = videos.some((video: any) => !!video.image);
        }
        this.verses.set(verses);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error fetching chapter:', err);
        this.error.set('Não foi possível carregar o capítulo. Verifique sua conexão e tente novamente.');
        this.loading.set(false);
      }
    });
  }

  async openLibrasVideo(verse: BibleVerse) {
    const reference = `${verse.book} ${verse.chapter}:${verse.verse}`;

    const videos = await firstValueFrom(this.librasVideoService.getVideosByVerse(reference));

    this.bottomSheet.open(LibrasVideoBottomSheetComponent, {
      data: {
        reference: reference,
        text: verse.text,
        videos: videos
      }
    });
  }
}
