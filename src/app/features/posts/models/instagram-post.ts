export type InstagramMediaType = 'p' | 'reel' | 'tv';

export interface InstagramPost {
  id: string;
  url: string;
  title?: string;
  description?: string;
  sourceLabel?: string;
  isCustom?: boolean;
  createdAt?: string;
}

export interface ParsedInstagramUrl {
  shortcode: string;
  mediaType: InstagramMediaType;
  canonicalUrl: string;
  embedUrl: string;
  originalUrl: string;
  displayLink: string;
  imgIndex?: number;
}

const INSTAGRAM_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
  'www.instagr.am'
]);

/**
 * Extracts metadata and official embed URL from a public Instagram post/reel URL.
 * Supports formats like:
 * - https://www.instagram.com/p/DgZ4WzeEZzM/?img_index=12&gwpx=...
 * - https://www.instagram.com/reel/CODE/
 * - https://www.instagram.com/username/p/CODE/
 */
export function parseInstagramUrl(rawUrl: string): ParsedInstagramUrl | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  let normalizedInput = trimmed;
  if (!/^https?:\/\//i.test(normalizedInput)) {
    normalizedInput = `https://${normalizedInput}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalizedInput);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!INSTAGRAM_HOSTS.has(host)) {
    return null;
  }

  const segments = parsed.pathname.split('/').filter(Boolean);
  let mediaType: InstagramMediaType | null = null;
  let shortcode: string | null = null;

  for (let i = 0; i < segments.length - 1; i++) {
    const seg = segments[i].toLowerCase();
    if (seg === 'p' || seg === 'reel' || seg === 'reels' || seg === 'tv') {
      mediaType = seg === 'reels' ? 'reel' : (seg as InstagramMediaType);
      shortcode = segments[i + 1];
      break;
    }
  }

  if (!mediaType || !shortcode || !/^[A-Za-z0-9_-]+$/.test(shortcode)) {
    return null;
  }

  const rawIndex = parsed.searchParams.get('img_index');
  const parsedIndex = rawIndex ? Number.parseInt(rawIndex, 10) : NaN;
  const imgIndex = Number.isInteger(parsedIndex) && parsedIndex > 0 ? parsedIndex : undefined;

  const canonicalUrl = `https://www.instagram.com/${mediaType}/${shortcode}/`;
  const embedUrl = `${canonicalUrl}embed/`;
  const cleanOriginalUrl = imgIndex ? `${canonicalUrl}?img_index=${imgIndex}` : canonicalUrl;
  const displayLink = imgIndex
    ? `instagram.com/${mediaType}/${shortcode} (Slide ${imgIndex})`
    : `instagram.com/${mediaType}/${shortcode}`;

  return {
    shortcode,
    mediaType,
    canonicalUrl,
    embedUrl,
    originalUrl: cleanOriginalUrl,
    displayLink,
    imgIndex
  };
}
