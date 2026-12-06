import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TranslationType, LibrasVideo } from '../../features/bible/models/libras-video';
import { DataBible } from '../constants/datas-bible';

@Injectable({
  providedIn: 'root'
})
export class LibrasVideoService {

  // Mock data for initial MVP
  private mockVideos: Record<string, LibrasVideo[]> = DataBible;

  getVideosByVerse(reference: string): Observable<LibrasVideo[]> {
    const videos = this.mockVideos[reference] || [];
    return of(videos);
  }

  getVideoByType(reference: string, type: TranslationType): Observable<LibrasVideo | undefined> {
    const videos = this.mockVideos[reference] || [];
    return of(videos.find(v => v.translationType === type));
  }
}
