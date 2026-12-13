// Builds hungryvivu.com: every page, the grain and gingham images, sitemap.xml, robots.txt, llms.txt and
// site.webmanifest. Run from the repository root:  node tools/build.mjs
// The pictures that need a browser (the share image and the icons) are made by tools/images.mjs.
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, SITE, EMAIL, MAKER, UPDATED, SPEC } from './site.mjs';
import { home, DISHES } from './home.mjs';
import { play, grownUps, support, privacy, terms, notFound } from './pages.mjs';
import { grainPNG } from './grain.mjs';
import { ginghamSVG } from './gingham.mjs';

const out = (rel, data) => { const f = path.join(ROOT, rel); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, data); console.log('wrote', rel, Buffer.byteLength(data)); };

// Images first: the pages hash the stylesheet, not these, but the pages need them in place.
out('assets/img/grain.png', grainPNG());
out('assets/img/gingham.svg', ginghamSVG());

const PAGES = [
  ['index.html', home, '/', '1.0'],
  ['play/index.html', play, '/play/', '0.9'],
  ['grown-ups/index.html', grownUps, '/grown-ups/', '0.8'],
  ['support/index.html', support, '/support/', '0.6'],
  ['privacy/index.html', privacy, '/privacy/', '0.4'],
  ['terms/index.html', terms, '/terms/', '0.3'],
];
for (const [file, make] of PAGES) out(file, make());
out('404.html', notFound());

out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map(([, , p, pr]) => `  <url><loc>${SITE}${p}</loc><lastmod>${UPDATED}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);

out('robots.txt', `# hungryvivu.com: search engines and AI assistants are welcome to read every page.
# The game's sound files and the build tools are not pages, so they stay out of search results.
User-agent: *
Allow: /
Disallow: /audio/
Disallow: /tools/

Sitemap: ${SITE}/sitemap.xml
`);

const skills = SPEC.order.map((id) => {
  const sk = SPEC.skills[id], d = DISHES.find((x) => x.id === id);
  return `- ${sk.name} (${d.name}): ${sk.title}. Levels: ${sk.levels.map((l) => l.name).join('; ')}.`;
}).join('\n');
out('llms.txt', `# Hungry Vivu

> Hungry Vivu is a learning game for kids 4 to 7. A question sits on a card, the answers float on balloons, and a recorded voice reads everything out loud. Pop the right balloon and Vivu, a hungry round creature, eats the answer. It is free to play in any web browser at ${SITE}/play/, with no ads, no accounts, no tracking and no cookies.

Made by ${MAKER}, an independent developer. Contact: ${EMAIL}.

## What it teaches

Seven skills, each a "dish" on Vivu's menu. A skill moves up a level when 8 of the last 10 answers were right on the first try, and down when 4 or fewer were.

${skills}

## How it plays

- A meal is ten questions. Right answers pop and Vivu eats them; the voice says the answer back ("Yes! Seven!").
- A wrong balloon doesn't pop: it floats away and the question is read again. The game never says "wrong", and there is no timer.
- Hints come at 6, 10 and 14 seconds. A right answer on the first try earns a star; stars make Vivu grow through four sizes and buy it hats and glasses (twelve outfits, earned by playing, never sold).
- A grown-up can set a daily bedtime timer; when time is up Vivu sleeps until 5:00 the next morning.
- Progress is stored only in the browser on the device. Nothing is sent anywhere.

## The app

- In the App Store for iPhone and iPad as Hungry Vivu: Kids Math & ABC (https://apps.apple.com/app/id6760089803): plays offline, has a grown-up lock and a progress page. Counting, numbers and letters are free; one $4.99 unlock adds the other four skills for the whole family through Family Sharing. No subscription, no ads, nothing collected.
- Version 2 replaced the earlier virtual pet game; its coin packs and Vivu Premium are no longer sold. Help for the app: ${SITE}/support/#app

## Pages

- [Home](${SITE}/): the game, how it works, the menu of skills, facts for grown-ups
- [Play full screen](${SITE}/play/): the game alone; add ?skill=count, number, sum, take, letter, sound or word to start in a skill
- [For grown-ups](${SITE}/grown-ups/): every skill and level, how a meal plays, progress on this device, the bedtime timer
- [Help](${SITE}/support/): sound, progress, the bedtime timer; the app's grown-ups area, restoring the unlock and refunds
- [Privacy policy](${SITE}/privacy/): no personal information is collected from anyone, children included
- [Terms of use](${SITE}/terms/)
`);

out('site.webmanifest', JSON.stringify({
  name: 'Hungry Vivu', short_name: 'Hungry Vivu', description: 'A learning game for kids 4 to 7: pop the right balloon and Vivu eats the answer.',
  start_url: '/play/', scope: '/', display: 'browser', background_color: '#FFC82E', theme_color: '#FFC82E', lang: 'en',
  icons: [{ src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n');

out('.nojekyll', '');
