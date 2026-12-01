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
  /** Caption text; line breaks are kept */
  caption: string;
  /** Set when the post was published by another account (collab) */
  author?: string;
}

export const instagramPosts: InstagramPost[] = [
  {
    href: 'https://www.instagram.com/reel/DgMnU9pvAqI/',
    image: post1,
    alt: 'Reel, November 26, 2026: Rhythm › Algorithm Sessions, live at the drum machine',
    kind: 'reel',
    date: '2026-11-26',
    caption:
      'New series, title speaks for itself. Just me learning the machines without machine learning.',
  },
  {
    href: 'https://www.instagram.com/reel/DfVreZSPsaa/',
    image: post2,
    alt: 'Reel, November 4, 2026: Stop the World track breakdown',
    kind: 'reel',
    date: '2026-11-04',
    caption: 'No secrets. We don’t stop.',
  },
  {
    href: 'https://www.instagram.com/p/DfHizsLjsw4/',
    image: post3,
    alt: 'Post with Eklektisch, October 30, 2026: hand-drawn jester, sun, devil and moon card on red',
    kind: 'post',
    date: '2026-10-30',
    author: 'eklektisch_music',
    caption:
      '🚨 OUT NOW!\n\nWelcoming Haffenfold to Eklektisch with their brand new EP featuring two original tracks, “Stop The World” and “Omoe”, alongside a stunning remix by Severin Su.\n\n🔗 Stream & download - Link in bio',
  },
  {
    href: 'https://www.instagram.com/p/DdoMqLDlieb/',
    image: post4,
    alt: 'Post, September 23, 2026: Haffenfold portrait in an empty office',
    kind: 'post',
    date: '2026-09-23',
    caption:
      'WORK TOOLS 🛠️\n\nWe always try to create our original tracks with a specific character in mind. It can be a particular person, a human archetype, or even a creature. “Babywork” is based on a character trait. The type of person who is completely obsessed with work. They endlessly talk about it, trying to bring others into their world, where work becomes the only thing they know. This is our work and these are our tools. I’m sure some of you can relate, to all the freelancers out there. Baby let’s work.\n\nThanks to the team at @essential.part and @hyperlush_ for working with us.',
  },
  {
    href: 'https://www.instagram.com/reel/DdjB5GsBAB-/',
    image: post5,
    alt: 'Reel, September 21, 2026: in the studio beside a speaker and turntable',
    kind: 'reel',
    date: '2026-09-21',
    caption: 'Who used to be that DJ?',
  },
];
