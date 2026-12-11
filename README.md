# Haffenfold Website

[haffenfold.com](https://haffenfold.com/)

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## Develop

```sh
nvm use        # Node 24, see .nvmrc
npm install
npm run dev    # http://127.0.0.1:4321
```

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Dev server with hot reload          |
| `npm run build`     | Production build to `dist/`         |
| `npm run preview`   | Serve the production build          |
| `npm run instagram` | Fetch the latest Instagram posts    |
| `npm run check`     | Type-check `.astro` and `.ts` files |
| `npm run format`    | Format with Prettier                |

## Where things live

- `src/data/site.ts` holds links, releases, embeds and the analytics token
- `src/data/instagram-fallback.json` holds the Instagram posts shown when none have been fetched
- `src/styles/tokens.css` holds the design tokens (color, type, spacing, motion)
- `src/components/` holds the page sections
- `src/assets/images/` holds images that get optimized at build time
- `public/` holds files served as-is (favicons, `CNAME`, manifest)

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to Pages.
Pull requests run `.github/workflows/ci.yml` (formatting, type check, build).
It also runs every 6 hours to pick up new Instagram posts.

## Instagram feed

`scripts/fetch-instagram.mjs` runs before every build. It saves the newest 15 posts with their covers and reel videos, including
collabs published by other accounts but not trial reels, in `src/assets/instagram-fetched/` (not in git).
`npm run dev` doesn't fetch, so run `npm run instagram` to update the posts locally.

If the fetch fails, the build uses the posts from the last good fetch, or `src/data/instagram-fallback.json` if
there are none. Scheduled runs stop instead, so the live site stays as it is and the run shows as failed on GitHub.

Reels play on the site when Instagram provides the video file. It doesn't for reels with licensed music, which link to
Instagram instead.

Alt text comes from the post's alt text on Instagram if it has one, then from `instagram-fallback.json`, then from
the start of the caption.

### Token setup

The feed uses the Instagram API with Facebook Login. Menu names are from December 2026.

1. In the Instagram app, check that @haffenfold is linked to its Facebook Page (Edit profile > Page).
2. In [Meta Business settings](https://business.facebook.com/settings), check that the Page and the Instagram account
   are both listed under Accounts. Add them if not.
3. At [developers.facebook.com](https://developers.facebook.com/apps), create an app in that business portfolio with the
   Instagram use case (under Content management). Open Customize > API setup with Facebook login and select
   "Add required content permissions". Meta calls this setup legacy, but its docs list captions and collab partners
   only there. App Review isn't needed for your own account.
4. In Business settings > Users > System users, add a system user and assign it the Page and the Instagram account
   (Insights) and the app (Develop app).
5. Select Generate token on the system user. Pick the app, set the expiration to Never, and tick only `instagram_basic`,
   `pages_show_list` and `pages_read_engagement`.
6. Save the token in both places, and nowhere else:
   - GitHub: repo Settings > Secrets and variables > Actions > New repository secret, named `INSTAGRAM_TOKEN`
   - Locally: copy `.env.example` to `.env` and fill in `INSTAGRAM_TOKEN`
7. Run `npm run instagram`. It should say how many posts it saved.

If Meta won't generate a system user token, a long-lived Page token works with the same setup.
If the token ever stops working, the scheduled runs fail: generate a new one and replace it in both places.
