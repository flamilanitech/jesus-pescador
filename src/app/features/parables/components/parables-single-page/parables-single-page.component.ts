import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BreadcrumbComponent } from '../../../bible/components/breadcrumb/breadcrumb.component';
import { PARABLES } from '../../../../core/constants/parables';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-parables-single-page',
  standalone: true,
  imports: [CommonModule, BreadcrumbComponent, MatProgressSpinnerModule],
  templateUrl: './parables-single-page.component.html',
  styleUrl: './parables-single-page.component.scss',
})
export class ParablesSinglePageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  parable = signal<any>(null);
  verses = signal<any[]>([]);
  loading = signal(true);
  error = signal(false);

  async ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      const foundParable = PARABLES[id];
      
      if (foundParable) {
        this.parable.set(foundParable);
        try {
          const response = await firstValueFrom(this.http.get<any>(foundParable.api));
          this.verses.set(response.verses);
          if (response.reference) {
            this.parable.set({ ...foundParable, reference: response.reference });
          }
        } catch (e) {
          console.error(e);
          this.error.set(true);
        }
      } else {
        this.error.set(true);
      }
    } else {
      this.error.set(true);
    }
    this.loading.set(false);
  }
}
