export type TranslationType = 'fiel' | 'cultural' | 'explicacao';

export interface LibrasVideo {
  id: string;
  translationType: TranslationType;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  image?: string;
  signer?: string;
}

export interface BibleVerseContent {
  id: string;
  reference: string;
  videos: LibrasVideo[];
}
