// Target hidup: p.target = { id, sejak } yang sedang dikejar, p.capaian = yang sudah tercapai, p.targetGagal = yang tidak lagi mungkin.
import { TARGET, BONUS_PEWARIS } from '../data/target.js';
import { pilih, jepit } from './acak.js';
import { pemain, catat, kenang } from './keadaan.js';

export const dataTarget = id => TARGET.find(t => t.id === id);
export const kini = G => { const p = pemain(G); return p.target ? dataTarget(p.target.id) : null; };
export const perluTarget = G => { const p = pemain(G); return !G.gugur && !G.tamat && p.umur >= 12 && !p.target && !p.tanpaTarget; };
export const kemajuan = G => { const p = pemain(G), t = kini(G); return t && { nilai: Math.min(t.maks, t.nilai(p, G)), maks: t.maks, aman: !t.syarat || t.syarat(p) }; };

// Tiga pilihan, satu dari tiap jenis. Yang sudah hampir selesai atau sudah tidak mungkin tidak ditawarkan.
export function tawaran(G) {
  const p = pemain(G), boleh = t => t && t.mulai(p) && !t.putus?.(p) && (t.akhir || t.nilai(p, G) < t.maks * 0.7) && !(p.capaian || []).some(c => c.id === t.id) && !(p.targetGagal || []).includes(t.id);
  if (p.tawaran && p.tawaran.length && p.tawaran.every(id => boleh(dataTarget(id)))) return p.tawaran.map(dataTarget);
  const h = [];
  for (const j of ['jalan', 'diri', 'keluarga']) {
    const a = TARGET.filter(t => t.jenis === j && boleh(t)), baru = a.filter(t => !(G.targetLama || []).includes(t.id));
    if (a.length) h.push(pilih(G, baru.length ? baru : a));
  }
  p.tawaran = h.map(t => t.id);
  return h;
}
export function pilihTarget(G, id) {
  const p = pemain(G), t = dataTarget(id);
  if (p.target || !tawaran(G).includes(t)) return { galat: 'Target itu tidak ditawarkan.' };
  p.target = { id, sejak: G.hitung }; p.tawaran = null; p.tanpaTarget = false;
  G.targetLama = [...(G.targetLama || []), id].slice(-6);
  catat(G, `Target hidupmu: ${t.nama}.`, 'pribadi');
  return { ok: true };
}
export const tanpaTarget = G => { const p = pemain(G); p.tanpaTarget = true; p.tawaran = null; };

function capai(G, p, t) {
  (p.capaian ??= []).push({ id: t.id, nama: t.nama, umur: Math.floor(p.umur) });
  p.target = null;
  kenang(G, 9, `Mencapai target hidupnya: ${t.nama[0].toLowerCase()}${t.nama.slice(1)}.`);
}
// Dipanggil tiap musim dan setelah tiap aksi.
export function cekTarget(G) {
  const p = pemain(G), t = kini(G);
  if (!t || !p.hidup || t.akhir) return;
  if (t.putus?.(p) || (t.batas && p.umur >= t.batas && t.nilai(p, G) < t.maks)) {
    (p.targetGagal ??= []).push(t.id); p.target = null;
    catat(G, `Target "${t.nama}" tidak lagi mungkin. Kamu melipat kertasnya dan boleh menulis yang baru.`, 'duka');
  } else if (t.nilai(p, G) >= t.maks) {
    capai(G, p, t);
    catat(G, `Target hidupmu tercapai: ${t.nama}.`, 'pribadi');
    if (!G.antre.some(a => a.id === 'target_tercapai')) G.antre.push({ id: 'target_tercapai', ctx: { cita: t.nama } });
  }
}
// Target yang dinilai di akhir hidup. Dipanggil sebelum buku kehidupan ditutup.
export function tutupTarget(G) {
  const p = pemain(G), t = kini(G);
  if (t?.akhir && t.nilai(p, G) >= t.maks && t.syarat(p)) capai(G, p, t);
}
export function warisTarget(G, lama) {
  const p = pemain(G);
  p.warisanTarget = null;
  if (!lama.capaian?.length) return;
  p.rep = jepit(p.rep + BONUS_PEWARIS, -100, 100);
  p.warisanTarget = lama.capaian.at(-1).nama;
  catat(G, `Orang masih membicarakan apa yang dicapai ${lama.nama}. Reputasi awalmu +${BONUS_PEWARIS}.`, 'pribadi');
}
