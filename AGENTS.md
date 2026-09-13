# Bíblia em Libras --- Arquitetura de Tradução e Vídeos

## 1. Visão geral

A aplicação pode integrar uma API de Bíblia para obter o **texto
bíblico** e, separadamente, manter um acervo próprio de **vídeos em
Libras**.

A API da Bíblia fica responsável pelo conteúdo textual, enquanto a
aplicação mantém a relação entre cada versículo e seus respectivos
vídeos em Libras.

### Fluxo principal

``` text
                API da Bíblia
                     │
                     ▼
              Livro / capítulo
                     │
                     ▼
             Lista de versículos
                     │
                usuário toca
                     │
                     ▼
              VerseComponent
                     │
              ┌──────┴──────┐
              │             │
              ▼             ▼
        Texto bíblico    Vídeos Libras
                            │
                            ▼
                     Bottom Sheet
                            │
                            ▼
                       🎥 Libras
```

------------------------------------------------------------------------

## 2. Seleção de um versículo

O usuário pode tocar em um versículo durante a leitura.

Exemplo:

``` text
┌──────────────────────────────┐
│ João 3                       │
│                              │
│ 15  ...                      │
│                              │
│ 16  Porque Deus amou o mundo │ ← toque
│                              │
│ 17  ...                      │
└──────────────────────────────┘
```

Após a seleção, a aplicação abre um **Bottom Sheet** com as opções de
conteúdo em Libras.

``` text
┌──────────────────────────────┐
│ João 3:16                ✕   │
│                              │
│ Como você quer visualizar?   │
│                              │
│ ┌──────────────────────────┐ │
│ │ 📖 Tradução fiel         │ │
│ │ Preserva o sentido do    │ │
│ │ texto bíblico            │ │
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │ 🤟 Tradução cultural     │ │
│ │ Considera aspectos       │ │
│ │ culturais e linguísticos │ │
│ │ da comunidade surda      │ │
│ └──────────────────────────┘ │
│                              │
└──────────────────────────────┘
```

------------------------------------------------------------------------

## 3. Separação entre Bíblia e vídeos em Libras

A aplicação não precisa depender de uma API que forneça os vídeos em
Libras.

A arquitetura pode separar:

``` text
API da Bíblia
     │
     └── Texto, livros, capítulos e versículos

Banco próprio
     │
     └── Vídeos em Libras relacionados aos versículos
```

Essa separação permite trocar a API bíblica no futuro sem perder o
acervo de vídeos.

------------------------------------------------------------------------

## 4. Identificação dos versículos

Recomenda-se utilizar um identificador estável para relacionar o texto
bíblico ao vídeo.

Exemplo:

``` text
JHN-3-16
```

Onde:

- `JHN` = identificador do livro
- `3` = capítulo
- `16` = versículo

Exemplo:

``` typescript
interface BibleVerse {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
}
```

Um registro poderia ser:

``` json
{
  "id": "JHN-3-16",
  "book": "João",
  "chapter": 3,
  "verse": 16,
  "text": "Porque Deus amou o mundo..."
}
```

------------------------------------------------------------------------

# 5. Tipos de tradução em Libras

Um ponto importante é diferenciar **tradução fiel**, **tradução
cultural** e **explicação em Libras**.

Essas categorias não devem ser tratadas simplesmente como versões "mais
fáceis" ou "mais difíceis".

## 5.1 Tradução fiel

A tradução fiel procura preservar o **sentido, as informações e os
conceitos do texto-fonte**, utilizando uma construção natural em Libras.

Importante:

> Tradução fiel não significa necessariamente tradução palavra por
> palavra.

Uma tradução pode alterar a estrutura da frase para se adequar à
gramática e à modalidade visual-espacial da Libras e ainda assim ser
fiel ao sentido original.

Exemplo de modelo:

``` json
{
  "type": "fiel",
  "title": "Tradução fiel",
  "description": "Tradução que preserva o sentido e as informações do texto bíblico."
}
```

------------------------------------------------------------------------

## 5.2 Tradução cultural

A tradução cultural procura transmitir o conteúdo considerando
**aspectos culturais, linguísticos e discursivos da comunidade surda**.

Pode envolver:

- adequação de referências culturais;
- reorganização discursiva;
- uso de recursos visuais próprios da Libras;
- contextualização de conceitos;
- escolhas linguísticas mais naturais para usuários de Libras;
- formas de apresentação que facilitem a compreensão sem perder o
    sentido principal.

Exemplo:

``` json
{
  "type": "cultural",
  "title": "Tradução cultural",
  "description": "Tradução adaptada às características linguísticas e culturais da comunidade surda."
}
```

### Observação

"Tradução cultural" não deve ser entendida como uma tradução
simplesmente "mais fácil".

A adaptação cultural tem como objetivo tornar o conteúdo
**linguisticamente e culturalmente apropriado**, preservando sua
mensagem.

