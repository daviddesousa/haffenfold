/**
 * Site-wide content. Edit links, releases and embeds here rather than in markup.
 */

export const site = {
  name: 'Haffenfold',
  description:
    'Always seeking both sides of the journey, through sounds and moments, Haffenfold are masters of the split image. Without their other half, they are left to fold. A clash of tastes is the catalyst to oscillation between bitter analog techno and mesmerizing progressions. A friendship born within the purest of interests, they set out to showcase the dancefloor odyssey in mirror opposites.',
  /**
   * Cloudflare Web Analytics beacon token (public, safe to commit).
   * Find it in Cloudflare dashboard → Analytics & Logs → Web Analytics → site → "Manage site".
   * Leave empty to disable analytics.
   */
  cfBeaconToken: '8fa66f4aee7f42599737aa4258ffec44',
} as const;

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const navLinks: NavLink[] = [
  { label: 'beatport', href: 'https://www.beatport.com/artist/haffenfold/434331', external: true },
  { label: 'soundcloud', href: 'https://soundcloud.com/haffenfold', external: true },
  { label: 'instagram', href: 'https://instagram.com/haffenfold', external: true },
  { label: 'contact', href: 'mailto:haffenfold@gmail.com' },
];

export type Platform = 'beatport' | 'spotify' | 'applemusic';

export interface ReleaseLink {
  platform: Platform;
  label: string;
  action: string;
  href: string;
}

export interface Release {
  title: string;
  compilation: string;
  links: ReleaseLink[];
}

export const featuredRelease: Release = {
  title: 'Bore',
  compilation: 'To Be Discovered 6',
  links: [
    {
      platform: 'beatport',
      label: 'Beatport',
      action: 'Download',
      href: 'https://www.beatport.com/track/bore/24511043',
    },
    {
      platform: 'spotify',
      label: 'Spotify',
      action: 'Play',
      href: 'https://open.spotify.com/album/6Pb3q5qNEqYVnQD4dciwrA',
    },
    {
      platform: 'applemusic',
      label: 'Apple Music',
      action: 'Play',
      href: 'https://music.apple.com/us/album/bore/1880446302?i=1880446671',
    },
  ],
};

export const spotifyArtistEmbed =
  'https://open.spotify.com/embed/artist/2b22KV07lFaJYxVmpdiCkq?utm_source=generator&theme=0';
