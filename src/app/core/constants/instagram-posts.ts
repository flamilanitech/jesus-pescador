import { InstagramPost } from '../../features/posts/models/instagram-post';

/**
 * Posts fixos do Instagram exibidos na página "Posts / Conteúdos".
 * Basta informar o link público do post (ex: https://www.instagram.com/p/CODIGO/)
 * que o app formata automaticamente o embed e o link de fonte.
 */
export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-DgZ4WzeEZzM',
    title: 'Post em destaque',
    description: 'Conteúdo bíblico compartilhado via Instagram.',
    url: 'https://www.instagram.com/p/DgZ4WzeEZzM/?img_index=12&gwpx=cHlpaHV2ZTM4NWN5',
    sourceLabel: 'Instagram'
  }
];
