// The other pages: play (full screen), grown-ups, help, privacy, terms, and the 404.
import { HV, C, SPEC, esc, head, footer, pageHead, skip, vivu, graph, graphBase, page, IDS, EMAIL, MAKER, UPDATED_TEXT, ver, SITE } from './site.mjs';

const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const scripts = (inline = '') => `<script src="/assets/site.js?v=${ver('assets/site.js')}"></script>
<script src="/hungry-vivu-game.js" data-cfasync="false"></script>
${inline ? `<script>${inline}</script>\n` : ''}`;

// ---------- /play/: the game, full screen ----------
export function play() {
  const title = 'Play Hungry Vivu, a free learning game for kids 4 to 7';
  const description = 'Play Hungry Vivu full screen. Pick a dish from Vivu’s menu, then pop the balloon with the right answer. Counting, adding, letters, first sounds and sight words. Free, no ads, no sign-up.';
  const jsonld = graph(graphBase(), page('/play/', title, description, { about: { '@id': IDS.game } }));
  const css = `<style>
html,body{margin:0;height:100%;background:#FFC82E;overflow:hidden;overscroll-behavior:none}
body{font:700 18px/1.4 system-ui,sans-serif;color:#1D1530}
#vivu-play{position:fixed;inset:0;height:100dvh;touch-action:none}
.play-wait{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;line-height:0}
.play-wait svg{width:min(70vw,330px);height:auto}
.play-note{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:min(86vw,360px);margin:0;text-align:center}
.play-note a{color:#1D1530}
</style>
`;
  return `${head({ title, description, pathname: '/play/', jsonld, css: false, extraHead: css })}
<body>
<main id="vivu-play" aria-label="Hungry Vivu, the game">
<div class="play-wait" aria-hidden="true">${vivu('rest', 230)}</div>
<p class="play-note"><noscript>Hungry Vivu needs JavaScript to play. Turn it on and reload the page, or go back to <a href="/">hungryvivu.com</a>.</noscript></p>
</main>
${scripts(`HVSite.mount('#vivu-play', { skill: HVSite.skillFromURL() });`)}</body>
</html>
`;
}

// ---------- /grown-ups/ ----------
const TILE_WORD = { word: 'the' };   // the menu tile's own word is "play", which reads as a button on a page
function skillCard(id) {
  const sk = SPEC.skills[id];
  const tile = HV.html.QuestionCard({ ...sk.menu, ...(id === 'word' ? TILE_WORD : {}), speaker: false, width: 250, tilt: id === 'number' || id === 'take' || id === 'sound' ? 1.5 : -1.5 });
  const levels = sk.levels.map((l) => `<li>${esc(l.name)}${l.choices === 4 ? ', four balloons' : ''}</li>`).join('');
  return `<li class="skill">
<a class="skill-tile" href="/play/?skill=${id}" tabindex="-1" aria-hidden="true">${tile}</a>
<div>
<h3>${esc(sk.name)}</h3>
<p>${esc(sk.title)}. ${SKILL_TEXT[id]}</p>
<ol>${levels}</ol>
<a class="play-link" href="/play/?skill=${id}">Play ${esc(sk.name.toLowerCase())}</a>
</div>
</li>`;
}
const SKILL_TEXT = {
  count: 'Apples sit in a ten-frame; pop the number that says how many.',
  number: 'The voice says a number; find it on a balloon. Later levels are heard only.',
  sum: 'Dots under each number make the sum something to count, until the numbers stand alone.',
  take: 'The dots that are taken away are drawn inside the whole, until the numbers stand alone.',
  letter: 'A big letter on the card; find its little letter. Later levels add look-alikes such as b, d and p.',
  sound: 'A picture and its word, read aloud; pop the letter it starts with. Seventy pictures, from apple to zebra.',
  word: 'The 92 Dolch pre-primer and primer words, each read aloud, some with a short sentence.',
};

