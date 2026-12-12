// The home page: the board "B2 home (page)" from round 2, built in the locked round 3 look with the kit.
// The hero holds the real game; the menu's dishes open it in a skill; the app is "coming soon".
import { HV, C, esc, head, nav, footer, skip, vivu, place, sizeOf, graph, graphBase, page, IDS, EMAIL, ver } from './site.mjs';

const DAY = { sky: '#7CC4FF', light: '#CBE8FF', deep: '#55ACF2' };
let panels = 0;

// A comic panel: a hand-cut frame (no two edges parallel), the Day sky, and what happens in it.
function panel({ w, h, frame, label, body }) {
  const id = 'panel' + ++panels;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<defs><clipPath id="${id}"><path d="${frame}"/></clipPath></defs>
<g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${DAY.sky}"/>${body}</g>
<path d="${frame}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
</svg>`;
}

function comic() {
  // 1. Vivu asks (520 x 330)
  const ask = vivu('ask', 236);
  const askW = 236 * 860 / 600, askH = askW * sizeOf(ask).ratio;
  const p1 = panel({
    w: 520, h: 330, frame: 'M9 10L513 5L516 321L5 326Z', label: 'Vivu asks: what is 3 plus 4?',
    body:
      place(HV.cloudSVG(0, 'day', 130), 392, 150, 130) +
      place(HV.cloudSVG(2, 'day', 112), -30, 196, 112) +
      place(ask, (520 - askW) / 2, 330 - askH, askW) +
      // the speech bubble, its white printed off its ink line
      `<g transform="translate(-3 -2)"><path d="M58 40Q58 24 74 24H446Q462 24 462 40V112Q462 128 446 128H292L262 164L266 128H74Q58 128 58 112Z" fill="${C.white}"/></g>` +
      `<path d="M58 40Q58 24 74 24H446Q462 24 462 40V112Q462 128 446 128H292L262 164L266 128H74Q58 128 58 112Z" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>` +
      `<text x="260" y="90" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="40" fill="${C.ink}">What is 3 plus 4?</text>` +
      `<path d="M472 34L488 22M476 62L496 60M44 40L30 28M40 70L22 72" stroke="${C.ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  });
  // 2. You pop (420 x 330)
  const burst = `<svg viewBox="-20 -30 240 250">${HV.burstInner(C.sunflower)}${HV.shredsInner(C.pool)}</svg>`;
  const wrong = HV.balloonSVG({ color: 'grape', label: '6', width: 64, variant: 1, state: 'wrong' });
  const p2 = panel({
    w: 420, h: 330, frame: 'M6 7L414 13L410 323L11 318Z', label: 'A finger pops the balloon with the 7. The balloon with the 6 floats away.',
    body:
      place(HV.cloudSVG(1, 'day', 110), 300, 236, 110) +
      `<g transform="rotate(-16 60 90)">${place(wrong, 4, 6, 112)}</g>` +
      place(burst, 74, 46, 236) +
      `<g transform="rotate(-8 188 150)">${place(HV.answerSVG(7, 96), 142, 86, 92)}</g>` +
      `<g transform="rotate(8 330 60)">${place(HV.soundWordSVG('POP!', { size: 46 }), 262, 18, 150)}</g>` +
      // a finger (people are Paper), its fill printed off the line
      `<g transform="rotate(-36 318 262)"><rect x="295" y="166" width="48" height="170" rx="24" fill="${C.paper}" transform="translate(-3 -2)"/><rect x="295" y="166" width="48" height="170" rx="24" fill="none" stroke="${C.ink}" stroke-width="5"/><path d="M306 184Q319 172 332 184V198Q319 206 306 198Z" fill="${C.white}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M305 240Q319 246 333 240M305 255Q319 261 333 255" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>` +
      `<path d="M246 150L264 140M252 166L272 166" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`,
  });
  // 3. Vivu munches (380 x 330)
  const chomp = vivu('chomp', 236);
  const chW = 236 * 860 / 600, chH = chW * sizeOf(chomp).ratio;
  const p3 = panel({
    w: 380, h: 330, frame: 'M10 6L372 11L375 321L7 325Z', label: 'Vivu munches: nom nom. Six of ten gumdrops are full.',
    body:
      place(HV.cloudSVG(2, 'day', 96), 6, 150, 96) +
      place(HV.gumdropsSVG(6, { height: 28, justNow: 5 }), 26, 26, 214) +
      `<g transform="rotate(-7 250 120)">${place(HV.html.SoundWord({ word: 'nom nom', size: 44, sky: 'day' }), 128, 92, 230)}</g>` +
      place(chomp, (380 - chW) / 2, 330 - chH, chW),
  });
  const fig = (svg, title, text) => `<li><figure>${svg}<figcaption><strong>${title}</strong><span>${text}</span></figcaption></figure></li>`;
  return `<ol class="comic">
${fig(p1, 'Vivu asks.', 'Out loud, so kids who can’t read yet can play on their own.')}
${fig(p2, 'You pop.', 'Wrong balloons don’t pop. They float off, and Vivu asks again.')}
${fig(p3, 'Vivu munches.', 'Ten bites make a full meal. Stars for first tries help Vivu grow.')}
</ol>`;
}

