import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TranslationType, LibrasVideo } from '../../features/bible/models/libras-video';

@Injectable({
  providedIn: 'root'
})
export class LibrasVideoService {

  // Mock data for initial MVP
  private mockVideos: Record<string, LibrasVideo[]> = {
    'João 1:1': [
      {
        id: 'JHN-1-1-FIEL',
        translationType: 'fiel',
        title: 'Tradução fiel',
        description: 'Preserva o sentido do texto bíblico.',
        videoUrl: 'https://storage.example.com/JHN-1-1-fiel.mp4'
      },
      {
        id: 'JHN-1-1-CULTURAL',
        translationType: 'cultural',
        title: 'Tradução cultural',
        description: 'Considera aspectos linguísticos e culturais da comunidade surda.',
        videoUrl: 'https://storage.example.com/JHN-1-1-cultural.mp4'
      },
      {
        id: 'JHN-1-1-EXPLICACAO',
        translationType: 'explicacao',
        title: 'Explicação em Libras',
        description: 'Contextualiza conceitos do texto bíblico.',
        videoUrl: 'https://storage.example.com/JHN-1-1-explicacao.mp4'
      }
    ],
    'Gênesis 1:1': [
      {
        id: 'GEN-1-1-FIEL',
        translationType: 'fiel',
        title: 'Tradução fiel',
        description: 'Preserva o sentido do texto bíblico.',
        videoUrl: 'https://storage.example.com/GEN-1-1-fiel.mp4',
        image: 'imagem-gn-1-1.jpeg'
      },
      {
        id: 'GEN-1-1-CULTURAL',
        translationType: 'cultural',
        title: 'Tradução cultural',
        description: 'Considera aspectos linguísticos e culturais da comunidade surda.',
        videoUrl: 'https://storage.example.com/GEN-1-1-cultural.mp4',
        image: 'imagem-gn-1-1.jpeg'
      },
      {
        id: 'GEN-1-1-EXPLICACAO',
        translationType: 'explicacao',
        title: 'Explicação em Libras',
        description: 'Contextualiza conceitos do texto bíblico.',
        videoUrl: 'https://storage.example.com/GEN-1-1-explicacao.mp4',
        image: 'imagem-gn-1-1.jpeg'
      }
    ]
  };

  getVideosByVerse(reference: string): Observable<LibrasVideo[]> {
    const videos = this.mockVideos[reference] || [];
    return of(videos);
  }

  getVideoByType(reference: string, type: TranslationType): Observable<LibrasVideo | undefined> {
    const videos = this.mockVideos[reference] || [];
    return of(videos.find(v => v.translationType === type));
  }
}
