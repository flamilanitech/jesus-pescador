import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetModule } from '@angular/material/bottom-sheet';

export interface ParableBottomSheetData {
  title: string;
  reference: string;
  verses: any[];
  image?: string;
}

@Component({
  selector: 'app-parable-bottom-sheet',
  standalone: true,
  imports: [CommonModule, MatBottomSheetModule],
  template: `
    <div class="bottom-sheet-container">
      <div class="sheet-header">
        <h2>{{ data.title }}</h2>
        <p class="verse-reference">{{ data.reference }}</p>
      </div>
      <div class="parable-image" *ngIf="data.image">
        <img [src]="data.image" [alt]="data.title">
      </div>
      <div class="verse-text-container">
        <p class="verse-text" *ngFor="let v of data.verses">
          <span class="verse-number">{{ v.verse }}</span>
          {{ v.text }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    .bottom-sheet-container {
      padding: 32px 24px;
      width: 100%;
      max-width: 800px;
      margin: 0 auto;
      box-sizing: border-box;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
    }
    .sheet-header {
      margin-bottom: 24px;
      text-align: center;
      flex-shrink: 0;
    }
    h2 {
      color: var(--color-3, #2a6e78);
      font-weight: 700;
      margin: 0 0 8px 0;
      font-size: 1.8rem;
    }
    .verse-reference {
      font-weight: 600;
      color: var(--color-2, #d19f5a);
      margin: 0;
      font-size: 1.1rem;
    }
    .parable-image {
      margin-bottom: 24px;
      text-align: center;
      border-radius: 12px;
      overflow: hidden;
      flex-shrink: 0;
    }
    .parable-image img {
      width: 100%;
      max-height: 250px;
      object-fit: cover;
      display: block;
    }
    .verse-text-container {
      overflow-y: auto;
      padding-right: 8px;
    }
    .verse-text {
      font-size: 1.15rem;
      line-height: 1.8;
      color: #444;
      text-align: justify;
      margin: 0 0 16px 0;
    }
    .verse-number {
      font-weight: 700;
      color: var(--color-3, #2a6e78);
      font-size: 0.85em;
      margin-right: 4px;
    }
    
    /* Scrollbar estilizada para o texto */
    .verse-text-container::-webkit-scrollbar {
      width: 6px;
    }
    .verse-text-container::-webkit-scrollbar-track {
      background: #f1f1f1; 
      border-radius: 4px;
    }
    .verse-text-container::-webkit-scrollbar-thumb {
      background: #ccc; 
      border-radius: 4px;
    }
    .verse-text-container::-webkit-scrollbar-thumb:hover {
      background: #aaa; 
    }
  `]
})
export class ParableBottomSheetComponent {
  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public data: ParableBottomSheetData) {}
}