export function grownUps() {
  const title = 'For grown-ups: what Hungry Vivu teaches, progress and the bedtime timer';
  const description = 'What the seven skills of Hungry Vivu teach, level by level, how a meal plays, how your child is doing on this device, and a daily bedtime timer. No ads, no accounts, no tracking.';
  const jsonld = graph(graphBase(), page('/grown-ups/', title, description, { about: { '@id': IDS.game } }));
  const order = SPEC.order;
  const inline = `
(function () {
  var SAVE = 'hungry-vivu-2';
  var STATUS = { notStarted: 'Not started', learning: 'Learning', mastered: 'Mastered' };
  function load() { try { return JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) { return null; } }
  function store(d) { try { localStorage.setItem(SAVE, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var $ = function (id) { return document.getElementById(id); };

  function progress() {
    var box = $('progress-body'), saved = load() || {};
    if (!window.HungryVivuGame) { box.innerHTML = '<p>Progress can’t be shown right now. Reload the page to try again.</p>'; return; }
    var L = HungryVivuGame.learning, eng;
    try { eng = L.createEngine({ can: L.capabilities, state: saved.engine ? JSON.parse(JSON.stringify(saved.engine)) : undefined }); }
    catch (e) { eng = L.createEngine({ can: L.capabilities }); }
    var rows = eng.summary().map(function (s) {
      return '<tr><th scope="row">' + s.name + '</th><td>' + s.level + ' of ' + s.levels + ': ' + s.levelName + '</td><td>' + s.known + ' of ' + s.items + '</td><td><span class="status ' + s.status + '">' + STATUS[s.status] + '</span></td></tr>';
    }).join('');
    var played = saved.day === todayKey() ? Math.round((saved.playedSec || 0) / 60) : 0;
    var stars = saved.stars || 0, size = saved.size || 1;
    var closet = saved.wardrobe || {}, own = Array.isArray(closet.owned) ? closet.owned.length : 0, left = Math.max(0, stars - (Number(closet.spent) || 0));
    var all = window.HungryVivu && HungryVivu.OUTFITS ? HungryVivu.OUTFITS.length : 12;
    box.innerHTML = '<p><strong>' + stars + (stars === 1 ? ' star' : ' stars') + '</strong> so far. Vivu is size <strong>' + size + ' of 4</strong>. Played today: <strong>' + played + ' min</strong>.</p>' +
      '<p>Vivu has <strong>' + own + ' of ' + all + '</strong> outfits and <strong>' + left + (left === 1 ? ' star' : ' stars') + '</strong> to spend.</p>' +
      '<table><thead><tr><th scope="col">Skill</th><th scope="col">Level</th><th scope="col">Knows</th><th scope="col">Status</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function sleepStatus() {
    var saved = load() || {}, until = Number(saved.sleepUntil) || 0, el = $('sleep-status'), wake = $('wake');
    if (until > Date.now()) {
      var d = new Date(until), now = new Date();
      var day = d.toDateString() === now.toDateString() ? 'today' : 'tomorrow';
      el.textContent = 'Vivu is asleep until ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + ' ' + day + '.';
      wake.hidden = false;
    } else { el.textContent = 'Vivu is awake.'; wake.hidden = true; }
  }

  var sel = $('limit'), s = HVSite.read(), limit = String(Math.max(0, Number(s.limit) || 0));
  if (![].some.call(sel.options, function (o) { return o.value === limit; })) { var o = document.createElement('option'); o.value = limit; o.textContent = limit + ' minutes'; sel.appendChild(o); }
  sel.value = limit;
  sel.addEventListener('change', function () {
    var ok = HVSite.write({ limit: Number(sel.value) || 0 });
    $('limit-saved').textContent = ok ? (sel.value === '0' ? 'Saved: no limit.' : 'Saved. It starts the next time the game opens.') : 'This browser won’t save settings (a private window?).';
  });
  $('wake').addEventListener('click', function () {
    var saved = load();
    if (saved) { saved.sleepUntil = 0; saved.playedSec = 0; saved.day = todayKey(); store(saved); }
    sleepStatus();
    $('limit-saved').textContent = 'Vivu is up. Reload any open game page to see it.';
  });
  $('reset').addEventListener('click', function () { $('reset-ask').hidden = false; $('reset').hidden = true; $('reset-yes').focus(); });
  $('reset-no').addEventListener('click', function () { $('reset-ask').hidden = true; $('reset').hidden = false; $('reset').focus(); });
  $('reset-yes').addEventListener('click', function () {
    try { localStorage.removeItem(SAVE); } catch (e) {}
    $('reset-ask').hidden = true; $('reset').hidden = false;
    $('reset-done').textContent = 'Done. Vivu starts fresh in this browser.';
    progress(); sleepStatus();
  });
  progress(); sleepStatus();
  window.addEventListener('pageshow', function () { progress(); sleepStatus(); });
})();`;
  return `${head({ title, description, pathname: '/grown-ups/', jsonld })}
<body>
${skip()}
${pageHead({ current: '/grown-ups/', title: 'For the grown-up holding the phone', lede: 'Hungry Vivu is a calm learning game for kids 4 to 7. A question sits on a card, the answers float on balloons, and a recorded voice reads everything out loud. Pop the right balloon and Vivu eats the answer.', expression: 'yum' })}
<main id="main" class="wrap prose">
<nav aria-label="On this page"><ul class="toc"><li><a href="#skills">What Vivu teaches</a></li><li><a href="#meal">How a meal plays</a></li><li><a href="#device">On this device</a></li><li><a href="#bedtime">Bedtime timer</a></li><li><a href="#sound">Sound</a></li><li><a href="#app">The app</a></li><li><a href="#privacy">Privacy</a></li></ul></nav>

<h2 id="skills">What Vivu teaches</h2>
<p>Seven skills, each a dish on Vivu’s menu, all free to play here. A skill moves up a level when 8 of the last 10 answers were right on the first try, and back down when 4 or fewer were. The top level of each asks with four balloons.</p>
<ul class="skills">
${order.map(skillCard).join('\n')}
</ul>

<h2 id="meal">How a meal plays</h2>
<ul>
<li>A meal is ten questions. The card at the top shows the question, and the voice reads it out loud. The speaker button on the card reads it again.</li>
<li>The answers float on three balloons, or four on the top level of each skill and on big screens. There is no timer.</li>
<li>The right balloon pops, the answer drops into Vivu’s mouth, and the voice says it back: “Yes! Seven!”</li>
<li>A wrong balloon doesn’t pop. It floats away, Vivu wonders, and the question is read again. Nothing in the game ever says “wrong”.</li>
<li>Stuck? After 6 seconds the question is read again, at 10 Vivu looks at the right balloon, and at 14 that balloon glows.</li>
<li>A right answer on the first try earns a star. Tapping every balloon as fast as possible earns none.</li>
<li>After ten bites Vivu is full. The stars are counted up and fill the bar that makes Vivu grow, through four sizes.</li>
<li>Stars also buy hats and glasses for Vivu: twelve outfits, from 5 to 20 stars each. The hat button on the menu and after a meal opens the wardrobe, never in the middle of a meal. Spending a star never makes Vivu smaller, and no outfit costs money.</li>
<li>Three right in a row and Vivu dances. Five in a row brings a golden balloon with a bonus star.</li>
</ul>

<h2 id="device">On this device</h2>
<p>Progress is kept in this browser on this device, and nowhere else. A child playing on a phone and on a computer has two separate Vivus.</p>
<div class="panel" id="progress">
<div id="progress-body"><p>Loading progress.</p><noscript><p>Turn on JavaScript to see progress.</p></noscript></div>
<div class="row-actions">
<button type="button" class="btn btn-quiet" id="reset">Start over</button>
<span id="reset-ask" hidden>This clears Vivu’s stars, size, outfits and every skill’s level in this browser. Close other Hungry Vivu tabs first. <button type="button" class="btn btn-quiet" id="reset-yes">Yes, clear</button> <button type="button" class="btn btn-quiet" id="reset-no">Not now</button></span>
<span class="saved" id="reset-done" role="status"></span>
</div>
</div>

<h2 id="bedtime">Bedtime timer</h2>
<p>Choose how much playtime Vivu gets each day in this browser. When it runs out, Vivu finishes the bite it’s on, yawns and sleeps until 5:00 the next morning. Only time spent playing a meal counts, never the menu.</p>
<div class="panel">
<div class="field"><label for="limit">Playtime a day</label>
<select id="limit"><option value="0">No limit</option><option value="10">10 minutes</option><option value="15">15 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">1 hour</option></select>
<span class="saved" id="limit-saved" role="status"></span></div>
<p id="sleep-status">Vivu is awake.</p>
<div class="row-actions"><button type="button" class="btn btn-quiet" id="wake" hidden>Wake Vivu</button></div>
</div>

<h2 id="sound">Sound</h2>
<ul>
<li>Every question, number, letter and word is read out loud by a recorded voice, warm and slow, so kids who can’t read yet can play on their own.</li>
<li>Soft music plays under the voice and changes with the time of day, from morning to night.</li>
<li>Sound starts with the first tap. Browsers don’t allow it any sooner.</li>
<li>No sound? Turn the volume up and tap the game once more.</li>
</ul>

<h2 id="app">The app: coming soon to iPhone and iPad</h2>
<p>The same game is coming to iPhone and iPad, with a few things only an app can do:</p>
<ul>
<li>It plays without an internet connection.</li>
<li>A grown-up lock keeps settings, links and purchases away from small fingers.</li>
<li>A progress page shows how each skill is going.</li>
<li>Counting, numbers and letters stay free. One $4.99 unlock adds adding, taking away, first sounds and sight words for the whole family through Family Sharing. No subscription, no ads.</li>
</ul>
<p>The Hungry Vivu in the App Store today is our earlier virtual pet game. The learning game will reach it as a free update. Help for the current app is on the <a href="/support/#app">Help page</a>.</p>

<h2 id="privacy">Privacy, in short</h2>
<p>Hungry Vivu collects nothing about you or your child. There are no accounts, ads, cookies or trackers, and the pages load nothing from anyone else. Progress stays in this browser. The <a href="/privacy/">privacy policy</a> says exactly what is stored and where.</p>

<h2 id="contact">Questions</h2>
<p>Write to ${mail}. We usually answer within two days.</p>
</main>
${footer()}
${scripts(inline)}</body>
</html>
`;
}

