// Cerita klan: satu kisah tiga bab per keluarga. Bab yang belum selesai diteruskan anak, dan akhirnya jadi warisan.
// G.cerita = null | { kunci, jejak: ['tanya', ...], kapan, oleh: [{ id, nama, jk, tahun }], warisan }
import { CERITA } from '../data/cerita.js';
import { ATRIBUT, ISTILAH, KLAN } from '../data/dunia.js';
import { orang, pemain, fase, catat, kenang } from './keadaan.js';
import { jepit, peluang } from './acak.js';

const JEDA = [0, 32, 48]; // musim menunggu sebelum bab 2 (8 tahun) dan bab 3 (12 tahun)
const UMUR_BAB_AKHIR = 48; // bab terakhir menunggu ada anak yang cukup besar, atau usia ini
export const kunciCerita = p => (CERITA[p.klan] ? p.klan : 'warga');
export const ceritaKini = G => CERITA[G.cerita?.kunci || kunciCerita(pemain(G))];
export const namaCerita = kunci => (KLAN[kunci] ? `Klan ${KLAN[kunci].nama}` : 'warga biasa');
export const babSelesai = G => G.cerita?.jejak.length || 0;
export const bebasNikah = G => !!G.cerita?.warisan?.khusus;

const LABEL = { vitMax: 'Vitalitas maks', rep: 'Reputasi', ryo: ISTILAH.uang };
// Semua bab dibungkus jadi kartu event biasa, dengan id seperti cerita_batu_2.
const KARTU = {};
for (const [k, c] of Object.entries(CERITA)) c.bab.forEach((b, i) => {
  KARTU[`cerita_${k}_${i + 1}`] = {
    id: `cerita_${k}_${i + 1}`, judul: b.judul, cerita: { kunci: k, bab: i + 1 }, syarat: { pemicu: 'cerita' },
    narasi: G => [b.narasi, b.balas?.[G.cerita?.jejak[i - 1]]].filter(Boolean).join(' '),
    pilihan: b.pilihan.map(x => ({ ...x, tutup: G => (x.jika && !x.jika.some(j => G.cerita?.jejak.includes(j)) ? x.tolak : null), ...(x.warisan ? { ket: `Warisan keluarga: ${ketWarisan(x.warisan)}` } : {}) })),
  };
});
export const kartuCerita = id => KARTU[id];
export const SEMUA_KARTU = Object.values(KARTU);

export function ketWarisan(w) { return [...Object.entries(w.bonus).map(([k, n]) => `${ATRIBUT[k]?.nama || LABEL[k]} ${n > 0 ? '+' : ''}${n}`), ...(w.khusus ? [w.khusus] : [])].join(', '); }
function beriWarisan(p, w) {
  for (const [k, n] of Object.entries(w.bonus)) {
    if (ATRIBUT[k]) p.atr[k] = jepit(p.atr[k] + n, 1, 100);
    else if (k === 'vitMax') { p.vitMaks = Math.min(120, Math.max(Math.min(p.vitMaks, 20), p.vitMaks + n)); p.vit = Math.min(p.vit + Math.max(0, n), p.vitMaks); }
    else if (k === 'rep') p.rep = jepit(p.rep + n, -100, 100);
    else p.ryo += n;
  }
}

// ---------- Waktu ----------
const penerus = G => { const p = pemain(G); return p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.desa && o.umur >= 10).sort((a, b) => a.umur - b.umur)[0]; };
export function siapBab(G) {
  const p = pemain(G), c = G.cerita, n = babSelesai(G);
  if (p.buron || fase(p) === 'akademi' || p.umur < 16 || n >= 3 || (c && c.kunci !== kunciCerita(p))) return false;
  if (!n) return true;
  // Anak yang baru melanjutkan tidak perlu menunggu selama orang tuanya.
  const baru = c.oleh.at(-1).id !== p.id;
  if (G.hitung - c.kapan < JEDA[n] / (baru ? 2 : 1)) return false;
  return n < 2 || baru || p.umur >= UMUR_BAB_AKHIR || !!penerus(G);
}
export function ceritaMusiman(G) {
  if (G.antre.length || !siapBab(G) || !peluang(G, babSelesai(G) ? 0.12 : 0.07)) return;
  const k = kunciCerita(pemain(G)), n = babSelesai(G), o = penerus(G);
  G.antre.push({ id: `cerita_${k}_${n + 1}`, ctx: { musuh: CERITA[k].bab[n].musuh, penerus: o?.nama || (k === 'warga' ? 'seorang anak tetangga' : 'seorang anak klan') } });
}

// ---------- Hasil ----------
const besar = t => t[0].toUpperCase() + t.slice(1);
export function catatBab(G, e, i) {
  const p = pemain(G), x = e.pilihan[i], { kunci, bab } = e.cerita, c = (G.cerita ??= { kunci, jejak: [], oleh: [], warisan: null });
  if (c.jejak.length !== bab - 1) return [];
  c.jejak.push(x.jejak); c.kapan = G.hitung; c.oleh.push({ id: p.id, nama: p.nama, jk: p.jk, tahun: G.tahun });
  kenang(G, bab === 3 ? 8 : 4, `${besar(x.ingat)}.`);
  if (!x.warisan) return [`Cerita ${CERITA[kunci].judul}: bab ${bab} dari 3`];
  c.warisan = { ...x.warisan }; beriWarisan(p, x.warisan);
  catat(G, `Cerita ${namaCerita(kunci)} berakhir. Keluargamu mewarisi ${x.warisan.nama}.`, 'pribadi');
  return [`Warisan keluarga: ${x.warisan.nama}`, ...ketWarisan(x.warisan).split(', ')];
}
// Dipanggil untuk setiap pewaris setelah ceritanya selesai.
export function warisCerita(G) {
  const c = G.cerita, p = pemain(G);
  if (!c?.warisan || c.kunci !== kunciCerita(p)) return;
  beriWarisan(p, c.warisan);
  catat(G, `${p.nama} tumbuh dengan warisan keluarga: ${c.warisan.nama}.`, 'pribadi');
}

// ---------- Ringkasan ----------
const KATA = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
const angka = n => (n < 12 ? KATA[n] : n < 20 ? `${KATA[n - 10]} belas` : n < 100 ? `${KATA[Math.floor(n / 10)]} puluh${n % 10 ? ` ${KATA[n % 10]}` : ''}` : String(n));
export const waktuLalu = (G, tahun) => (G.tahun > tahun ? `${besar(angka(G.tahun - tahun))} tahun lalu` : 'Tahun ini');
// Sebutan pelaku dari mata pemain sekarang: kamu, ayahmu, nenekmu, atau leluhurmu.
export function sebutPelaku(G, { id, jk }) {
  const p = pemain(G);
  if (id === p.id) return 'kamu';
  if (p.ortu.includes(id)) return jk === 'P' ? 'ibumu' : 'ayahmu';
  if (p.ortu.some(i => orang(G, i)?.ortu.includes(id))) return jk === 'P' ? 'nenekmu' : 'kakekmu';
  return 'leluhurmu';
}
export function ringkasCerita(G) {
  const c = G.cerita;
  return !c ? [] : c.jejak.map((j, i) => {
    const o = c.oleh[i], x = CERITA[c.kunci].bab[i].pilihan.find(y => y.jejak === j);
    return { bab: i + 1, nama: o.nama, judul: CERITA[c.kunci].bab[i].judul, teks: `${waktuLalu(G, o.tahun)}, ${sebutPelaku(G, o)} ${x.ingat}.` };
  });
}
