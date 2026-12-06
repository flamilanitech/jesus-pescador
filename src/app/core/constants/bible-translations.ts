export interface BibleTranslation {
  id: string;
  name: string;
  shortName: string;
  scope: 'complete' | 'nt';
}

export const BIBLE_TRANSLATIONS: BibleTranslation[] = [
  {
    id: 'onbv',
    name: 'Open Nova Bíblia Viva (2007)',
    shortName: 'ONBV',
    scope: 'complete'
  },
  {
    id: 'blivre',
    name: 'Bíblia Livre (2018)',
    shortName: 'Bíblia Livre',
    scope: 'complete'
  },
  {
    id: 'bdl',
    name: 'Bíblia Desbloqueada Literal',
    shortName: 'BDL',
    scope: 'complete'
  },
  {
    id: 'bpm',
    name: 'Bíblia Portuguesa Mundial',
    shortName: 'BPM',
    scope: 'complete'
  },
  {
    id: 'arc1911',
    name: 'Almeida Revista e Corrigida (1911)',
    shortName: 'ARC 1911',
    scope: 'complete'
  },
  {
    id: 'tftp',
    name: 'Tradução para Tradutores (Novo Testamento)',
    shortName: 'TFTP (NT)',
    scope: 'nt'
  },
  {
    id: 'blt',
    name: 'Bíblia Livre Para Todos (Novo Testamento)',
    shortName: 'BLT (NT)',
    scope: 'nt'
  }
];

export const DEFAULT_BIBLE_TRANSLATION_ID = 'onbv';
