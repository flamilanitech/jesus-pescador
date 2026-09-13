import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BibleService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'https://bible-api.com';
  private readonly translation = "?translation=almeida"

  getVerse(reference: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${encodeURIComponent(reference)}${this.translation}`);
  }
}
