// Shared pieces of every page: constants, the kit, the document head, navigation, footer, page heads,
// and the structured data search engines and AI assistants read.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { loadKit } from './kit.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://hungryvivu.com';
export const EMAIL = 'hello@hungryvivu.com';
export const MAKER = 'Mykola Viunyk';
export const UPDATED = '2026-12-26';            // sitemap lastmod and the policies' date
export const UPDATED_TEXT = 'December 26, 2026';
export const APP_URL = 'https://apps.apple.com/app/id6760089803';   // Hungry Vivu: Kids Math & ABC, the App Store product page

export const HV = loadKit();
export const C = HV.C;

// The learning spec, read from the game script itself, so the grown-ups page always lists what the game plays.
export const GAME = (() => {
  const ctx = { console, Math, JSON, Object, Array, String, Number, Boolean, Map, Set, Symbol, Error, RegExp, Date, Promise, parseInt, parseFloat, isFinite, isNaN, setTimeout, clearTimeout, performance };
  ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(readFileSync(path.join(ROOT, 'hungry-vivu-game.js'), 'utf8'), ctx, { filename: 'hungry-vivu-game.js' });
  return ctx.HungryVivuGame;
})();
export const SPEC = GAME.learning.spec;

export const esc = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A file's short content hash, so a changed stylesheet or script is fetched again (GitHub Pages caches 10 minutes).
export const ver = (rel) => createHash('sha256').update(readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 10);

// Put a kit drawing (an <svg> string) inside another SVG at x, y and a given width; the height follows its viewBox.
export function place(svg, x, y, w, attrs = '') {
  const m = svg.match(/^<svg([^>]*)>/);
  if (!m) throw new Error('place(): not an <svg>');
  const vb = m[1].match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
  const h = (w * vb[3]) / vb[2];
  const rest = m[1].replace(/\s(width|height|x|y)="[^"]*"/g, '').replace(/\srole="img"/, '').replace(/\saria-label="[^"]*"/, '').replace(/\saria-hidden="true"/, '');
  return `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rest}${attrs ? ' ' + attrs : ''}>${svg.slice(m[0].length)}`;
}
export const r1 = (n) => Math.round(n * 10) / 10;
export function sizeOf(svg) {
  const vb = svg.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
  return { w: vb[2], h: vb[3], ratio: vb[3] / vb[2] };
}

let uid = 0;
// Vivu peeking over an edge, drawn by the kit. The <svg>'s bottom is the edge.
export function vivu(expression, bodyW, o = {}) {
  const pose = HV.vivuPose(expression, { size: o.size || 3, bodyW });
  const padX = o.padX ?? 130;
  return HV.vivuSVG(pose, { width: (bodyW * (600 + padX * 2)) / 600, padX, uid: 'w' + ++uid, curlInk: o.curlInk, label: o.label });
}

export const wordmark = (width = 196) => HV.wordmarkSVG({ width, decor: true });

// ---------- The document ----------
export function head({ title, description, pathname, image = '/assets/img/og.jpg', imageAlt, noindex, jsonld, css = true, extraHead = '' }) {
  const url = SITE + pathname;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">\n' : `<link rel="canonical" href="${url}">\n`}<meta name="theme-color" content="#FFC82E">
<meta name="color-scheme" content="light">
<meta name="author" content="${MAKER}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${css ? `<link rel="preload" href="/assets/fonts/BagelFatOne-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/Andika-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${ver('assets/site.css')}">
` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="Hungry Vivu">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt || 'Hungry Vivu: a question card, three answer balloons and Vivu peeking up from the bottom, on yellow.')}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}${extraHead}</head>`;
}

const NAV = [['/play/', 'Play'], ['/#menu', 'What Vivu eats'], ['/grown-ups/', 'Grown-ups'], ['/support/', 'Help']];
export function nav(current) {
  const links = NAV.map(([href, text]) => `<li><a href="${href}"${href === current ? ' aria-current="page"' : ''}>${text}</a></li>`).join('');
  return `<nav class="nav" aria-label="Main">
<a class="brand" href="/" aria-label="Hungry Vivu, home">${wordmark(196)}</a>
<ul class="nav-links">${links}</ul>
</nav>`;
}

