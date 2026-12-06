import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet, MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../../bible/components/breadcrumb/breadcrumb.component';
import { PARABLES } from '../../../../core/constants/parables';

@Component({
  selector: 'app-parables-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatButtonModule, BreadcrumbComponent],
  template: `
    <div class="page-container">
      <app-breadcrumb [icon]="'arrow_back'" [title]="'Parábolas em Libras'"></app-breadcrumb>

      <main class="content">
        <div class="header">
          <h2>Parábolas de Jesus</h2>
          <p class="subtitle">Explore as parábolas contadas por Jesus e aprofunde-se nos seus ensinamentos.</p>
        </div>

        <div class="parables-grid">
          <div class="parable-card" *ngFor="let parable of parables; let i = index" [routerLink]="['/parables', i]">
            <div class="card-image" *ngIf="parable.image">
              <img [src]="parable.image" [alt]="parable.title">
            </div>
            <div class="card-image-placeholder" *ngIf="!parable.image">
              <mat-icon>auto_stories</mat-icon>
            </div>
            <div class="card-content">
              <h3>{{ parable.title }}</h3>
              <p class="reference">{{ parable.reference }}</p>
            </div>
          </div>
        </div>
      </main>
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
    .content {
      flex: 1;
      overflow-y: auto;
      padding: 32px 24px;
      max-width: 1000px;
      margin: 0 auto;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .header {
      text-align: center;
      margin-bottom: 40px;
    }
    .header h2 {
      color: var(--color-3);
      font-weight: 700;
      font-size: 2.5rem;
      margin: 0 0 16px 0;
    }
    .subtitle {
      color: #666;
      font-size: 1.2rem;
      line-height: 1.6;
      max-width: 600px;
      margin: 0 auto;
    }
    .parables-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 24px;
      width: 100%;
      padding-bottom: 40px;
    }
    .parable-card {
      background: #ffffff;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;
      border: 1px solid rgba(0,0,0,0.05);
      cursor: pointer;
    }
    .parable-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
      border-color: var(--color-3);
    }
    .parable-card:hover .card-image img {
      transform: scale(1.05);
    }
    .card-image {
      width: 100%;
      height: 160px;
      overflow: hidden;
    }
    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .card-image-placeholder {
      width: 100%;
      height: 160px;
      background: #f0f4f8;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-3);
    }
    .card-image-placeholder mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      opacity: 0.5;
    }
    .card-content {
      padding: 20px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .card-content h3 {
      margin: 0 0 4px 0;
      font-size: 1.1rem;
      font-weight: 600;
      color: #333;
      line-height: 1.4;
    }
    .reference {
      margin: 0;
      font-size: 0.9rem;
      color: #777;
      font-weight: 500;
    }

    @media (max-width: 600px) {
      .header h2 {
        font-size: 2rem;
      }
      .parables-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ParablesPageComponent {
  parables = PARABLES;
}
