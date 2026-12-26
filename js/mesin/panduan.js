// Tutorial: G.tutor = { akademi, petunjuk, lihat, beres }. Hanya untuk generasi pertama, pewaris tidak mengulang.
import { PELAJARAN } from '../data/panduan.js';
import { ATRIBUT } from '../data/dunia.js';
import { ATR, pemain, hidup, buatOrang } from './keadaan.js';

const umur = G => Math.floor(pemain(G).umur);
export function pelajaran(G) {
  const t = G.tutor, u = umur(G), x = t?.akademi && G.generasi === 1 && !G.gugur ? PELAJARAN[u] : null;
  if (!x) return null;
  const p = pemain(G), kuat = ATR.slice().sort((a, b) => p.atr[b] - p.atr[a])[0];
  return { ...x, umur: u, teks: x.teks.replace('{kuat}', ATRIBUT[kuat].nama), sudah: !!t.beres[u] };
}
// Dipanggil setelah sebuah aksi berhasil. true kalau aksi itu menyelesaikan pelajaran tahun ini.
export function kerjakan(G, aksi) {
  const x = pelajaran(G);
  if (!x || x.sudah || !(x.aksi.includes(aksi) || (x.umur === 9 && G.kali?.berpasangan && !G.duel && !G.antre.some(a => a.id === 'berpasangan')))) return false;
  G.tutor.beres[x.umur] = true;
  return true;
}
export const lewati = G => { G.tutor.akademi = false; };
export function mulaiLatihanDuel(G) {
  if (G.kali?.berpasangan || G.antre.some(a => a.id === 'berpasangan')) return { galat: 'Latihan berpasangan sudah selesai.' };
  G.antre.unshift({ id: 'berpasangan', ctx: {} });
  return { mulai: true };
}
// Pelajaran butuh teman sekelas. Kalau desa kebetulan kosong, datangkan seorang murid baru.
export function panduanMusiman(G) {
  const p = pemain(G);
  if (!G.tutor?.akademi) return;
  if (G.generasi > 1 || p.umur >= 13 || (p.umur > 12 && G.tutor.beres[12])) { G.tutor.akademi = false; return; }
  if (p.umur < 12 && !hidup(G).some(o => o.id !== p.id && o.desa === p.desa && Math.abs(o.umur - p.umur) <= 2 && !o.ortu.some(i => p.ortu.includes(i)))) buatOrang(G, { desa: p.desa, klan: null, umur: Math.floor(p.umur) });
}
