/**
 * Saves the latest Instagram posts, with covers and reel videos, for the build to use.
 * See "Instagram feed" in README.md for the token setup.
 *
 * Runs before every `npm run build`. If anything goes wrong it warns and leaves
 * the previously fetched posts alone, so the build carries on with those (or
 * with src/data/instagram-fallback.json). With `--strict` it fails instead.
 */
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';

const API = 'https://graph.facebook.com/v27.0';
const USERNAME = 'haffenfold';
/** The feed shows pages of 5. */
const MAX_POSTS = 15;

const OUT = new URL('../src/assets/instagram-fetched/', import.meta.url);
const TMP = new URL('../src/assets/instagram-fetched.tmp/', import.meta.url);
const FALLBACK = new URL('../src/data/instagram-fallback.json', import.meta.url);

const EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
};

const FIELDS =
  'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp,username';

const token = process.env.INSTAGRAM_TOKEN?.trim();
const strict = process.argv.includes('--strict');

/** The token goes in a header, not the URL, so it can't end up in logs. */
async function api(path, params) {
  const response = await fetch(`${API}/${path}?${new URLSearchParams(params)}`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(20_000),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || body.error) {
    throw new Error(`${path}: ${body.error?.message ?? `HTTP ${response.status}`}`);
  }
  return body;
}

/** Finds the Instagram account through the Facebook Page it is linked to. */
async function findAccountId() {
  if (process.env.INSTAGRAM_USER_ID) return process.env.INSTAGRAM_USER_ID;
  const account = 'instagram_business_account{id,username}';
  // A user token lists its Pages; a Page token is the Page itself.
  const pages = await api('me/accounts', { fields: account, limit: '100' })
    .then((body) => body.data)
    .catch(async () => [await api('me', { fields: account })]);
  const match = pages
    .map((page) => page.instagram_business_account)
    .find((ig) => ig?.username === USERNAME);
  if (!match) throw new Error(`No Facebook Page linked to @${USERNAME} is visible to this token`);
  return match.id;
}

/** Image to show for a post: the photo, a reel's cover or a carousel's first slide. */
function coverUrl(media) {
  const first = media.children?.data?.[0];
  // A video's media_url is the video file, so only its thumbnail will do.
  const pick = (m) => m && (m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url);
  return (media.media_type === 'CAROUSEL_ALBUM' && pick(first)) || pick(media);
}

const shortcode = (permalink) => new URL(permalink).pathname.split('/').filter(Boolean).at(-1);

/** The other account on a collab post, if there is one. */
async function findPartner(media) {
  if (media.username && media.username !== USERNAME) return media.username;
  try {
    const { data } = await api(`${media.id}/collaborators`, { fields: 'username,invite_status' });
    return data.find((c) => c.invite_status === 'Accepted')?.username;
  } catch (error) {
    warn(`No collab info for ${media.permalink} (${message(error)})`);
  }
}

/**
 * The API drops every "@" from captions published by other accounts. Puts it
 * back on the two handles we know: ours and theirs.
 */
function cleanCaption({ caption = '', username }) {
  if (username === USERNAME || caption.includes('@')) return caption;
  return [USERNAME, username].reduce((text, handle) => {
    const name = handle.replaceAll('.', '\\.');
    return text.replace(new RegExp(`(?<![\\w#.])${name}(?!\\w|\\.\\w)`, 'g'), `@${handle}`);
  }, caption);
}

/** Same form as the hand-written ones: "Reel with X, May 1, 2026: start of caption". */
function describe({ kind, author, date, caption }) {
  const day = new Date(date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
  const intro = `${kind === 'reel' ? 'Reel' : 'Post'}${author ? ` with @${author}` : ''}, ${day}`;
  const line =
    caption
      .split('\n')
      .find((l) => /\p{L}/u.test(l))
      ?.trim() ?? '';
  const short = line.length > 100 ? `${line.slice(0, 100).replace(/\s+\S*$/, '')}…` : line;
  return short ? `${intro}: ${short}` : intro;
}

async function download(url, name) {
  const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  const type = response.headers.get('content-type')?.split(';')[0] ?? '';
  const extension = EXTENSIONS[type];
  if (!response.ok || !extension) {
    throw new Error(`Download for ${name}: HTTP ${response.status} ${type}`);
  }
  const file = `${name}.${extension}`;
  await writeFile(new URL(file, TMP), Buffer.from(await response.arrayBuffer()));
  return file;
}

/**
 * Saves a reel's video. Instagram gives no file for reels with licensed music,
 * and the feed works without one, so a missing video never fails the fetch.
 */
async function downloadVideo(media, name) {
  if (media.media_product_type !== 'REELS' || !media.media_url) return;
  try {
    return await download(media.media_url, name);
  } catch (error) {
    warn(`No video for ${media.permalink} (${message(error)})`);
  }
}

async function fetchPosts() {
  const id = await findAccountId();
  const [own, collabs] = await Promise.all([
    api(`${id}/media`, {
      fields: `${FIELDS},alt_text,is_shared_to_feed,children{media_type,media_url,thumbnail_url}`,
      // Extra, to still fill the feed once the trial reels are left out.
      limit: '50',
    }),
    // Collab posts that another account published.
    api(`${id}/collaborative_media`, { fields: FIELDS, limit: String(MAX_POSTS) }),
  ]);

  const byPermalink = new Map(
    [...own.data, ...collabs.data].map((media) => [media.permalink, media]),
  );
  const latest = [...byPermalink.values()]
    // Trial reels are the ones not shared to the main feed. Photos don't have this field.
    .filter((media) => media.is_shared_to_feed !== false && media.permalink && coverUrl(media))
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .slice(0, MAX_POSTS);
  if (!latest.length) throw new Error('The API returned no posts');

  const known = JSON.parse(await readFile(FALLBACK, 'utf8'));
  const writtenAlts = new Map(known.map((post) => [shortcode(post.href), post.alt]));

  await rm(TMP, { recursive: true, force: true });
  await mkdir(TMP, { recursive: true });

  const posts = await Promise.all(
    latest.map(async (media) => {
      const code = shortcode(media.permalink) ?? media.id;
      const post = {
        href: media.permalink,
        kind: media.media_product_type === 'REELS' ? 'reel' : 'post',
        date: new Date(media.timestamp).toISOString().slice(0, 10),
        author: await findPartner(media),
        caption: cleanCaption(media),
      };
      return {
        ...post,
        image: await download(coverUrl(media), code),
        video: await downloadVideo(media, code),
        alt: media.alt_text || writtenAlts.get(code) || describe(post),
      };
    }),
  );

  // Swap the folder in only once everything has been saved.
  await writeFile(new URL('posts.json', TMP), JSON.stringify(posts, null, 2));
  await rm(OUT, { recursive: true, force: true });
  await rename(TMP, OUT);
  console.log(`[instagram] Saved ${posts.length} posts, latest from ${posts[0]?.date}`);
}

const message = (error) => (error instanceof Error ? error.message : String(error));

/** Shows up as an annotation on the run in GitHub Actions. */
const warn = (text) =>
  console.warn(process.env.GITHUB_ACTIONS ? `::warning::${text}` : `[instagram] ${text}`);

try {
  if (!token) throw new Error('INSTAGRAM_TOKEN is not set');
  await fetchPosts();
} catch (error) {
  await rm(TMP, { recursive: true, force: true });
  warn(`Posts not updated: ${message(error)}`);
  if (strict) process.exitCode = 1;
}
