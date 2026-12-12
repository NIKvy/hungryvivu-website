// The pictures that need a browser to draw: the share image (assets/img/og.png) and the icons
// (favicon.svg, favicon.ico, apple-touch-icon.png, assets/img/icon-192.png and icon-512.png).
// Needs Playwright and a Chrome:  PLAYWRIGHT=/path/to/playwright/index.mjs CHROME=/path/to/chrome node tools/images.mjs
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, HV, C, vivu, place, sizeOf } from './site.mjs';
import { ico } from './png.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright/index.mjs');
const fontCSS = ['BagelFatOne-Regular', 'Andika-Regular', 'Andika-Bold'].map((f, i) =>
  `@font-face{font-family:${i ? 'Andika' : "'Bagel Fat One'"};font-weight:${i === 2 ? 700 : 400};src:url(data:font/woff2;base64,${readFileSync(path.join(ROOT, 'assets/fonts', f + '.woff2')).toString('base64')}) format('woff2')}`).join('');
const grain = `url(data:image/png;base64,${readFileSync(path.join(ROOT, 'assets/img/grain.png')).toString('base64')})`;

// The icon: Vivu peeking up from the bottom of a Sunflower square.
function iconSVG({ rounded = true } = {}) {
  // a big Vivu: the face fills the square and the body runs off both sides, as if peeking up close
  const bodyW = 760, v = vivu('rest', bodyW, { padX: 0 });
  const w = bodyW, h = w * sizeOf(v).ratio;
  const clip = rounded ? `<defs><clipPath id="c"><rect width="512" height="512" rx="112"/></clipPath></defs>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${clip}` +
    `<g${rounded ? ' clip-path="url(#c)"' : ''}><rect width="512" height="512" fill="${C.sunflower}"/>${place(v, (512 - w) / 2, 512 - h, w)}</g></svg>`;
}

function ogHTML() {
  const card = HV.html.QuestionCard({ kind: 'sum', a: 3, b: 4, width: 346, tilt: -2 });
  const b = (label, color, variant, x, y, w, r) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg)">${HV.html.Balloon({ label, color, width: w, variant })}</div>`;
  const v = vivu('ask', 330);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontCSS}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:${C.sunflower};position:relative;font-family:Andika}
.g{position:absolute;inset:0;background:${grain} 0 0/256px 256px;opacity:.3;z-index:9}
h1{position:absolute;left:70px;top:150px;margin:0;width:560px;font:400 86px/.92 'Bagel Fat One';color:${C.ink};text-shadow:-4px -3px 0 ${C.bubblegum}}
p{position:absolute;left:72px;top:492px;margin:0;font:700 30px/1.25 Andika;color:${C.ink}}
.wm{position:absolute;left:66px;top:46px}
.cl{position:absolute}
</style></head><body>
<div class="cl" style="left:520px;top:40px">${HV.cloudSVG(0, 'morning', 170)}</div>
<div class="cl" style="left:1040px;top:300px">${HV.cloudSVG(2, 'morning', 150, true)}</div>
<div class="wm">${HV.wordmarkSVG({ width: 300, decor: true })}</div>
<h1>Vivu only eats right answers.</h1>
<p>A free learning game for kids 4 to 7</p>
<div style="position:absolute;left:700px;top:60px">${card}</div>
${b(6, 'pool', 0, 668, 196, 112, -8)}${b(7, 'bubblegum', 1, 815, 168, 128, 3)}${b(8, 'leaf', 2, 978, 214, 110, 9)}
<div style="position:absolute;left:${880 - 330 * 860 / 600 / 2}px;bottom:0;line-height:0">${v}</div>
<div class="g"></div>
</body></html>`;
}

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { executablePath: '/usr/bin/google-chrome' });
async function shoot(html, w, h, file, scale = 1) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  const buf = await page.screenshot({ type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  if (file) { mkdirSync(path.dirname(path.join(ROOT, file)), { recursive: true }); writeFileSync(path.join(ROOT, file), buf); console.log('wrote', file, buf.length); }
  return buf;
}

const ogPNG = await shoot(ogHTML(), 1200, 630, null);
{ const p = await browser.newPage(); await p.setContent(`<img src="data:image/png;base64,${ogPNG.toString('base64')}">`); await p.waitForTimeout(100);
  const jpg = await p.locator('img').screenshot({ type: 'jpeg', quality: 86 }); writeFileSync(path.join(ROOT, 'assets/img/og.jpg'), jpg); console.log('wrote assets/img/og.jpg', jpg.length); await p.close(); }
const svgRounded = iconSVG({ rounded: true }), svgSquare = iconSVG({ rounded: false });
writeFileSync(path.join(ROOT, 'favicon.svg'), svgRounded); console.log('wrote favicon.svg', svgRounded.length);
const iconPage = (svg, n) => `<!doctype html><html><body style="margin:0;background:transparent">${svg.replace('width="512" height="512"', `width="${n}" height="${n}"`)}</body></html>`;
await shoot(iconPage(svgSquare, 180), 180, 180, 'apple-touch-icon.png');
await shoot(iconPage(svgSquare, 192), 192, 192, 'assets/img/icon-192.png');
await shoot(iconPage(svgSquare, 512), 512, 512, 'assets/img/icon-512.png');
const icos = [];
for (const n of [16, 32, 48]) icos.push({ size: n, png: await shoot(iconPage(svgRounded, n), n, n, null) });
writeFileSync(path.join(ROOT, 'favicon.ico'), ico(icos)); console.log('wrote favicon.ico');
await browser.close();
