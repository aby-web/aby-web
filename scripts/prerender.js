/*
 * Build-time pre-rendering.
 *
 * The site is a React app. Left alone, every address returns the same nearly
 * empty HTML file and the browser builds the page with JavaScript — so
 * crawlers that don't run JavaScript (ChatGPT, Claude, Perplexity, WhatsApp
 * link previews) see no content at all.
 *
 * This script runs after the two Vite builds (see "build" in package.json):
 *
 *   vite build                              → dist/        the site itself
 *   vite build --ssr src/entry-server.jsx   → dist-ssr/    a Node version of the
 *                                                          pages (not published)
 *   node scripts/prerender.js               → writes each public page's full
 *                                             HTML into dist/<path>/index.html
 *
 * Which pages are pre-rendered, and their titles and descriptions, is decided
 * in ONE place: src/data/pages.js. Private pages (prerender: false there) are
 * not rendered; they are served dist/shell.html, an empty noindex page that
 * builds itself in the browser exactly as the whole site used to.
 *
 * Events are the one thing fetched at build time. They come from the public
 * `events` table through the same code, the same public (anon) key and the
 * same columns the browser uses — nothing that isn't already on the site.
 * Each event also gets its own page at /events/<slug>.
 *
 * The build fails, leaving the current live site up, if the events can't be
 * fetched or come back empty, or if a page comes out empty, without exactly
 * one <title>, or containing anything key-like.
 */

/* global process */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');

const { render, prepare, pageFileFor, pages, SITE, londonToday, fetchEvents, eventPath, llmsText, EVENT_BOOKINGS_OPENED, EVENT_EXTRAS } =
  await import(pathToFileURL(join(ROOT, 'dist-ssr', 'entry-server.js')).href);

// Each page's code is its own chunk; load them all before rendering.
await prepare();

// Vite's manifest maps a source file to its built chunk and the chunks it
// imports. Used to preload a page's own code alongside the main script, so
// the browser fetches both at once instead of one after the other.
const MANIFEST_DIR = join(DIST, '.vite');
const manifest = JSON.parse(readFileSync(join(MANIFEST_DIR, 'manifest.json'), 'utf8'));
function chunksFor(sourceFile, seen = new Set()) {
  const entry = manifest[sourceFile];
  if (!entry || seen.has(sourceFile)) return seen;
  seen.add(sourceFile);
  for (const dep of entry.imports || []) chunksFor(dep, seen);
  return seen;
}
const mainEntry = Object.keys(manifest).find((k) => manifest[k].isEntry);
const mainChunks = chunksFor(mainEntry);
// <link rel="modulepreload"> tags for a page's chunks that the main script
// doesn't already bring in.
function preloadTags(path) {
  const file = pageFileFor(path);
  if (!manifest[file]) fail(`no built chunk found for ${file} (${path})`);
  return [...chunksFor(file)]
    .filter((k) => !mainChunks.has(k))
    .map((k) => `<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`);
}

const fail = (msg) => {
  console.error(`\n✗ prerender failed: ${msg}\n`);
  process.exit(1);
};

// The Vite-built page: fonts, analytics, stylesheet and script tags, and an
// empty <div id="root">.
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
if (!template.includes('<div id="root"></div>')) fail('dist/index.html has no empty <div id="root">');

// Private pages must be in the analytics snippet's "don't count" list (index.html).
for (const p of pages.filter((page) => !page.prerender)) {
  if (!template.includes(`'${p.path}'`) || !template.includes('var privatePaths')) {
    fail(`${p.path} is private but is not in the privatePaths list in index.html, so Google Analytics would count it`);
  }
}

// Template with its default <title> and description removed; each
// pre-rendered page brings its own.
const bare = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta\s+name="description"[^>]*>\s*/i, '');

// ── 1. The shell for private pages ──────────────────────────────────────────
// Served (via the rewrite in vercel.json) for /admin, /onboard, /cv, /story
// and the gated guides. Never indexed. Any other address without a file gets
// dist/404.html, the pre-rendered "page not found" page, with a 404 status.
writeFileSync(
  join(DIST, 'shell.html'),
  template.replace(/<\/head>/i, '  <meta name="robots" content="noindex, nofollow" />\n  </head>'),
  'utf8'
);

// ── 2. Pre-render the public pages ──────────────────────────────────────────
// React puts the head tags a page renders at the very front of its output.
const HEAD_TAG = /^(?:<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>)/;

function splitHead(html) {
  const tags = [];
  let rest = html;
  for (let m = rest.match(HEAD_TAG); m; m = rest.match(HEAD_TAG)) {
    tags.push(m[0]);
    rest = rest.slice(m[0].length);
  }
  return { tags, body: rest };
}

const words = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

// The date the pages were built for. The browser starts from this date so its
// first render matches the built HTML (see src/lib/useToday.js).
const buildDate = londonToday();

// ── 2a. Events ──────────────────────────────────────────────────────────────
// Never publish an empty events list: if the fetch fails or returns nothing,
// stop here. Vercel then keeps the current live site.
let events;
try {
  events = await fetchEvents();
} catch (error) {
  fail(`could not fetch events from Supabase: ${error?.message || error}`);
}
if (!Array.isArray(events) || events.length === 0) fail('the events fetch returned no events');
for (const e of events) {
  if (!e.slug || !/^[a-z0-9-]+$/.test(e.slug)) fail(`event "${e.title}" has no valid slug`);
  if (!e.title || !/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) fail(`event "${e.slug}" is missing its title or date`);
}

// Data handed to the browser inside a <script> must not be able to close the
// tag or start markup, whatever text an event contains.
const inlineJson = (value) =>
  JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

