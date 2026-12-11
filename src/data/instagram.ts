/**
 * Latest Instagram posts, newest first.
 *
 * `scripts/fetch-instagram.mjs` runs before every build and saves the real posts,
 * covers and reel videos in `src/assets/instagram-fetched/` (not in git). When that
 * folder is missing, the posts in `instagram-fallback.json` are used instead.
 */
import type { ImageMetadata } from 'astro';
import fallbackPosts from './instagram-fallback.json';

export interface InstagramPost {
  href: string;
  image: ImageMetadata;
  alt: string;
  kind: 'reel' | 'post';
  /** ISO date the post was published */
  date: string;
  /** Caption text; line breaks are kept */
  caption: string;
  /** URL of the video, for reels that Instagram provides a file for */
  video?: string;
  /** The other account on a collab post, whichever of the two published it */
  author?: string;
}

/** A post as stored in JSON, where `image` and `video` are file names. */
type StoredPost = Omit<InstagramPost, 'image'> & { image: string };

const fetchedPosts = Object.values(
  import.meta.glob<StoredPost[]>('../assets/instagram-fetched/posts.json', {
    eager: true,
    import: 'default',
  }),
)[0];

const images = import.meta.glob<ImageMetadata>(
  ['../assets/instagram-fetched/*.{jpg,png,webp}', '../assets/images/instagram/*.jpg'],
  { eager: true, import: 'default' },
);

const videos = import.meta.glob<string>('../assets/instagram-fetched/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

const folder = fetchedPosts ? '../assets/instagram-fetched' : '../assets/images/instagram';

export const instagramPosts: InstagramPost[] = (
  fetchedPosts ?? (fallbackPosts as StoredPost[])
).map((post) => {
  const image = images[`${folder}/${post.image}`];
  if (!image) throw new Error(`Missing Instagram cover: ${folder}/${post.image}`);
  return { ...post, image, video: post.video && videos[`${folder}/${post.video}`] };
});
