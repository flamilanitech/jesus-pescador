import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatRippleModule],
  template: `
    <div class="page-container">
      <mat-toolbar class="main-toolbar">
        <span class="toolbar-title">Jesus Pescador</span>
      </mat-toolbar>

      <main class="content">
        <div class="header">
          <h2>Bem-vindo!</h2>
          <p class="subtitle">Escolha o conteúdo que deseja explorar em Libras.</p>
        </div>

        <div class="cards-grid">
          
          <a routerLink="/bible" matRipple class="nav-card card-bible">
            <mat-icon class="card-icon">menu_book</mat-icon>
            <div class="card-content">
              <h3>Bíblia</h3>
              <p>Textos sagrados traduzidos para Libras</p>
            </div>
          </a>

          <a routerLink="/parables" matRipple class="nav-card card-parables">
            <mat-icon class="card-icon">nature_people</mat-icon>
            <div class="card-content">
              <h3>Parábolas</h3>
              <p>Os ensinamentos de Jesus em Libras</p>
            </div>
          </a>

          <a routerLink="/proverbs" matRipple class="nav-card card-proverbs">
            <mat-icon class="card-icon">lightbulb</mat-icon>
            <div class="card-content">
              <h3>Provérbios</h3>
              <p>Sabedoria e conselhos práticos</p>
            </div>
          </a>

        </div>
      </main>

      <footer class="main-footer">
        <p><strong>Jesus Pescador</strong> &copy; 2026. Todos os direitos reservados.</p>
        <p>Tradução da Bíblia: <em>João Ferreira de Almeida</em></p>
        <p class="footer-small">Desenvolvido com foco na comunidade surda, priorizando acessibilidade linguística e fidelidade ao texto bíblico.</p>
      </footer>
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
      justify-content: center;
      background: linear-gradient(135deg, var(--color-1) 0%, var(--color-2) 100%) !important;
      color: #fff !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    .toolbar-title {
      font-weight: 600;
      letter-spacing: 0.5px;
      font-family: 'Outfit', sans-serif;
    }
    .content {
      flex: 1;
      overflow-y: auto;
      padding: 32px 24px;
      max-width: 1000px;
      margin: 0 auto;
      width: 100%;
      box-sizing: border-box;
    }
    .header {
      margin-bottom: 40px;
      text-align: center;
    }
    .header h2 {
      color: var(--color-1);
      font-weight: 700;
      font-size: 2.5rem;
      margin: 0 0 8px 0;
    }
    .subtitle {
      color: var(--color-3);
      font-size: 1.2rem;
      margin: 0;
      font-weight: 400;
    }
    .cards-grid {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .nav-card {
      display: flex;
      align-items: center;
      padding: 24px;
      border-radius: 20px;
      background: white;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 8px 32px rgba(59, 64, 88, 0.08);
      transition: all 0.3s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;
    }
    .nav-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(59, 64, 88, 0.12);
    }
    .card-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-right: 24px;
    }
    .card-content h3 {
      margin: 0 0 4px 0;
      font-size: 1.5rem;
      font-weight: 700;
    }
    .card-content p {
      margin: 0;
      color: var(--color-4);
      font-size: 1rem;
    }
    
    /* Specific card colors */
    .card-bible .card-icon { color: var(--color-1); }
    .card-bible h3 { color: var(--color-1); }
    
    .card-parables .card-icon { color: var(--color-3); }
    .card-parables h3 { color: var(--color-3); }
    
    .card-proverbs .card-icon { color: var(--color-5); }
    .card-proverbs h3 { color: var(--color-5); }

    @media (min-width: 600px) {
      .cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      }
      .nav-card {
        flex-direction: column;
        text-align: center;
        padding: 40px 24px;
      }
      .card-icon {
        margin-right: 0;
        margin-bottom: 16px;
        font-size: 64px;
        width: 64px;
        height: 64px;
      }
    }

    /* Footer Styles */
    .main-footer {
      padding: 24px;
      text-align: center;
      background: white;
      color: var(--color-2);
      box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.03);
      z-index: 10;
    }
    .main-footer p {
      margin: 6px 0;
      font-size: 0.95rem;
    }
    .footer-small {
      margin-top: 12px !important;
      font-size: 0.85rem !important;
      color: var(--color-4);
    }
  `]
})
export class HomePageComponent {}