// ---------- /support/ ----------
export const FAQ_WEB = [
  ['There’s no sound.', 'Sound starts after the first tap on the game; browsers don’t let a page play sound before that. Then check that the volume is up. If the voice still doesn’t play, reload the page.'],
  ['Vivu fell asleep and won’t wake up.', 'A grown-up has set a bedtime timer and today’s playtime is used up. Vivu wakes at 5:00 the next morning, or a grown-up can wake Vivu now on the <a href="/grown-ups/#bedtime">Grown-ups page</a>.'],
  ['Vivu forgot our progress.', 'Progress lives in the browser on the device where your child plays. It’s gone if the browser’s data for this site is cleared or in a private window, and a different device or browser starts fresh. There are no accounts, so there is nothing we could restore.'],
  ['Which devices does it work on?', 'Phones, tablets and computers with a recent Safari, Chrome, Edge or Firefox. For the biggest balloons, open the <a href="/play/">full-screen game</a>.'],
  ['Is it really free?', 'Yes. Every skill on this website is free to play. There are no ads, and nothing here costs money: the hats Vivu wears are paid for with stars your child earns by answering.'],
  ['Do you collect my child’s data?', 'No. Nothing is collected or sent anywhere, and the site sets no cookies. The <a href="/privacy/">privacy policy</a> has the details.'],
];
export const FAQ_APP = [
  ['What is Vivu Premium?', 'An optional subscription in the app’s Shop: $1.99 a month in the US (the App Store shows the price in your country before you buy). It unlocks Void, Pearl and all six legendary skins, and it renews every month until you cancel.'],
  ['How do I cancel Vivu Premium?', 'On your iPhone, open Settings, tap your name, then Subscriptions. Choose Vivu Premium and tap Cancel Subscription. While Premium is active you can also get there from the app: Settings, then Manage Subscription. Premium stays on until the end of the month you’ve paid for. Cancel at least 24 hours before it renews to avoid the next charge.'],
  ['How do I get Premium back on a new iPhone?', 'Vivu Premium belongs to your Apple ID, and the app checks for it every time it starts. Sign in to the App Store with the same Apple ID, install Hungry Vivu and open it. If Premium doesn’t show, check that it’s active in Settings, your name, Subscriptions, then close Hungry Vivu completely and open it again.'],
  ['Do coin packs carry over to another device?', 'No. Coin packs (Starter, Sweet Stash, Gold Rush and Mega Stash) add coins to the game on the iPhone you buy them on. They’re used up when you buy them, so the App Store can’t restore them. If coins you paid for went missing, ask Apple for a refund or write to us.'],
  ['How do I get a refund?', 'Apple handles every payment and refund. Ask for one at <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>.'],
  ['The app crashes or won’t open.', 'Close Hungry Vivu and open it again, and update it to the latest version in the App Store. If it keeps happening, write to us with your iPhone model and iOS version.'],
  ['Does the app collect my data?', 'No. Your pet’s name, game progress and settings stay on your iPhone. There are no accounts, ads or analytics, and purchases go through Apple.'],
];
const strip = (h) => h.replace(/<[^>]+>/g, '');

