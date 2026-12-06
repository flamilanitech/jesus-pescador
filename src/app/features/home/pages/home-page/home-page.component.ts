import { Component, AfterViewInit, ElementRef, ViewChild, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatRippleModule } from '@angular/material/core';
import { environment } from '@env/environment.development';
import { BibleService } from '../../../../core/services/bible.service';

import gsap from 'gsap';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatIconModule, MatRippleModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements AfterViewInit, OnDestroy {
  private bibleService = inject(BibleService);
  selectedTranslation = this.bibleService.selectedTranslation;
  imageParts = environment.imageParts;
  
  @ViewChild('partPescador', { static: false }) partPescador!: ElementRef<HTMLImageElement>;
  @ViewChild('partJesus', { static: false }) partJesus!: ElementRef<HTMLImageElement>;
  @ViewChild('partS', { static: false }) partS!: ElementRef<HTMLImageElement>;
  
  // Referências para remover listeners
  private listeners: { el: HTMLElement, type: string, fn: EventListener }[] = [];

  ngAfterViewInit(): void {
    // Animação de entrada inicial
    gsap.from([this.partJesus.nativeElement, this.partS.nativeElement, this.partPescador.nativeElement], {
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'back.out(1.5)'
    });

    this.setupHoverAnimations();
  }
  
  ngOnDestroy(): void {
    // Limpar eventos
    this.listeners.forEach(l => l.el.removeEventListener(l.type, l.fn));
  }

  private setupHoverAnimations() {
    const pescador = this.partPescador.nativeElement;
    const jesus = this.partJesus.nativeElement;
    const s = this.partS.nativeElement;

    // --- Pescador (Letras Azuis) ---
    // Movimento flutuante e disperso ao passar o mouse
    this.addHover(pescador, 
      () => gsap.to(pescador, { x: 15, y: -10, rotation: 2, scale: 1.05, duration: 0.4, ease: 'power2.out' }),
      () => gsap.to(pescador, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.6, ease: 'power2.out' })
    );

    // --- Letra S (Vermelha) ---
    // Aumentar Zoom (escala)
    this.addHover(s, 
      () => gsap.to(s, { scale: 1.3, zIndex: 10, duration: 0.3, ease: 'back.out(2)' }),
      () => gsap.to(s, { scale: 1, zIndex: 1, duration: 0.5, ease: 'power2.out' })
    );

    // --- Jesus (Laranja) ---
    // Movimento sutil
    this.addHover(jesus, 
      () => gsap.to(jesus, { y: -8, scale: 1.02, duration: 0.3, ease: 'power2.out' }),
      () => gsap.to(jesus, { y: 0, scale: 1, duration: 0.5, ease: 'power2.out' })
    );
  }

  private addHover(el: HTMLElement, onEnter: () => void, onLeave: () => void) {
    const enterFn = () => onEnter();
    const leaveFn = () => onLeave();
    
    el.addEventListener('mouseenter', enterFn);
    el.addEventListener('mouseleave', leaveFn);
    
    this.listeners.push({ el, type: 'mouseenter', fn: enterFn });
    this.listeners.push({ el, type: 'mouseleave', fn: leaveFn });
  }
}
