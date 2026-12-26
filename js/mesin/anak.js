// Membesarkan anak: kedekatan, cara mendidik, sifat yang tumbuh, dan bekal saat jadi pewaris.
// Disimpan di anaknya: o.asuh = { dekat, poin: { hangat, tegas, bebas, waspada }, kali, terakhir, kini, kartu: [id], awal }
import { GAYA, TAHAP_ANAK, KARTU_ANAK, DEKAT_AWAL, SANGAT_DEKAT, DEKAT, JAUH, UMUR_SIFAT, POIN_DIDIKAN, UMUR_KARTU } from '../data/anak.js';
import { SIFAT, PRIBADI } from '../data/sifat.js';
import { ATRIBUT } from '../data/dunia.js';
import { orang, pemain, punya, catat, kenang } from './keadaan.js';
import { acak, peluang, pilih, jepit } from './acak.js';
import { sisaAksi } from './aksi.js';

const habis = { galat: 'Aksi musim ini sudah habis.' };

const jatah = umur => UMUR_KARTU.filter(u => umur >= u).length;
export function asuh(G, o) {
  // Simpanan lama: pakai Trust yang sudah ada, dan jangan menagih kejadian masa kecil yang sudah lewat.
  return (o.asuh ??= { dekat: Math.round(jepit(DEKAT_AWAL + Math.max(0, (pemain(G).relasi[o.id]?.trust ?? 20) - 20) / 2, 0, 100)), poin: { hangat: 0, tegas: 0, bebas: 0, waspada: 0 }, kali: 0, terakhir: G.hitung, kini: 0, kartu: [], awal: o.umur > UMUR_KARTU[0] ? jatah(o.umur) : 0 });
}
export const diRumah = (G, min = 3) => { const p = pemain(G); return p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.desa && o.umur >= min && o.umur < 18); };
export const tahapAnak = o => TAHAP_ANAK.filter(([u]) => o.umur >= u).at(-1)?.[1];
export const sebutDekat = n => (n >= SANGAT_DEKAT ? 'Sangat dekat denganmu' : n >= DEKAT ? 'Dekat denganmu' : n >= JAUH ? 'Tidak terlalu dekat denganmu' : 'Jauh darimu');
export function ubahDekat(G, o, n) {
  const p = pemain(G), a = asuh(G, o), lama = a.dekat;
  a.dekat = Math.round(jepit(lama + (n > 0 ? n * (punya(p, 'kasih') ? 1.2 : 1) * (punya(p, 'paranoid') ? 0.8 : 1) : n), 0, 100));
  return a.dekat === lama ? [] : [`Kedekatan ${o.nama} ${a.dekat > lama ? '+' : ''}${a.dekat - lama}`];
}
export const gayaKuat = o => { const a = Object.entries(o.asuh?.poin || {}).sort((x, y) => y[1] - x[1])[0]; return a?.[1] > 0 ? a[0] : null; };

// ---------- Waktu bersama ----------
export function bersamaAnak(G, id, gaya) {
  const p = pemain(G), o = orang(G, id), g = GAYA[gaya];
  if (sisaAksi(G) < 1) return habis;
  if (!g || !diRumah(G).includes(o)) return { galat: 'Anak itu sedang tidak di rumah.' };
  G.aksi++;
  const a = asuh(G, o), k = g.tahap[tahapAnak(o)];
  a.kini = a.terakhir === G.hitung ? a.kini + 1 : 1; a.terakhir = G.hitung; a.kali++;
  const kali = 0.55 ** (a.kini - 1); // waktu kedua di musim yang sama hasilnya berkurang
  a.poin[gaya] += kali > 0.9 ? 2 : 1;
  const naik = (b, n) => { const m = Math.max(0.1, Math.round((1.3 + p.atr[b] / 34) * n * kali * (1 - o.atr[b] / 115) * (punya(o, 'jenius') ? 1.15 : 1) * (0.85 + acak(G) * 0.3) * 10) / 10); o.atr[b] = jepit(Math.round((o.atr[b] + m) * 10) / 10, 1, 95); return `${ATRIBUT[b].nama} ${o.nama} +${m.toLocaleString('id')}`; };
  const stress = gaya === 'tegas' ? 0 : gaya === 'waspada' ? -3 : -6;
  if (stress) p.stress = jepit(p.stress + stress, 0, 100);
  return { judul: k.nama, teks: pilih(G, k.teks).replaceAll('{anak}', o.nama), ubah: [naik(g.atribut[0], 1), naik(g.atribut[1], 0.6), ...ubahDekat(G, o, g.dekat < 0 ? g.dekat : g.dekat * kali), ...(stress ? [`Stress ${stress}`] : [])] };
}

// ---------- Sifat ----------
// Sifat yang akan tumbuh kalau didikannya tetap seperti sekarang.
export function arahSifat(o) {
  const g = gayaKuat(o), punyaP = o.sifat.filter(s => PRIBADI.includes(s));
  if (!g) return null;
  const [dekat, jauh] = GAYA[g].sifat, a = o.asuh.dekat >= DEKAT ? [dekat, jauh] : [jauh, dekat];
  return a.find(s => !punyaP.includes(s)) || null;
}
export const umurSifat = o => { const n = o.sifat.filter(s => PRIBADI.includes(s)).length; return n < 2 ? UMUR_SIFAT.slice(n).find(u => o.umur < u) ?? null : null; };
function tumbuh(G, o) {
  const g = gayaKuat(o), s = arahSifat(o) || pilih(G, PRIBADI.filter(x => !o.sifat.includes(x)));
  o.sifat.push(s);
  catat(G, `${o.nama} tumbuh jadi anak yang ${SIFAT[s].nama}.${g ? ` Didikan yang ${GAYA[g].nama.toLowerCase()} ikut membentuknya.` : ' Ia membentuk sifatnya sendiri.'}`, 'pribadi');
  if (g) kenang(G, 3, `Membesarkan ${o.nama} jadi anak yang ${SIFAT[s].nama}.`);
}
export function ulangTahunAnak(G, o) {
  const n = o.sifat.filter(s => PRIBADI.includes(s)).length;
  asuh(G, o);
  if ((o.umur === UMUR_SIFAT[0] && !n) || (o.umur === UMUR_SIFAT[1] && n < 2)) tumbuh(G, o);
}

