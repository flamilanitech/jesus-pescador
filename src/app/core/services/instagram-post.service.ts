import { Injectable, computed, signal } from '@angular/core';
import { INSTAGRAM_POSTS } from '../constants/instagram-posts';
import { InstagramPost, parseInstagramUrl } from '../../features/posts/models/instagram-post';

const STORAGE_KEY = 'projeto_biblia_instagram_posts_v1';

export interface AddInstagramPostInput {
  url: string;
  title?: string;
  description?: string;
  sourceLabel?: string;
}

export type AddInstagramPostResult =
  | { ok: true; post: InstagramPost }
  | { ok: false; error: string };

@Injectable({
  providedIn: 'root'
})
export class InstagramPostService {
  private readonly customPostsSignal = signal<InstagramPost[]>(this.loadCustomPosts());

  readonly posts = computed<InstagramPost[]>(() => [
    ...this.customPostsSignal(),
    ...INSTAGRAM_POSTS
  ]);

  readonly customCount = computed<number>(() => this.customPostsSignal().length);

  addPost(input: AddInstagramPostInput): AddInstagramPostResult {
    const parsed = parseInstagramUrl(input.url);
    if (!parsed) {
      return {
        ok: false,
        error: 'Informe um link válido de post ou reel público do Instagram (ex: https://www.instagram.com/p/...).'
      };
    }

    const exists = this.posts().some((post) => {
      const existingParsed = parseInstagramUrl(post.url);
      if (!existingParsed) {
        return false;
      }
      return (
        existingParsed.shortcode === parsed.shortcode &&
        existingParsed.imgIndex === parsed.imgIndex
      );
    });

    if (exists) {
      return {
        ok: false,
        error: 'Este post do Instagram já está adicionado na lista.'
      };
    }

    const newPost: InstagramPost = {
      id: `custom-${parsed.shortcode}-${parsed.imgIndex ?? '1'}-${Date.now()}`,
      url: parsed.originalUrl,
      title: input.title?.trim() || undefined,
      description: input.description?.trim() || undefined,
      sourceLabel: input.sourceLabel?.trim() || 'Instagram',
      isCustom: true,
      createdAt: new Date().toISOString()
    };

    const updated = [newPost, ...this.customPostsSignal()];
    this.customPostsSignal.set(updated);
    this.saveCustomPosts(updated);

    return { ok: true, post: newPost };
  }

  removeCustomPost(id: string): void {
    const updated = this.customPostsSignal().filter((p) => p.id !== id);
    this.customPostsSignal.set(updated);
    this.saveCustomPosts(updated);
  }

  clearCustomPosts(): void {
    this.customPostsSignal.set([]);
    this.saveCustomPosts([]);
  }

  formatPostAsConstantSnippet(post: InstagramPost): string {
    const parsed = parseInstagramUrl(post.url);
    const id = parsed
      ? `ig-${parsed.shortcode}${parsed.imgIndex ? `-${parsed.imgIndex}` : ''}`
      : post.id;

    const entry: Record<string, string> = {
      id,
      url: post.url
    };

    if (post.title) {
      entry['title'] = post.title;
    }
    if (post.description) {
      entry['description'] = post.description;
    }
    if (post.sourceLabel) {
      entry['sourceLabel'] = post.sourceLabel;
    }

    return JSON.stringify(entry, null, 2);
  }

  private loadCustomPosts(): InstagramPost[] {
    try {
      if (typeof localStorage === 'undefined') {
        return [];
      }
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .filter((item): item is InstagramPost => Boolean(item && typeof item.url === 'string'))
        .map((item) => ({ ...item, isCustom: true }));
    } catch {
      return [];
    }
  }

  private saveCustomPosts(posts: InstagramPost[]): void {
    try {
      if (typeof localStorage === 'undefined') {
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }
}
