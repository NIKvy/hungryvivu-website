// The Hungry Vivu design system's kit (components/bundle.js, copied unchanged into tools/vendor) loaded in
// Node, so the build can draw Vivu, balloons, cards, icons, sound words and the wordmark as static markup.
// The same kit is inside hungry-vivu-game.js; the game draws with it in the browser.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

export function loadKit(file = path.join(here, 'vendor', 'hungry-vivu-kit.js')) {
  const win = {};
  const ctx = { window: win, console, Math, JSON, Object, Array, String, Number, Boolean, Map, Set, Symbol, Error, RegExp, Date, parseInt, parseFloat, isFinite, isNaN, encodeURIComponent, decodeURIComponent };
  ctx.globalThis = ctx; ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(readFileSync(file, 'utf8'), ctx, { filename: 'hungry-vivu-kit.js' });
  const HV = win.HungryVivu || ctx.HungryVivu;
  if (!HV || !HV.html) throw new Error('The kit did not set HungryVivu');
  return HV;
}