export function support() {
  const title = 'Help: Hungry Vivu';
  const description = 'Help with the Hungry Vivu game on this website and with the Hungry Vivu app in the App Store: sound, progress, the bedtime timer, Vivu Premium, cancelling, restoring and refunds.';
  const faq = { '@type': 'FAQPage', '@id': SITE + '/support/#faq', mainEntity: [...FAQ_WEB, ...FAQ_APP].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) };
  const jsonld = graph(graphBase(), page('/support/', title, description, { mainEntity: { '@id': SITE + '/support/#faq' } }), faq);
  const qa = ([q, a]) => `<div class="qa"><h3>${q}</h3><p>${a}</p></div>`;
  return `${head({ title, description, pathname: '/support/', jsonld })}
<body>
${skip()}
${pageHead({ current: '/support/', title: 'Help', lede: 'Questions about the game on this site or about the Hungry Vivu app. Write to us any time.', expression: 'ask' })}
<main id="main" class="wrap prose narrow">
<div class="contact-card">
<span class="label">Email</span>
<a class="email" href="mailto:${EMAIL}">${EMAIL}</a>
<span>We usually answer within two days. Please don’t send us personal details about your child.</span>
</div>
<nav aria-label="On this page"><ul class="toc"><li><a href="#web">Playing on this website</a></li><li><a href="#app">The app in the App Store</a></li></ul></nav>

<h2 id="web">Playing on this website</h2>
${FAQ_WEB.map(qa).join('\n')}

<h2 id="app">The Hungry Vivu app in the App Store</h2>
<p>The Hungry Vivu app in the App Store today is version 1, a virtual pet game with a Shop. These answers are for it. Version 2, the learning game on this site, is coming soon to iPhone and iPad.</p>
${FAQ_APP.map(qa).join('\n')}

<h2 id="more">Still stuck?</h2>
<p>Write to ${mail} and tell us what you see, on which device. A screenshot helps.</p>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- /privacy/ ----------
export function privacy() {
  const title = 'Privacy policy: Hungry Vivu';
  const description = 'Hungry Vivu collects no personal information from anyone, children included. No accounts, ads, analytics, tracking or cookies. Progress stays on your device.';
  const jsonld = graph(graphBase(), page('/privacy/', title, description, { dateModified: '2026-12-12' }));
  return `${head({ title, description, pathname: '/privacy/', jsonld })}
