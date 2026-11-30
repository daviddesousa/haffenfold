# Haffenfold Website

[haffenfold.com](https://haffenfold.com/)

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## Develop

```sh
nvm use        # Node 24, see .nvmrc
npm install
npm run dev    # http://127.0.0.1:4321
```

| Script            | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server with hot reload          |
| `npm run build`   | Production build to `dist/`         |
| `npm run preview` | Serve the production build          |
| `npm run check`   | Type-check `.astro` and `.ts` files |
| `npm run format`  | Format with Prettier                |

## Where things live

- `src/data/site.ts` holds links, releases, embeds and the analytics token
- `src/styles/tokens.css` holds the design tokens (color, type, spacing, motion)
- `src/components/` holds the page sections
- `src/assets/images/` holds images that get optimized at build time
- `public/` holds files served as-is (favicons, `CNAME`, manifest)

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to Pages.
Pull requests run `.github/workflows/ci.yml` (formatting, type check, build).