export function footer() {
  return `<footer class="site-foot">
<div class="foot-vivu" aria-hidden="true">${vivu('rest', 174)}</div>
<div class="wrap">
<div class="foot-row">
<span class="foot-brand">Hungry Vivu</span>
<ul class="foot-links"><li><a href="/play/">Play</a></li><li><a href="/grown-ups/">Grown-ups</a></li><li><a href="/support/">Help</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li></ul>
<a href="mailto:${EMAIL}" style="margin-left: auto">${EMAIL}</a>
</div>
<div class="foot-fine">
<p>© 2026 ${MAKER}. Hungry Vivu is made by an independent developer. No ads, no accounts, no tracking.</p>
<p>Type: Andika and Bagel Fat One, under the SIL Open Font License (<a href="/licenses/Andika-OFL.txt">Andika</a>, <a href="/licenses/BagelFatOne-OFL.txt">Bagel Fat One</a>).</p>
</div>
</div>
</footer>`;
}

// The head of a grown-up page: Sunflower, the navigation, the title, and Vivu peeking over the edge of the Paper below.
export function pageHead({ current, title, lede, expression = 'rest' }) {
  return `<header class="page-head grain">
<div class="wrap">
${nav(current)}
<div class="page-title">
<h1 class="h-page">${title}</h1>
${lede ? `<p class="lede">${lede}</p>` : ''}
</div>
<div class="head-vivu" aria-hidden="true">${vivu(expression, 160)}</div>
</div>
</header>`;
}

export const skip = (target = '#main', text = 'Skip to the content') => `<a class="skip" href="${target}">${text}</a>`;

// Apple's official "Download on the App Store" badge (assets/img/app-store-badge.svg, unaltered, from Apple's
// marketing tools). Apple's rules: it always links to the product page, it is at least 40 px tall on screen,
// and it keeps clear space of a quarter of its height around it.
export const appBadge = (h = 54) => `<a class="app-badge" href="${APP_URL}"><img src="/assets/img/app-store-badge.svg?v=${ver('assets/img/app-store-badge.svg')}" width="${Math.round(h * 119.66407 / 40)}" height="${h}" alt="Download on the App Store"></a>`;

// ---------- Structured data ----------
export const IDS = { site: SITE + '/#website', maker: SITE + '/#maker', game: SITE + '/#game', app: SITE + '/#app' };
export const SKILL_TEACHES = ['Counting to 10', 'Finding numbers from 0 to 20', 'Adding within 10, then 20', 'Taking away within 10, then 20', 'Matching big and little letters', 'First sounds of words', 'Dolch pre-primer and primer sight words'];
export function graphBase() {
  return [
    { '@type': 'WebSite', '@id': IDS.site, url: SITE + '/', name: 'Hungry Vivu', inLanguage: 'en', publisher: { '@id': IDS.maker } },
    { '@type': 'Person', '@id': IDS.maker, name: MAKER, email: 'mailto:' + EMAIL, url: SITE + '/' },
    {
      '@type': ['VideoGame', 'LearningResource'], '@id': IDS.game, name: 'Hungry Vivu', url: SITE + '/play/',
      description: 'A learning game for kids 4 to 7. A question sits on a card, the answers float on balloons, and a recorded voice reads everything out loud. Pop the right balloon and Vivu, a hungry round creature, eats the answer.',
      image: SITE + '/assets/img/og.jpg', inLanguage: 'en', isAccessibleForFree: true,
      gamePlatform: ['Web browser'], playMode: 'SinglePlayer', genre: ['Educational', 'Kids'],
      applicationCategory: 'EducationalApplication', operatingSystem: 'Any (runs in a web browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      audience: { '@type': 'PeopleAudience', suggestedMinAge: 4, suggestedMaxAge: 7 },
      educationalLevel: ['Preschool', 'Kindergarten', 'Grade 1'], learningResourceType: 'Educational game',
      teaches: SKILL_TEACHES, author: { '@id': IDS.maker }, publisher: { '@id': IDS.maker },
    },
    {
      '@type': 'MobileApplication', '@id': IDS.app, name: 'Hungry Vivu: Kids Math & ABC', url: APP_URL, installUrl: APP_URL,
      description: 'The Hungry Vivu learning game for iPhone and iPad: seven skills, a grown-ups area behind a parental gate, works offline. Counting, Numbers and Letters are free; one purchase unlocks the other four.',
      operatingSystem: 'iOS 17 or later, iPadOS 17 or later', applicationCategory: 'EducationalApplication', inLanguage: 'en',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@id': IDS.maker }, publisher: { '@id': IDS.maker },
    },
  ];
}
export function page(pathname, name, description, extra = {}) {
  return { '@type': 'WebPage', '@id': SITE + pathname + '#page', url: SITE + pathname, name, description, isPartOf: { '@id': IDS.site }, inLanguage: 'en', ...extra };
}
export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.flat() });
