// Vivu's tablecloth: gingham whose stripes are drawn by hand (each edge wobbles a little, and the wobble
// repeats with the tile, so the tiles meet without a seam). Round 2's CSS gingham was too perfect.
const TILE = 176, BAND = 22, PERIOD = 44, N = TILE / PERIOD;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function wobble(r) { // a periodic curve over the tile: three sines with whole numbers of waves
  const parts = [1, 2, 3].map((k) => ({ k, a: (0.5 + r() * 0.7) / k, p: r() * Math.PI * 2 }));
  return (u) => parts.reduce((s, { k, a, p }) => s + a * Math.sin((2 * Math.PI * k * u) / TILE + p), 0);
}
const f = (n) => Math.round(n * 10) / 10;
export function ginghamSVG(color = '#F04A2E', opacity = 0.55) {
  const r = rng(11);
  const edges = Array.from({ length: N }, () => [wobble(r), wobble(r)]);   // top and bottom edge of band k
  const edgesV = Array.from({ length: N }, () => [wobble(r), wobble(r)]);
  const band = (k, vertical) => {
    const [a, b] = (vertical ? edgesV : edges)[((k % N) + N) % N];
    const y0 = k * PERIOD, y1 = y0 + BAND, pts = [];
    for (let u = -8; u <= TILE + 8; u += 8) pts.push([u, y0 + a(u)]);
    for (let u = TILE + 8; u >= -8; u -= 8) pts.push([u, y1 + b(u)]);
    const d = 'M' + pts.map(([u, v]) => (vertical ? `${f(v)} ${f(u)}` : `${f(u)} ${f(v)}`)).join('L') + 'Z';
    return `<path d="${d}"/>`;
  };
  let h = '', v = '';
  for (let k = -1; k <= N; k++) { h += band(k, false); v += band(k, true); }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}" viewBox="0 0 ${TILE} ${TILE}"><g fill="${color}" fill-opacity="${opacity}">${h}</g><g fill="${color}" fill-opacity="${opacity}" transform="translate(-1.5 1)">${v}</g></svg>`;
}
