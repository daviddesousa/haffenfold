/**
 * Latest Instagram posts, newest first.
 *
 * Prototype: the latest 10 posts, hardcoded from instagram.com/haffenfold on 2026-12-01, with the
 * cover images saved locally (Instagram's CDN URLs are signed and expire).
 * The build-time API fetch will replace this list with the same shape.
 */
import type { ImageMetadata } from 'astro';

import post1 from '../assets/images/instagram/1.jpg';
import post2 from '../assets/images/instagram/2.jpg';
import post3 from '../assets/images/instagram/3.jpg';
import post4 from '../assets/images/instagram/4.jpg';
import post5 from '../assets/images/instagram/5.jpg';
import post6 from '../assets/images/instagram/6.jpg';
import post7 from '../assets/images/instagram/7.jpg';
import post8 from '../assets/images/instagram/8.jpg';
import post9 from '../assets/images/instagram/9.jpg';
import post10 from '../assets/images/instagram/10.jpg';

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
  {
    href: 'https://www.instagram.com/p/Ddb0xVTDXhR/',
    image: post6,
    alt: 'Post with Hyperlush, September 18, 2026: grey record label for Haffenfold – The Master',
    kind: 'post',
    date: '2026-09-18',
    author: 'hyperlush_',
    caption:
      'Montreal duo @haffenfold bring together two distinct creative paths: a programmer and a photographer exploring the space between the raw and melodic sides of techno, always built with the dancefloor in mind.\n\n01. The Master\n02. Babywork\n\n@hyperlush_\nOut now',
  },
  {
    href: 'https://www.instagram.com/p/DbeGqZdFgT4/',
    image: post7,
    alt: 'Post, July 31, 2026: a blurry, missed selfie in the new studio',
    kind: 'post',
    date: '2026-07-31',
    caption:
      'In honor of this missed shot in the new studio, I present to you our latest track. A remix for the boss himself @1sezeruysal out today on @theoryxmusic Thanks for trusting us and glad to be apart of your official remixes alongside @aladag.music @gulecmusic @aalson_music @timo.maas',
  },
  {
    href: 'https://www.instagram.com/reel/Dbcz9W5PFww/',
    image: post8,
    alt: 'Reel, July 31, 2026: working at the desk in a dark studio',
    kind: 'reel',
    date: '2026-07-31',
    caption: 'Anyone feel like they’re in a Joker soundtrack?',
  },
  {
    href: 'https://www.instagram.com/p/DZdpwFZlq2L/',
    image: post9,
    alt: 'Post, June 11, 2026: black Haslow tee with a white face print, hanging on a brick wall',
    kind: 'post',
    date: '2026-06-11',
    caption:
      'The Haslow Tee is now available. Only 30 editions of this shirt will ever exist, hand numbered.',
  },
  {
    href: 'https://www.instagram.com/p/DW3_e4cjCst/',
    image: post10,
    alt: 'Post with Amaeo, April 8, 2026: Amaeo Session 055 poster, two silhouettes in an orange-lit doorway',
    kind: 'post',
    date: '2026-04-08',
    author: 'amaeolabel',
    caption:
      '🎧 Amaeo Session presents — Haffenfold\n\nHailing from Montreal, the duo has released on Magnifik, Theory X, Akumandra, and their own imprint Suspense Rising, while also curating the Cinematic Techno Spotify playlist. David De Sousa and Karel Chladek combine their strengths to create immersive, cinematic, and powerful productions — just like their latest release on Amaeo.\n\nNow they bring that same energy to an exclusive Amaeo Session, showcasing their refined DJ craft.\nGive them a warm welcome and dive into this heavyweight set.\n\nPress play — no pauses.\n\n📅 Out now on Amaeo Session\n\n#AmaeoSession #ElectronicMusic #DJSet #Music #UndergroundMusic',
  },
];
