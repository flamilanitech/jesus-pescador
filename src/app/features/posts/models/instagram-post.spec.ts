import { describe, expect, it } from 'vitest';
import { parseInstagramUrl } from './instagram-post';

describe('parseInstagramUrl', () => {
  it('parses standard post URL with img_index and extra query params', () => {
    const result = parseInstagramUrl(
      'https://www.instagram.com/p/DgZ4WzeEZzM/?img_index=12&gwpx=cHlpaHV2ZTM4NWN5'
    );

    expect(result).toEqual({
      shortcode: 'DgZ4WzeEZzM',
      mediaType: 'p',
      canonicalUrl: 'https://www.instagram.com/p/DgZ4WzeEZzM/',
      embedUrl: 'https://www.instagram.com/p/DgZ4WzeEZzM/embed/',
      originalUrl: 'https://www.instagram.com/p/DgZ4WzeEZzM/?img_index=12',
      displayLink: 'instagram.com/p/DgZ4WzeEZzM (Slide 12)',
      imgIndex: 12
    });
  });

  it('parses reel URLs and username-prefixed post URLs', () => {
    const reel = parseInstagramUrl('https://instagram.com/reel/AbCdEf12345/');
    expect(reel?.mediaType).toBe('reel');
    expect(reel?.embedUrl).toBe('https://www.instagram.com/reel/AbCdEf12345/embed/');

    const withUser = parseInstagramUrl('https://www.instagram.com/jesuspescador/p/XyZ_987/');
    expect(withUser?.shortcode).toBe('XyZ_987');
    expect(withUser?.embedUrl).toBe('https://www.instagram.com/p/XyZ_987/embed/');
  });

  it('rejects non-Instagram or invalid URLs', () => {
    expect(parseInstagramUrl('')).toBeNull();
    expect(parseInstagramUrl('https://example.com/p/DgZ4WzeEZzM/')).toBeNull();
    expect(parseInstagramUrl('javascript:alert(1)')).toBeNull();
    expect(parseInstagramUrl('https://www.instagram.com/jesuspescador/')).toBeNull();
  });
});