<body>
${skip()}
${pageHead({ current: '/privacy/', title: 'Privacy policy', lede: 'Hungry Vivu collects no personal information from anyone, children included.', expression: 'rest' })}
<main id="main" class="wrap prose narrow">
<p class="meta">Effective ${UPDATED_TEXT}</p>

<h2>The short version</h2>
<ul>
<li>No accounts, no ads, no analytics, no tracking and no cookies.</li>
<li>The game keeps its progress on your device. It is never sent to us or to anyone else.</li>
<li>The website loads nothing from other companies: no outside scripts, fonts, videos or trackers.</li>
<li>Payments in the app go through Apple. We never see your name, your Apple ID or your payment details.</li>
</ul>

<h2>Who we are</h2>
<p>Hungry Vivu is made by ${MAKER}, an independent developer (“we”, “us”). This policy covers the website hungryvivu.com, the game you can play on it, and the Hungry Vivu app for iPhone: version 1, in the App Store today, and version 2 when it is released.</p>

<h2>The game on this website</h2>
<p>The game runs in your browser. It keeps its progress in your browser’s storage on your device: stars, Vivu’s size, the outfits Vivu has and wears, which questions have been answered, today’s playtime and whether Vivu is asleep. The settings on the Grown-ups page, such as the bedtime timer, are kept the same way. None of it is sent to us or to anyone else, and we can’t see it.</p>
<p>To delete it, use <a href="/grown-ups/#device">Start over</a> on the Grown-ups page, or clear this site’s data in your browser’s settings.</p>
<p>The pages, fonts, game and sounds all come from hungryvivu.com. The voice is recorded and plays from our own files. Only if those files can’t load does the game use your browser’s built-in speech voice instead; some browsers use an online service for that voice, and the only words it reads are the game’s own questions and answers.</p>

