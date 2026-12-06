import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BreadcrumbComponent } from '../../../bible/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-proverbs-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatButtonModule, BreadcrumbComponent],
  template: `
    <div class="page-container">
      <app-breadcrumb [icon]="'arrow_back'" [title]="'Provérbios em Libras'"></app-breadcrumb>

      <main class="content">
        <div class="header">
          <h2>Provérbios</h2>
          <p class="subtitle">Em breve você encontrará aqui os livros de provérbios traduzidos para Libras.</p>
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
      color: var(--color-5);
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
export class ProverbsPageComponent {}
