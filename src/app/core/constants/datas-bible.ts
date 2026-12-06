import { LibrasVideo } from '../../features/bible/models/libras-video';

export const DataBible: Record<string, LibrasVideo[]> = {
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
        image: 'imagem-gen1-1.jpeg'
      },
      {
        id: 'GEN-1-1-CULTURAL',
        translationType: 'cultural',
        title: 'Tradução cultural',
        description: 'Considera aspectos linguísticos e culturais da comunidade surda.',
        videoUrl: 'https://storage.example.com/GEN-1-1-cultural.mp4',
        image: 'imagem-gen1-1.jpeg'
      },
      {
        id: 'GEN-1-1-EXPLICACAO',
        translationType: 'explicacao',
        title: 'Explicação em Libras',
        description: 'Contextualiza conceitos do texto bíblico.',
        videoUrl: 'https://storage.example.com/GEN-1-1-explicacao.mp4',
        image: 'imagem-gen1-1.jpeg'
      },
    ],
    'Gênesis 1:2': [
              {
        id: 'GEN-1-2-FIEL',
        translationType: 'fiel',
        title: 'Tradução fiel',
        description: 'Preserva o sentido do texto bíblico.',
        videoUrl: 'https://storage.example.com/GEN-1-1-fiel.mp4',
        image: 'imagem-gen-1-2.jpg'
      },
            {
        id: 'GEN-1-2-CULTURAL',
        translationType: 'cultural',
        title: 'Tradução cultural',
        description: 'Considera aspectos linguísticos e culturais da comunidade surda.',
        videoUrl: 'https://storage.example.com/GEN-1-1-cultural.mp4',
        image: 'imagem-gen-1-2.jpg'
      },
      {
        id: 'GEN-1-2-EXPLICACAO',
        translationType: 'explicacao',
        title: 'Explicação em Libras',
        description: 'Contextualiza conceitos do texto bíblico.',
        videoUrl: 'https://storage.example.com/GEN-1-1-explicacao.mp4',
        image: 'imagem-gen-1-2.jpg'
      },
    ],
    'João 3:2': [
              {
        id: 'JOAO-3-2-FIEL',
        translationType: 'fiel',
        title: 'Tradução fiel',
        description: 'Preserva o sentido do texto bíblico.',
        videoUrl: 'https://storage.example.com/JOAO-3-2-fiel.mp4',
        image: 'imagem-joao-3-2.jpg'
      },
            {
        id: 'JOAO-3-2-CULTURAL',
        translationType: 'cultural',
        title: 'Tradução cultural',
        description: 'Considera aspectos linguísticos e culturais da comunidade surda.',
        videoUrl: 'https://storage.example.com/JOAO-3-2-cultural.mp4',
        image: 'imagem-joao-3-2.jpg'
      },
      {
        id: 'JOAO-3-2-EXPLICACAO',
        translationType: 'explicacao',
        title: 'Explicação em Libras',
        description: 'Contextualiza conceitos do texto bíblico.',
        videoUrl: 'https://storage.example.com/JOAO-3-2-explicacao.mp4',
        image: 'imagem-joao-3-2.jpg'
      },
    ]
}