export const DISHES = [
  { group: 'Numbers', id: 'count', name: 'Counting crunch', sample: '1 2 3', skill: 'Counting', what: 'Count the apples in a ten-frame, up to 10.' },
  { group: 'Numbers', id: 'number', name: 'Number noodles', sample: '14', skill: 'Numbers', what: 'Hear a number and find it, up to 20.' },
  { group: 'Numbers', id: 'sum', name: 'Adding pie', sample: '2 + 3', skill: 'Adding', what: 'Sums to 10 with dots to count, then to 20.' },
  { group: 'Numbers', id: 'take', name: 'Take-away tacos', sample: '5 − 2', skill: 'Taking away', what: 'Take away within 10 with dots, then within 20.' },
  { group: 'Letters', id: 'letter', name: 'Letter soup', sample: 'B b', skill: 'Letters', what: 'Match big letters to little ones.' },
  { group: 'Letters', id: 'sound', name: 'First-sound fruit', sample: 'd', skill: 'First sounds', what: 'See a picture, hear its word, find its first letter.' },
  { group: 'Letters', id: 'word', name: 'Sight-word sandwich', sample: 'the', skill: 'Words', what: 'Find the first words kids learn to read.' },
];

function menu() {
  const dish = (d) => `<li><a class="dish" href="/play/?skill=${d.id}"><span class="dish-line"><span class="dish-name">${d.name}</span><span class="leader" aria-hidden="true"></span><span class="dish-sample">${d.sample}</span></span><span class="dish-what"><b>${d.skill}.</b> ${d.what}</span></a></li>`;
  const group = (g) => `<h3 class="menu-group">${g}</h3>\n<ul class="dishes">${DISHES.filter((d) => d.group === g).map(dish).join('')}</ul>`;
  const cutlery = `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M20 6V30Q20 40 28 42V66M14 6V26M26 6V26" stroke="${C.ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M64 66V40Q54 34 56 18Q58 6 66 6Q74 6 76 18Q78 34 68 40" fill="${C.sunflower}" transform="translate(-3 -2)"/><path d="M64 66V40Q54 34 56 18Q58 6 66 6Q74 6 76 18Q78 34 68 40" stroke="${C.ink}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `<section id="menu" class="section tablecloth grain" aria-labelledby="menu-title">
<div class="wrap">
<div class="menu-card">
<div class="menu-top"><h2 class="h-section" id="menu-title">Vivu’s menu</h2>${cutlery}</div>
<p>Served in meals of ten bites. Levels go up after a run of right answers. Tap a dish to play it.</p>
${group('Numbers')}
${group('Letters')}
<p class="menu-foot">Every dish is free to play here. In the app, coming soon to iPhone and iPad, counting, numbers and letters stay free, and one $4.99 unlock serves the other four to the whole family.</p>
</div>
</div>
</section>`;
}

function grownUps() {
  const zero = (label) => `<div class="facts-row zero"><strong>${label}</strong><strong>0</strong></div>`;
  const yes = (label) => `<div class="facts-row"><span>${label}</span><strong>Yes</strong></div>`;
  const tag = `<svg class="tag" viewBox="0 0 300 200" role="img" aria-label="$4.99 once, for everything, in the app">
<path d="M81 132C75 108 64 88 48 70" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
<g transform="rotate(-9 150 120)"><path d="M70 66H262Q272 66 272 76V170Q272 180 262 180H70L36 123Z" fill="${C.sunflower}" transform="translate(-5 -4)"/><path d="M70 66H262Q272 66 272 76V170Q272 180 262 180H70L36 123Z" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><circle cx="74" cy="123" r="9" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/><text x="176" y="134" text-anchor="middle" font-family="Bagel Fat One, sans-serif" font-size="54" fill="${C.ink}">$4.99</text><text x="176" y="164" text-anchor="middle" font-family="Andika, sans-serif" font-weight="700" font-size="19" fill="${C.ink}">once, for everything</text></g>
<path d="M75 135C64 112 58 90 48 70" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="48" cy="70" r="4" fill="${C.ink}"/>
<path d="M48 70C40 52 18 54 16 34C14 18 30 10 42 18" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;
  return `<section id="grown-ups" class="section" aria-labelledby="grown-ups-title">
<div class="wrap grownups-grid">
<div>
<h2 class="h-section" id="grown-ups-title">For the grown-up holding the phone</h2>
<div class="facts" role="group" aria-label="Grown-up Facts">
<div class="facts-title">Grown-up Facts</div>
<div class="facts-row top"><span>Serving size</span><strong>1 meal, 10 questions</strong></div>
<div class="facts-row thick"><span>Meals per day</span><strong>You decide</strong></div>
<div class="facts-sub">Amount per meal</div>
${['Ads', 'Tracking', 'Accounts to make', 'Nagging to buy', 'Scolding for wrong answers'].map(zero).join('\n')}
<div class="facts-bar"></div>
${['Voice that reads it all', 'Hints when stuck', 'Bedtime timer', 'Free to play here'].map(yes).join('\n')}
<p class="facts-foot">Progress stays in this browser. Nothing is sent anywhere. Set the bedtime timer on the <a href="/grown-ups/#bedtime">grown-ups page</a>.</p>
</div>
</div>
<div class="app-side">
${tag}
${HV.html.Note({ title: 'Coming soon to iPhone and iPad.', text: 'In the app, counting, numbers and letters stay free. One $4.99 unlock serves every other dish to the whole family. No subscription, no ads.', width: 360 })}
<a class="btn btn-quiet" href="/grown-ups/">Grown-up guide</a>
</div>
</div>
</section>`;
}