<h2>Hosting and email</h2>
<p>The website is hosted by GitHub Pages (GitHub, Inc.), and Cloudflare runs our domain name. Like any web host, GitHub receives the IP address of each device that loads a page and may keep it in its logs to keep the service secure, as its <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a> explains. We don’t receive those logs.</p>
<p>If you email ${mail}, Cloudflare’s email routing delivers your message to our inbox. We use your email address and message only to reply, and delete them when they are no longer needed.</p>

<h2>The Hungry Vivu app</h2>
<p>Version 1, the virtual pet game, keeps your pet’s name, game progress, coins, unlocked skins and settings on your iPhone. Its Live Activity and widget show that data on your device. The app has no accounts, ads, analytics or third-party code, and it sends nothing to us.</p>
<p>Purchases in the app, coin packs and the Vivu Premium subscription, are made through Apple. Apple tells the app whether Premium is active; we never receive your name, Apple ID or payment details. <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a> covers payments.</p>
<p>Before version 2 reaches the App Store, this policy will be updated to describe it.</p>

<h2>Children</h2>
<p>Hungry Vivu is made for young children, and we don’t knowingly collect personal information from anyone, including children under 13. A grown-up can see and delete everything the game keeps on a device, as described above. If you think a child has sent us personal information, for example by email, write to us and we’ll delete it.</p>

<h2>Your rights</h2>
<p>We hold no personal information about you, so there is nothing for us to sell, share or hand over. If you have emailed us, you can ask us to see or delete your messages.</p>

<h2>Changes</h2>
<p>If this policy changes, we’ll post the new version here with a new date.</p>