------------------------------------------------------------------------

## 5.3 Explicação em Libras

Uma terceira categoria pode ser utilizada para conceitos que exigem
contextualização.

Nesse caso, o vídeo não precisa ser uma tradução direta do versículo.

Ele pode explicar:

- termos bíblicos;
- contexto histórico;
- costumes;
- nomes;
- conceitos religiosos;
- referências culturais;
- palavras ou expressões sem correspondência direta;
- conceitos que precisam de contextualização para serem compreendidos.

Exemplo:

``` json
{
  "type": "explicacao",
  "title": "Explicação em Libras",
  "description": "Explicação de conceitos e contextos relacionados ao texto bíblico."
}
```

------------------------------------------------------------------------

# 6. Modelo de dados

Uma estrutura inicial pode ser:

``` typescript
type TranslationType =
  | 'fiel'
  | 'cultural'
  | 'explicacao';

interface LibrasVideo {
  id: string;
  translationType: TranslationType;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  signer?: string;
}

interface BibleVerseContent {
  id: string;
  reference: string;
  videos: LibrasVideo[];
}
```

Exemplo:

``` json
{
  "id": "JHN-3-16",
  "reference": "João 3:16",
  "videos": [
    {
      "id": "JHN-3-16-FIEL",
      "translationType": "fiel",
      "title": "Tradução fiel",
      "description": "Tradução que preserva o sentido do texto bíblico.",
      "videoUrl": "https://storage.example.com/JHN-3-16-fiel.mp4",
      "thumbnailUrl": "https://storage.example.com/JHN-3-16-fiel.jpg"
    },
    {
      "id": "JHN-3-16-CULTURAL",
      "translationType": "cultural",
      "title": "Tradução cultural",
      "description": "Tradução adaptada às características linguísticas e culturais da comunidade surda.",
      "videoUrl": "https://storage.example.com/JHN-3-16-cultural.mp4",
      "thumbnailUrl": "https://storage.example.com/JHN-3-16-cultural.jpg"
    },
    {
      "id": "JHN-3-16-EXPLICACAO",
      "translationType": "explicacao",
      "title": "Explicação em Libras",
      "description": "Contextualização de conceitos relacionados ao versículo.",
      "videoUrl": "https://storage.example.com/JHN-3-16-explicacao.mp4",
      "thumbnailUrl": "https://storage.example.com/JHN-3-16-explicacao.jpg"
    }
  ]
}
```

------------------------------------------------------------------------

# 7. Arquitetura Angular

Uma arquitetura inicial pode ser:

``` text
src/
└── app/
    ├── core/
    │   └── services/
    │       ├── bible.service.ts
    │       └── libras-video.service.ts
    │
    ├── features/
    │   └── bible/
    │       ├── components/
    │       │   ├── bible-reader/
    │       │   ├── verse/
    │       │   └── libras-video-bottom-sheet/
    │       │
    │       ├── models/
    │       │   ├── bible-verse.ts
    │       │   └── libras-video.ts
    │       │
    │       └── pages/
    │           └── bible-reader-page/
    │
    └── shared/
```

------------------------------------------------------------------------

# 8. Serviço da Bíblia

O serviço pode ser responsável exclusivamente por consultar a API
bíblica. Para projetos Angular modernos (como o Angular 21), utilizamos a injeção de dependências com `inject()`.

Para obter o texto em **Português**, utilizamos o parâmetro `?translation=almeida` suportado pelo `bible-api.com`.

``` typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BibleService {

  private http = inject(HttpClient);
  private readonly apiUrl = 'https://bible-api.com';

  getVerse(reference: string): Observable<any> {
    // Exemplo de referência: "João 3:16"
    return this.http.get(
      `${this.apiUrl}/${encodeURIComponent(reference)}?translation=almeida`
    );
  }
}
```

A responsabilidade desse serviço deve permanecer limitada ao conteúdo
bíblico.

------------------------------------------------------------------------

# 9. Serviço de vídeos em Libras

Um segundo serviço pode consultar o banco próprio:

``` typescript
@Injectable({
  providedIn: 'root'
})
export class LibrasVideoService {

  getVideosByVerse(verseId: string) {
    // Consulta Firestore, API própria ou outro armazenamento.
  }

  getVideoByType(
    verseId: string,
    type: TranslationType
  ) {
    // Retorna o vídeo correspondente ao tipo de tradução.
  }
}
```

Isso mantém uma separação clara de responsabilidades:

``` text
BibleService
    │
    └── conteúdo bíblico

LibrasVideoService
    │
    └── conteúdo audiovisual em Libras
```

------------------------------------------------------------------------

# 10. Abertura do Bottom Sheet

Com Angular Material:

``` typescript
openLibrasVideo(verse: BibleVerse) {
  this.bottomSheet.open(LibrasVideoBottomSheetComponent, {
    data: {
      verseId: verse.id,
      reference: `${verse.book} ${verse.chapter}:${verse.verse}`,
      text: verse.text
    }
  });
}
```

