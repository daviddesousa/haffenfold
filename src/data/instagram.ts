/**
 * Latest Instagram posts, newest first.
 *
 * Prototype: hardcoded from instagram.com/haffenfold on 2026-12-01, with the
 * cover images saved locally (Instagram's CDN URLs are signed and expire).
 * The build-time API fetch will replace this list with the same shape.
 */
import type { ImageMetadata } from 'astro';

import post1 from '../assets/images/instagram/1.jpg';
import post2 from '../assets/images/instagram/2.jpg';
import post3 from '../assets/images/instagram/3.jpg';
import post4 from '../assets/images/instagram/4.jpg';
import post5 from '../assets/images/instagram/5.jpg';

export interface InstagramPost {
  href: string;
  image: ImageMetadata;
  alt: string;
  kind: 'reel' | 'post';
  /** ISO date the post was published */
  date: string;
}

export const instagramPosts: InstagramPost[] = [
  {
    href: 'https://www.instagram.com/reel/DgMnU9pvAqI/',
    image: post1,
    alt: 'Reel, November 26, 2026: Rhythm › Algorithm Sessions, live at the drum machine',
    kind: 'reel',
    date: '2026-11-26',
  },
  {
    href: 'https://www.instagram.com/reel/DfVreZSPsaa/',
    image: post2,
    alt: 'Reel, November 4, 2026: Stop the World track breakdown',
    kind: 'reel',
    date: '2026-11-04',
  },
  {
    href: 'https://www.instagram.com/p/DfHizsLjsw4/',
    image: post3,
    alt: 'Post with Eklektisch, October 30, 2026: hand-drawn jester, sun, devil and moon card on red',
    kind: 'post',
    date: '2026-10-30',
  },
  {
    href: 'https://www.instagram.com/p/DdoMqLDlieb/',
    image: post4,
    alt: 'Post, September 23, 2026: Haffenfold portrait in an empty office',
    kind: 'post',
    date: '2026-09-23',
  },
  {
    href: 'https://www.instagram.com/reel/DdjB5GsBAB-/',
    image: post5,
    alt: 'Reel, September 21, 2026: in the studio beside a speaker and turntable',
    kind: 'reel',
    date: '2026-09-21',
  },
];