<h2>Contact</h2>
<p>${MAKER}, ${mail}</p>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- /terms/ ----------
export function terms() {
  const title = 'Terms of use: Hungry Vivu';
  const description = 'The terms for hungryvivu.com, the Hungry Vivu game on it, and the Hungry Vivu app, including coin packs and the Vivu Premium subscription.';
  const jsonld = graph(graphBase(), page('/terms/', title, description, { dateModified: '2026-12-12' }));
  return `${head({ title, description, pathname: '/terms/', jsonld })}
<body>
${skip()}
${pageHead({ current: '/terms/', title: 'Terms of use', lede: 'The rules for the website, the game on it and the Hungry Vivu app, in plain words.', expression: 'think' })}
<main id="main" class="wrap prose narrow">
<p class="meta">Effective ${UPDATED_TEXT}</p>

<h2>These terms</h2>
<p>These terms cover hungryvivu.com, the game you can play on it, and the Hungry Vivu app for iPhone, all made by ${MAKER} (“we”, “us”). By using them you agree to these terms. If you don’t agree, please don’t use them. A grown-up should read these terms for a child.</p>

<h2>Playing on this website</h2>
<p>The game on this website is free for personal and classroom use. Please don’t copy it, sell it, put it on another website, or take its pictures, voice or music out of it.</p>

<h2>The app</h2>
<p>The app is licensed to you under Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standard End User License Agreement</a>, together with these terms. Where the two differ about the app, Apple’s agreement wins.</p>

<h2>Purchases in version 1 of the app</h2>
<p>Version 1, the virtual pet game in the App Store today, offers two kinds of optional purchase, both made through Apple:</p>
<ul>
<li><b>Coin packs</b> (Starter, Sweet Stash, Gold Rush and Mega Stash) are consumable. Coins are used only inside the app on the device where you bought them. They have no cash value and can’t be transferred, exchanged or restored.</li>
<li><b>Vivu Premium</b> is an auto-renewing monthly subscription: $1.99 a month in the US, with the price in your country shown in the App Store before you buy. Payment is charged to your Apple ID when you confirm the purchase. It renews automatically unless you cancel at least 24 hours before the end of the current month, and your account is charged for the renewal within the 24 hours before that month ends. Manage or cancel it in your Apple ID’s subscription settings. Cancelling stops the next renewal; Premium stays on until the end of the month you’ve paid for.</li>
</ul>
<p>Apple handles all payments and refunds under its own terms. Prices and items may change; Apple tells subscribers before a subscription’s price changes.</p>

<h2>What’s ours</h2>
<p>The game, Vivu, and its pictures, animation, recorded voice, sounds and music are © ${MAKER}. “Hungry Vivu” and Vivu are our trademarks. The fonts Andika and Bagel Fat One are used under the SIL Open Font License, whose text is published with them (<a href="/licenses/Andika-OFL.txt">Andika</a>, <a href="/licenses/BagelFatOne-OFL.txt">Bagel Fat One</a>).</p>

<h2>No guarantees</h2>
<p>We work hard to make Hungry Vivu fun and correct, but it is provided “as is”, without warranties of any kind, to the fullest extent the law allows. We may change, pause or stop the website, the game or the app at any time.</p>

<h2>Limits on liability</h2>
<p>To the fullest extent the law allows, we aren’t liable for indirect, incidental, special or consequential damages from using or not being able to use Hungry Vivu. Our total liability for any claim is limited to what you paid for in-app purchases in the 12 months before the claim.</p>

<h2>Law</h2>
<p>These terms are governed by the laws of the State of California, United States, without regard to its conflict-of-law rules.</p>

<h2>Changes</h2>
<p>If these terms change, we’ll post the new version here with a new date. Using Hungry Vivu after that means you accept the new terms.</p>

<h2>Contact</h2>
<p>${MAKER}, ${mail}</p>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- 404 ----------
export function notFound() {
  const title = 'Not on the menu: Hungry Vivu';
  const description = 'This page isn’t on Vivu’s menu.';
  return `${head({ title, description, pathname: '/404.html', noindex: true })}
<body>
<div class="page-head grain">
<div class="wrap">
<header>
<nav class="nav" aria-label="Main"><a class="brand" href="/" aria-label="Hungry Vivu, home">${HV.wordmarkSVG({ width: 196, decor: true })}</a><ul class="nav-links"><li><a href="/play/">Play</a></li><li><a href="/#menu">What Vivu eats</a></li><li><a href="/grown-ups/">Grown-ups</a></li><li><a href="/support/">Help</a></li></ul></nav>
</header>
<main id="main" class="page-title">
<h1 class="h-page">This page isn’t on the menu.</h1>
<p class="lede">Vivu looked everywhere. Try the game, or start from the home page.</p>
<div class="cta-row"><a class="btn" href="/play/">Play now</a><a class="btn btn-quiet" href="/">Home page</a></div>
</main>
<div class="head-vivu" aria-hidden="true">${vivu('think', 160)}</div>
</div>
</div>
${footer()}
</body>
</html>
`;
}

