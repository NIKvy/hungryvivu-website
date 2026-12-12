// The paper grain as one tiled image, made the way the web game makes its own (src/stage.mjs grainURL):
// the same random stream and the same curve, so the website's grain and the game's grain match.
import { pngIndexed } from './png.mjs';

export function grainPNG(levels = 0) {
  const n = 256, alpha = new Uint8Array(n * n);
  let s = 9;
  const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < n * n; i++) {
    const z = (r() + r() + r() - 1.5) * 2;
    const a = Math.max(0, -0.0776 + 0.148 * z);
    alpha[i] = Math.round(a * 255);
  }
  // Index each alpha value; with `levels` set, round them to that many steps first.
  const max = Math.max(...alpha);
  const q = (a) => (levels ? Math.round(Math.round((a / max) * (levels - 1)) * max / (levels - 1)) : a);
  const values = [...new Set([...alpha].map(q))].sort((a, b) => a - b);
  const index = new Map(values.map((v, i) => [v, i]));
  const idx = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) idx[i] = index.get(q(alpha[i]));
  return pngIndexed(n, n, idx, values.map((a) => [28, 20, 48, a]));
}