// ---------- Kejadian masa kecil ----------
const KARTU = Object.fromEntries(KARTU_ANAK.map(k => [`anak_${k.id}`, { ...k, id: `anak_${k.id}`, kat: 'Anak', syarat: { pemicu: 'anak' } }]));
export const kartuAnak = id => KARTU[id];
const saudaraDari = (G, o) => diRumah(G, 4).filter(x => x !== o);
const cocok = (G, k, o) => o.umur >= k.umur[0] && o.umur < k.umur[1] + 1 && !asuh(G, o).kartu.includes(k.id) && (!k.saudara || saudaraDari(G, o).length > 0) && (!k.desa || !pemain(G).buron);
export function anakMusiman(G) {
  const p = pemain(G);
  for (const i of p.anak) {
    const o = orang(G, i);
    if (!o?.hidup || o.umur < 3 || o.umur >= 18) continue;
    const a = asuh(G, o);
    // Anak yang lama tidak ditemani perlahan menjauh, apalagi yang tinggal di desa lain.
    if (o.desa !== p.desa ? a.dekat > 15 : G.hitung - a.terakhir >= 5 && a.dekat > JAUH - 5) a.dekat--;
  }
  if (G.antre.length) return;
  const o = diRumah(G, UMUR_KARTU[0]).find(x => asuh(G, x).kartu.length + x.asuh.awal < jatah(x.umur));
  if (!o || !peluang(G, 0.6)) return;
  const c = Object.values(KARTU).filter(k => cocok(G, k, o)), n = k => G.kali?.[k.id] || 0, min = Math.min(...c.map(n));
  if (!c.length) { o.asuh.awal++; return; }
  const k = pilih(G, c.filter(x => n(x) === min)), s = k.saudara ? pilih(G, saudaraDari(G, o)) : null;
  o.asuh.kartu.push(k.id);
  if (s && !asuh(G, s).kartu.includes(k.id)) { s.asuh.kartu.push(k.id); s.asuh.awal--; } // kartu berdua tidak mengurangi jatah saudaranya
  G.antre.push({ id: k.id, ctx: { target: o.id, saudara: s?.id } });
}
export const basiAnak = (G, a) => { const p = pemain(G), ok = i => { const o = orang(G, i); return o?.hidup && o.desa === p.desa && p.anak.includes(i); }; return !ok(a.ctx.target) || (!!KARTU[a.id]?.saudara && !ok(a.ctx.saudara)); };
export function terapkanAnak(G, k, n, c) {
  const o = orang(G, k === 'saudara' ? c.saudara : c.target);
  if (!o || !pemain(G).anak.includes(o.id)) return [];
  if (k === 'asuh') { const a = asuh(G, o); for (const [g, x] of Object.entries(n)) a.poin[g] += x; return []; }
  const u = [];
  if (n.asuh) terapkanAnak(G, 'asuh', n.asuh, { target: o.id });
  if (n.anakLatih) { o.atr[n.anakLatih] = jepit(o.atr[n.anakLatih] + 4, 1, 100); u.push(`${ATRIBUT[n.anakLatih].nama} ${o.nama} +4`); }
  return [...u, ...(n.trust ? ubahDekat(G, o, n.trust) : [])];
}
terapkanAnak.kunci = new Set(['asuh', 'saudara']);
export const ketAsuh = d => `Didikan ${Object.keys(d).map(g => GAYA[g].nama.toLowerCase()).join(' dan ')}`;

// ---------- Pewaris ----------
// Apa yang dibawa anak ini kalau ia melanjutkan permainan. Teksnya sama dengan yang benar-benar diterapkan.
export function bekal(G, o) {
  const a = asuh(G, o), g = gayaKuat(o), b = { stress: 0, semua: 0, atribut: [], nama: a.dekat >= JAUH };
  if (a.dekat >= SANGAT_DEKAT) { b.stress = -20; b.semua = 2; } else if (a.dekat >= DEKAT) b.stress = -10; else if (a.dekat < JAUH) b.stress = 10;
  if (g && a.poin[g] >= POIN_DIDIKAN) b.atribut = GAYA[g].atribut;
  return b;
}
export function teksBekal(G, o) {
  const b = bekal(G, o), g = gayaKuat(o);
  return [b.stress && `Stress awal ${b.stress > 0 ? '+' : ''}${b.stress}`, b.semua && `Semua atribut +${b.semua}`, b.atribut.length && `Didikan ${GAYA[g].nama.toLowerCase()}: ${b.atribut.map(x => ATRIBUT[x].nama).join(' dan ')} +3`, !b.nama && 'Reputasimu tidak ia bawa'].filter(Boolean);
}
export function beriBekal(G, o, b) {
  if (o.umur < UMUR_SIFAT[0] && gayaKuat(o) && o.asuh.poin[gayaKuat(o)] >= POIN_DIDIKAN / 2 && !o.sifat.some(s => PRIBADI.includes(s))) o.sifat.push(arahSifat(o));
  for (const k of Object.keys(ATRIBUT)) o.atr[k] = jepit(o.atr[k] + b.semua + (b.atribut.includes(k) ? 3 : 0), 1, 100);
  o.stress = jepit(o.stress + b.stress, 0, 90);
}