No template:

``` html
<div
  class="verse"
  *ngFor="let verse of verses"
  (click)="openLibrasVideo(verse)"
>
  <span>{{ verse.verse }}</span>
  {{ verse.text }}
</div>
```

------------------------------------------------------------------------

# 11. Bottom Sheet

O Bottom Sheet pode apresentar as opções:

``` text
João 3:16

Escolha uma versão:

┌───────────────────────────┐
│ 📖 Tradução fiel         │
│                           │
│ Preserva o sentido do    │
│ texto bíblico.           │
└───────────────────────────┘

┌───────────────────────────┐
│ 🤟 Tradução cultural     │
│                           │
│ Considera aspectos       │
│ linguísticos e culturais │
│ da comunidade surda.     │
└───────────────────────────┘

┌───────────────────────────┐
│ 💡 Explicação em Libras  │
│                           │
│ Contextualiza conceitos  │
│ do texto bíblico.        │
└───────────────────────────┘
```

Ao selecionar uma opção:

``` text
Bottom Sheet
      │
      ▼
translationType
      │
      ├── fiel
      ├── cultural
      └── explicacao
      │
      ▼
LibrasVideoService
      │
      ▼
videoUrl
      │
      ▼
Player de vídeo
```

------------------------------------------------------------------------

# 12. Benefícios dessa arquitetura

## Independência da API bíblica

A aplicação pode trocar a API da Bíblia sem precisar alterar o acervo de
vídeos.

## Acervo próprio em Libras

Os vídeos podem ser hospedados em:

- Firebase Storage;
- Cloudinary;
- AWS S3;
- outro serviço de armazenamento;
- servidor próprio.

## Mais de uma abordagem de tradução

O mesmo versículo pode possuir:

``` text
JHN-3-16
│
├── Tradução fiel
├── Tradução cultural
└── Explicação em Libras
```

## Evolução futura

A estrutura permite adicionar outros conteúdos:

``` typescript
type ContentType =
  | 'fiel'
  | 'cultural'
  | 'explicacao'
  | 'contexto'
  | 'estudo'
  | 'devocional';
```

------------------------------------------------------------------------

# 13. Considerações linguísticas

É importante estabelecer critérios editoriais antes de produzir os
vídeos.

A aplicação deve documentar:

1. qual é o texto-fonte;
2. qual tradução bíblica está sendo utilizada;
3. qual estratégia de tradução foi aplicada;
4. quem realizou a tradução/interpretação;
5. quem revisou o conteúdo;
6. se houve adaptação cultural;
7. quando o vídeo foi produzido ou atualizado.

Exemplo:

``` json
{
  "id": "JHN-3-16-CULTURAL",
  "translationType": "cultural",
  "sourceTranslation": "NAA",
  "translator": "Nome do responsável",
  "reviewer": "Nome do revisor",
  "reviewStatus": "approved",
  "createdAt": "2026-08-29",
  "updatedAt": "2026-08-29"
}
```

Isso é especialmente importante porque **tradução fiel e tradução
cultural são estratégias diferentes**, e a aplicação deve deixar essa
diferença transparente para o usuário.

------------------------------------------------------------------------

# 14. MVP recomendado

Para uma primeira versão, recomenda-se começar simples:

``` text
1. API da Bíblia
       ↓
2. Seleção de livro
       ↓
3. Seleção de capítulo
       ↓
4. Lista de versículos
       ↓
5. Toque no versículo
       ↓
6. Bottom Sheet
       ↓
7. Tradução fiel / cultural
       ↓
8. Player de vídeo em Libras
```

### Primeira versão do banco

``` text
verse
 ├── id
 ├── book
 ├── chapter
 ├── verse
 └── text

libras_video
 ├── id
 ├── verseId
 ├── translationType
 ├── videoUrl
 ├── thumbnailUrl
 ├── signer
 └── status
```

Essa estrutura é suficiente para validar a experiência sem criar uma
arquitetura excessivamente complexa.

------------------------------------------------------------------------

# 15. Visão futura

A solução pode evoluir para uma plataforma de conteúdo bíblico em Libras
com:

- múltiplas traduções bíblicas;
- vídeos em Libras;
- tradução fiel;
- tradução cultural;
- explicações em Libras;
- glossário de termos bíblicos;
- busca por palavra;
- favoritos;
- histórico de leitura;
- compartilhamento de versículos;
- legendas;
- controle de velocidade do vídeo;
- acessibilidade visual;
- conteúdo educacional;
- revisão colaborativa;
- gerenciamento administrativo dos vídeos.

A principal ideia arquitetural é:

> **A Bíblia fornece o texto. O acervo próprio fornece a experiência em
> Libras. O identificador do versículo conecta os dois.**
