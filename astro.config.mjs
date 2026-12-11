// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';

// Browsers to support come from the "browserslist" field in package.json.
// Lightning CSS uses them to add vendor prefixes and to compile modern syntax
// (nesting, range media queries, etc.) down only where those browsers need it.
const cssTargets = browserslistToTargets(browserslist());

// https://astro.build/config
export default defineConfig({
  site: 'https://haffenfold.com',
  server: { host: '127.0.0.1' },

  // Hidden while the layout is being designed so it doesn't cover the bottom
  // of the page. TODO: re-enable once the redesign goes live.
  devToolbar: { enabled: false },

  // Self-hosted, preloaded web fonts with metric-matched fallbacks.
  // https://docs.astro.build/en/guides/fonts/
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Sarabun',
      cssVariable: '--font-sarabun',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      // Display face for the site title. Single weight, so no faux bold.
      provider: fontProviders.local(),
      name: 'Felony Condensed',
      cssVariable: '--font-felony',
      fallbacks: ['Impact', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/FelonyCondensed.woff2'],
            weight: 'normal',
            style: 'normal',
          },
        ],
      },
    },
  ],

  vite: {
    css: {
      transformer: 'lightningcss',
      lightningcss: { targets: cssTargets },
    },
    build: {
      cssMinify: 'lightningcss',
    },
  },
});
