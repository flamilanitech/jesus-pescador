import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { LibrasVideo } from '../../models/libras-video';
import { environment } from '@env/environment.development';

export interface BottomSheetData {
  reference: string;
  text: string;
  videos: LibrasVideo[];
}

@Component({
  selector: 'app-libras-video-bottom-sheet',
  standalone: true,
  imports: [CommonModule, MatBottomSheetModule, MatListModule, MatIconModule],
  template: `
    <div class="bottom-sheet-container">
      <div class="sheet-header">
        <h2>{{ data.reference }}</h2>
        <p class="verse-text">{{ data.text }}</p>
      </div>
      <div class="verse-image-container" *ngIf="data.videos.length > 0 && data.videos[0].image">
        <img [src]="imagePath + data.videos[0].image" alt="Imagem do Versículo" class="verse-image">
      </div>

      <h3>Escolha uma versão:</h3>

      <mat-nav-list>
        <a mat-list-item *ngFor="let video of data.videos" (click)="openVideo(video)">
          <mat-icon matListItemIcon *ngIf="!video.image && video.translationType === 'fiel'">menu_book</mat-icon>
          <mat-icon matListItemIcon *ngIf="!video.image && video.translationType === 'cultural'">sign_language</mat-icon>
          <mat-icon matListItemIcon *ngIf="!video.image && video.translationType === 'explicacao'">lightbulb</mat-icon>
          <mat-icon matListItemIcon *ngIf="video.image">image</mat-icon>

          <span matListItemTitle>{{ video.title }}</span>
          <span matListItemLine>{{ video.description }}</span>
        </a>
      </mat-nav-list>
    </div>
  `,
  styles: [`
    .bottom-sheet-container {
      padding: 24px;
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
      box-sizing: border-box;
    }
    .sheet-header {
      margin-bottom: 24px;
      text-align: center;
    }
    h2 {
      color: var(--color-1);
      font-weight: 700;
      margin: 0 0 12px 0;
      font-size: 1.8rem;
    }
    .verse-text {
      font-style: italic;
      color: var(--color-2);
      margin: 0;
      font-size: 1.1rem;
      line-height: 1.5;
    }
    h3 {
      color: var(--color-2);
      margin-top: 0;
      margin-bottom: 16px;
      font-weight: 600;
      font-size: 1.2rem;
    }
    .mat-mdc-list-item {
      border-radius: 12px !important;
      margin-bottom: 8px !important;
      transition: background-color 0.2s;
    }
    .mat-mdc-list-item:hover {
      background-color: rgba(42, 110, 120, 0.08) !important; /* var(--color-3) */
    }
    mat-icon {
      color: var(--color-5);
    }
    .verse-image-container {
      width: 100%;
      margin-bottom: 24px;
      text-align: center;
    }
    .verse-image {
      max-width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  `]
})
export class LibrasVideoBottomSheetComponent {
  imagePath = environment.imagePath;

  private bottomSheetRef = inject(MatBottomSheetRef<LibrasVideoBottomSheetComponent>);

  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public data: BottomSheetData) {}

  openVideo(video: LibrasVideo) {
    // Here we would typically open a video player modal or navigate to a video player route.
    // For MVP, we just close the sheet and maybe alert or log.
    console.log('Opening video:', video.videoUrl);
    alert(`Reproduzindo: ${video.title}\nURL: ${video.videoUrl}`);
    this.bottomSheetRef.dismiss(video);
  }
}