// ── 2b. Render ──────────────────────────────────────────────────────────────
// Written this way so this file doesn't contain the old spelling itself.
const OLD_APP_NAME = new RegExp('yo' + 'gami', 'i');
const report = [];

// page: { path, index, file?, events? }
function writePage(page) {
  const { tags, body } = splitHead(render(page.path, { events: page.events ?? null }));

  const titles = tags.filter((t) => t.startsWith('<title'));
  if (titles.length !== 1) fail(`${page.path} rendered ${titles.length} <title> tags (expected 1)`);
  const wordCount = words(body);
  if (wordCount < 15) fail(`${page.path} rendered only ${wordCount} words`);
  const h1s = (body.match(/<h1\b/g) || []).length;
  if (h1s !== 1) fail(`${page.path} has ${h1s} <h1> headings (expected 1)`);
  if (!page.index !== tags.some((t) => /name="robots"[^>]*noindex/.test(t))) {
    fail(`${page.path}: robots tag does not match its "index" flag`);
  }

  // The markers let src/main.jsx remove these tags if it ever has to rebuild
  // the page from scratch instead of taking over this HTML.
  const head = [
    '<!--prerender-head-->',
    `<script>window.__PRERENDER_DATE__=${JSON.stringify(buildDate)}</script>`,
    ...(page.events ? [`<script>window.__EVENTS__=${inlineJson(page.events)}</script>`] : []),
    ...preloadTags(page.path),
    ...tags,
    '<!--/prerender-head-->',
  ].join('\n    ');

  const html = bare
    .replace(/<\/head>/i, () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${page.path}">${body}</div>`);

  // Nothing key-like may ever reach the published HTML. (The site's public
  // Supabase key lives in the JavaScript bundle, as it always has; it has no
  // business in a page. Service keys and tokens are never available here.)
  if (/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}|sb_secret_|sbp_[a-z0-9]{20,}|service_role/i.test(html)) {
    fail(`${page.path} contains something that looks like a key or token`);
  }

  // The app is called Yorigam. Its old name must never reach a page.
  if (OLD_APP_NAME.test(html)) fail(`${page.path} mentions the app's old name; it is called Yorigam`);

  const outFile = page.file
    ? join(DIST, page.file)
    : page.path === '/' ? join(DIST, 'index.html') : join(DIST, page.path, 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');

  const jsonLd = (body.match(/application\/ld\+json/g) || []).length;
  report.push({ path: page.path, words: wordCount, jsonLd, index: page.index });
}

for (const page of pages.filter((p) => p.prerender)) {
  // The Events page and the homepage (its "Coming up" list) are built with the full list.
  writePage(page.path === '/events' || page.path === '/' ? { ...page, events } : page);
}

// One page per event, built with just that event. An event with its own full
// page (EVENT_EXTRAS[slug].page, e.g. the Norfolk retreat) gets none: its
// /events/<slug> address redirects to that page (vercel.json).
const ownPage = (e) => !!EVENT_EXTRAS[e.slug]?.page;
for (const event of events.filter((e) => !ownPage(e))) {
  writePage({ path: eventPath(event), index: true, events: [event] });
}

// ── 3. sitemap.xml and llms.txt ─────────────────────────────────────────────
// The sitemap lists every public, indexable page: the ones marked `sitemap`
// in src/data/pages.js (with the date their content last changed) and every
// event page. Events have no "last changed" date, so none is claimed.
// The manifest is a build tool's file, not part of the site.
rmSync(MANIFEST_DIR, { recursive: true, force: true });

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sitemapEntries = [
  ...pages
    .filter((p) => p.sitemap && p.index && p.prerender)
    .map((p) => ({ loc: p.path === '/' ? `${SITE}/` : `${SITE}${p.path}`, lastmod: p.updated })),
  ...events.filter((e) => !ownPage(e)).map((e) => ({ loc: `${SITE}${eventPath(e)}` })),
];
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapEntries
    .map((u) => `  <url>\n    <loc>${xml(u.loc)}</loc>\n${u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : ''}  </url>\n`)
    .join('') +
  '</urlset>\n';
writeFileSync(join(DIST, 'sitemap.xml'), sitemap, 'utf8');

const llms = llmsText({ events, today: buildDate });
if (OLD_APP_NAME.test(llms) || OLD_APP_NAME.test(sitemap)) fail("llms.txt or sitemap.xml mentions the app's old name");
writeFileSync(join(DIST, 'llms.txt'), llms, 'utf8');

for (const r of report) {
  console.log(
    `  prerendered ${r.path.padEnd(20)} ${String(r.words).padStart(5)} words  ${r.jsonLd} JSON-LD${r.index ? '' : '  (noindex)'}`
  );
}
// Search Console asks for a price and a bookings-opened date on every event
// that can still be booked. Neither stops the build; both are for Ammar to add.
for (const e of events.filter((e) => e.date >= buildDate && e.booking_link)) {
  if (e.price === null || e.price === undefined) {
    console.warn(`  ⚠ warning     ${eventPath(e)} has a booking link but no price (add one in /admin > Events)`);
  }
  if (!EVENT_BOOKINGS_OPENED[e.slug]) {
    console.warn(`  ⚠ warning     ${eventPath(e)} has no bookings-opened date (src/data/bookingsOpened.js)`);
  }
}
const skipped = pages.filter((p) => !p.prerender).map((p) => p.path);
console.log(`  shell only  ${skipped.join(' ')}`);
console.log(`  wrote       sitemap.xml (${sitemapEntries.length} addresses), llms.txt (${words(llms)} words)`);
console.log(`✓ pre-render complete (${report.length} pages, ${events.length} events, built for ${buildDate})`);

// The Supabase client created when the pages were loaded can keep Node alive.
process.exit(0);
