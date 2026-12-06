import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChildren,
  computed,
  inject,
  signal
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BreadcrumbComponent } from '../../../bible/components/breadcrumb/breadcrumb.component';
import { InstagramPostService } from '../../../../core/services/instagram-post.service';
import {
  InstagramPost,
  ParsedInstagramUrl,
  parseInstagramUrl
} from '../../models/instagram-post';

export interface InstagramPostViewItem {
  post: InstagramPost;
  parsed: ParsedInstagramUrl;
  safeEmbedUrl: SafeResourceUrl;
  mediaLabel: string;
}

@Component({
  selector: 'app-posts-page',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatTooltipModule,
    BreadcrumbComponent
  ],
  templateUrl: './posts-page.component.html',
  styleUrl: './posts-page.component.scss'
})
export class PostsPageComponent implements OnInit, OnDestroy {
  private readonly postService = inject(InstagramPostService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly embedUrlCache = new Map<string, SafeResourceUrl>();

  @ViewChildren('embedFrame') embedFrames!: QueryList<ElementRef<HTMLIFrameElement>>;

  // Form state using signals for zoneless change detection
  readonly urlInput = signal('');
  readonly titleInput = signal('');
  readonly descriptionInput = signal('');
  readonly showForm = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly feedbackMessage = signal<string | null>(null);
  readonly copiedPostId = signal<string | null>(null);
  readonly iframeHeights = signal<Record<string, number>>({});

  private readonly handleInstagramMessage = (event: MessageEvent): void => {
    if (
      event.origin !== 'https://www.instagram.com' &&
      event.origin !== 'https://instagram.com'
    ) {
      return;
    }

    let payload: { type?: string; details?: { height?: number } } | null = null;
    if (typeof event.data === 'string') {
      try {
        payload = JSON.parse(event.data);
      } catch {
        return;
      }
    } else if (event.data && typeof event.data === 'object') {
      payload = event.data;
    }

    if (
      payload?.type !== 'MEASURE' ||
      typeof payload.details?.height !== 'number' ||
      payload.details.height < 200
    ) {
      return;
    }

    const frames = this.embedFrames?.toArray() ?? [];
    const matchingFrame = frames.find(
      (frameRef) => frameRef.nativeElement.contentWindow === event.source
    );
    const postId = matchingFrame?.nativeElement.dataset['postId'];
    if (!postId) {
      return;
    }

    const measuredHeight = Math.ceil(payload.details.height) + 8;
    this.iframeHeights.update((current) => {
      if (current[postId] === measuredHeight) {
        return current;
      }
      return { ...current, [postId]: measuredHeight };
    });
  };

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('message', this.handleInstagramMessage);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('message', this.handleInstagramMessage);
    }
  }

  getIframeHeight(item: InstagramPostViewItem): number {
    const measured = this.iframeHeights()[item.post.id];
    if (measured) {
      return measured;
    }
    return item.parsed.mediaType === 'reel' ? 760 : 680;
  }

  readonly customCount = this.postService.customCount;

  readonly urlPreview = computed<ParsedInstagramUrl | null>(() =>
    parseInstagramUrl(this.urlInput())
  );

  readonly postItems = computed<InstagramPostViewItem[]>(() => {
    const items: InstagramPostViewItem[] = [];

    for (const post of this.postService.posts()) {
      const parsed = parseInstagramUrl(post.url);
      if (!parsed) {
        continue;
      }

      items.push({
        post,
        parsed,
        safeEmbedUrl: this.getCachedSafeEmbedUrl(parsed.embedUrl),
        mediaLabel: this.getMediaLabel(parsed.mediaType)
      });
    }

    return items;
  });

  toggleForm(): void {
    this.showForm.update((value) => !value);
    this.errorMessage.set(null);
  }

  onAddPost(): void {
    this.errorMessage.set(null);
    this.feedbackMessage.set(null);

    const result = this.postService.addPost({
      url: this.urlInput(),
      title: this.titleInput(),
      description: this.descriptionInput()
    });

    if (!result.ok) {
      this.errorMessage.set(result.error);
      return;
    }

    this.urlInput.set('');
    this.titleInput.set('');
    this.descriptionInput.set('');
    this.showTemporaryFeedback('Post adicionado e formatado com sucesso!');
  }

  onRemovePost(id: string): void {
    this.postService.removeCustomPost(id);
    this.showTemporaryFeedback('Post removido da lista local.');
  }

  async onCopySnippet(post: InstagramPost): Promise<void> {
    const snippet = this.postService.formatPostAsConstantSnippet(post);
    try {
      await navigator.clipboard.writeText(snippet);
      this.copiedPostId.set(post.id);
      this.showTemporaryFeedback('Objeto copiado! Cole em instagram-posts.ts para deixar fixo no app.');
      setTimeout(() => {
        if (this.copiedPostId() === post.id) {
          this.copiedPostId.set(null);
        }
      }, 2500);
    } catch {
      this.showTemporaryFeedback('Não foi possível copiar automaticamente neste navegador.');
    }
  }

  private getCachedSafeEmbedUrl(embedUrl: string): SafeResourceUrl {
    const cached = this.embedUrlCache.get(embedUrl);
    if (cached) {
      return cached;
    }
    const safe = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
    this.embedUrlCache.set(embedUrl, safe);
    return safe;
  }

  private getMediaLabel(mediaType: ParsedInstagramUrl['mediaType']): string {
    switch (mediaType) {
      case 'reel':
        return 'Reel';
      case 'tv':
        return 'IGTV';
      default:
        return 'Post';
    }
  }

  private showTemporaryFeedback(message: string): void {
    this.feedbackMessage.set(message);
    setTimeout(() => {
      if (this.feedbackMessage() === message) {
        this.feedbackMessage.set(null);
      }
    }, 4000);
  }
}