export function home() {
  const title = 'Hungry Vivu: a free learning game for kids 4 to 7';
  const description = 'Pop the right balloon and Vivu eats the answer. Counting, numbers, adding, taking away, letters, first sounds and sight words, read out loud. Free to play, no ads, no sign-up.';
  const jsonld = graph(graphBase(), page('/', title, description, { about: { '@id': IDS.game }, primaryImageOfPage: 'https://hungryvivu.com/assets/img/og.jpg' }));
  const play = `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M10 6L25 16L10 26Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
  const waiting = vivu('rest', 260);
  return `${head({ title, description, pathname: '/', jsonld })}
<body>
${skip('#game', 'Skip to the game')}
<header class="hero grain" id="top">
<div class="hero-scenery" aria-hidden="true">
<div style="left: 39%; top: 92px">${HV.cloudSVG(0, 'morning', 150)}</div>
<div style="left: -36px; bottom: 150px">${HV.cloudSVG(1, 'morning', 128)}</div>
<div style="right: -30px; top: 120px">${HV.cloudSVG(2, 'morning', 120, true)}</div>
</div>
<div class="wrap">
${nav('/')}
<div class="hero-grid">
<div class="hero-copy">
<h1 class="display">Vivu only eats right answers.</h1>
<p class="lede">A popping, munching learning game for kids 4 to 7. Counting, adding, letters, first sounds and sight words, all read out loud. Play it free, right here.</p>
<div class="cta-row"><a class="btn" href="/play/">${play}Play now</a><span class="soon">Coming soon to iPhone and iPad</span></div>
<ul class="stickers"><li>No ads</li><li>Nothing tracked</li><li>Ages 4 to 7</li></ul>
</div>
<section class="hero-game" id="game" aria-label="Hungry Vivu, the game: pick a dish, then pop the balloon with the right answer">
<div class="game-frame">
<div class="game-host" id="vivu-game">
<div class="game-wait">${waiting}</div>
<p class="game-note"><noscript>Hungry Vivu needs JavaScript to play. Turn it on and reload the page.</noscript></p>
</div>
</div>
</section>
</div>
</div>
</header>
<main id="main">
<section id="how" class="section" aria-labelledby="how-title">
<div class="wrap">
<div class="section-head"><h2 class="h-section" id="how-title">How Vivu eats</h2></div>
${comic()}
</div>
</section>
${menu()}
${grownUps()}
</main>
${footer()}
<script src="/assets/site.js?v=${ver('assets/site.js')}"></script>
<script src="/hungry-vivu-game.js" data-cfasync="false"></script>
<script>HVSite.mount('#vivu-game', { choices: 'level' });</script>
</body>
</html>
`;
}
