// Angka acak berbenih. Keadaan acak ikut tersimpan, jadi save yang sama menghasilkan dunia yang sama.
export function acak(G) {
  G.rng = (G.rng + 0x6D2B79F5) | 0;
  let t = G.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const bulat = (G, a, b) => a + Math.floor(acak(G) * (b - a + 1));
export const peluang = (G, p) => acak(G) < p;
export const pilih = (G, a) => a[Math.floor(acak(G) * a.length)];
export const jepit = (x, a, b) => Math.max(a, Math.min(b, x));
