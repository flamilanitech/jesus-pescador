import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BibleVerse } from '../../models/bible-verse';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-verse',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="verse-container" (click)="onClick()" [class.active-highlight]="isActive">
      <span class="verse-number">{{ verse.verse }}</span>
      <span class="verse-text">{{ verse.text }}</span>
      <mat-icon class="copy-icon" *ngIf="hasImage">image</mat-icon>
    </div>
  `,
  styles: [`
    .verse-container {
      padding: 12px 16px;
      cursor: pointer;
      border-radius: 12px;
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      margin-bottom: 8px;
      display: flex;
      align-items: flex-start;
    }
    .verse-container:hover {
      background-color: rgba(201, 177, 128, 0.15); /* var(--color-5) with opacity */
      transform: translateX(4px);
    }
    .verse-number {
      font-weight: 700;
      margin-right: 12px;
      color: var(--color-3);
      font-size: 0.85em;
      min-width: 24px;
      margin-top: 4px;
    }
    .verse-text {
      line-height: 1.7;
      font-size: 1.1rem;
      color: var(--color-2);
      flex: 1;
    }
    .active-highlight {
      background-color: rgba(255, 235, 59, 0.4); /* Amarelo translúcido */
      border-left: 4px solid #ffeb3b;
      transform: translateX(4px);
    }
  `]
})
export class VerseComponent {
  @Input({ required: true }) verse!: BibleVerse;
  @Input() hasImage: boolean = false;
  @Input() isActive: boolean = false;
  @Output() verseClick = new EventEmitter<BibleVerse>();

  onClick() {
    this.verseClick.emit(this.verse);
  }
}
