import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-parables-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatButtonModule],
  template: `
    <div class="page-container">
      <mat-toolbar class="main-toolbar">
        <button mat-icon-button routerLink="/" aria-label="Voltar">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <span class="toolbar-title">Parábolas em Libras</span>
        <span class="spacer"></span>
      </mat-toolbar>

      <main class="content">
        <div class="header">
          <h2>Parábolas</h2>
          <p class="subtitle">Em breve você encontrará aqui as parábolas contadas por Jesus, traduzidas para Libras.</p>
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
    .main-toolbar {
      display: flex;
      background: linear-gradient(135deg, var(--color-1) 0%, var(--color-2) 100%) !important;
      color: #fff !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toolbar-title {
      font-weight: 600;
      letter-spacing: 0.5px;
      font-family: 'Outfit', sans-serif;
      margin-left: 8px;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .content {
      flex: 1;
      overflow-y: auto;
      padding: 32px 24px;
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
    }
    .header h2 {
      color: var(--color-3);
      font-weight: 700;
      font-size: 2.5rem;
      margin: 0 0 16px 0;
    }
    .subtitle {
      color: var(--color-2);
      font-size: 1.2rem;
      line-height: 1.6;
    }
  `]
})
export class ParablesPageComponent {}
