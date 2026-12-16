# hungryvivu.com

The website for Hungry Vivu: a learning game for kids 4 to 7, playable in the browser, and the support, privacy and terms pages for the Hungry Vivu app. Served by GitHub Pages from `main` (CNAME `hungryvivu.com`). Built in the Hungry Vivu design system's locked look ("Bold Toy").

## What is where

| Path | What it is |
|---|---|
| `index.html` | Home: the game in the hero, "How Vivu eats", Vivu's menu (each dish opens the game in that skill), Grown-up Facts. |
| `play/` | The game alone, full screen. `?skill=count`, `number`, `sum`, `take`, `letter`, `sound` or `word` starts in a skill. |
| `grown-ups/` | Every skill and level, how a meal plays, progress on this device, the bedtime timer (daily playtime), start over. |
| `support/` | Help for the website game and for the app (version 2: the grown-ups area, restoring the unlock, refunds). The app links here. |
| `privacy/`, `terms/` | The policies. The 1.x app links to both. |
| `404.html` | GitHub Pages serves it for any missing address. |
| `hungry-vivu-game.js`, `audio/`, `licenses/` | The web game, exactly as built (version 2.0.0-p3b, sha256 `0bd02ab8…`), with its sound (voice, effects, music) and the font licences. They stay side by side: the script finds `audio/` beside itself through `document.currentScript`, so it is loaded with a plain `<script>` tag (marked `data-cfasync="false"` so a Cloudflare Rocket Loader would leave it alone). `audio/voice-bundles/` is left out on purpose. |
| `assets/` | `site.css`, `site.js` (the bedtime setting and the mount call), the fonts (Andika and Bagel Fat One, Latin subsets) and the images (grain, gingham, share image, icons). |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`, `favicon.*`, `apple-touch-icon.png` | Search and AI-search basics. Every page also carries a title, description, canonical address, Open Graph tags and JSON-LD. |
| `tools/` | The build. The pages are generated: edit `tools/*.mjs`, not the HTML. |

## Rebuild

Needs Node 20 or later.

```
node tools/build.mjs        # every page, grain.png, gingham.svg, sitemap, robots, llms.txt, manifest
node tools/images.mjs       # share image and icons (needs Playwright and a Chrome; see the file's top)
```

The build draws Vivu, the balloons, cards, icons and sound words with the design system's kit (`tools/vendor/hungry-vivu-kit.js`, the design system's `components/bundle.js`, unchanged) and reads the seven skills and their levels from the game script itself, so the grown-ups page always matches the game.

## Updating the game

Copy `dist/hungry-vivu-game.js`, `dist/audio/` (without `voice-bundles/`) and `dist/licenses/` from the web game's folder over the ones here, run `node tools/build.mjs`, and check on the live site that `vivuGame.debug.audio.loaded` says voice `recorded`, store `files` and sfx `true` after the first tap.

## Rules this site keeps

- No third-party requests: fonts, scripts and images are all served from hungryvivu.com. No cookies, analytics or ads. The privacy page says so; keep it true.
- Since version 2.0 is in the App Store (released 2026-12-16), the site shows Apple's official "Download on the App Store" badge (`assets/img/app-store-badge.svg`, unaltered, sha256 `a26fc5b3…`, from Apple's marketing tools) linking to https://apps.apple.com/app/id6760089803. Keep it at least 40 px tall, with clear space of a quarter of its height, and never redraw or recolour it.
- Coin packs and Vivu Premium (the 1.x app's purchases) were taken off sale on 2026-12-12, before 2.0 went to App Review; `support/`, `terms/` and `privacy/` describe version 2 and its one purchase since then.
