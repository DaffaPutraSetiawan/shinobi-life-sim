// Keadaan dunia (G) dan pembuatan karakter. Semua data aktif ada di satu objek G yang bisa di-JSON-kan.
import { ERA } from '../data/era.js';
import { DESA, DESA_UTAMA, KLAN, klanDari, MUSIM, PANGKAT } from '../data/dunia.js';
import { PRIBADI } from '../data/sifat.js';
import { NAMA } from '../data/nama.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';

export const VERSI = 1;
export const ATR = ['tempur', 'teknik', 'intrik', 'karisma', 'wawasan'];

export const orang = (G, id) => G.orang[id];
export const pemain = G => G.orang[G.pemain];
export const hidup = G => Object.values(G.orang).filter(o => o.hidup);
export const punya = (o, s) => o.sifat.includes(s);
export const fase = o => (o.umur < 12 ? 'akademi' : o.umur < 40 ? 'aktif' : 'senja');
export const waktu = G => `Tahun ${G.tahun}, ${MUSIM[G.musim]}`;
export const umurBulat = o => Math.floor(o.umur);
export const namaKlan = o => (o.klan ? 'Klan ' + KLAN[o.klan].nama : 'Warga Biasa');
export const namaPangkat = o => (o.umur < (o.desa === 'lembah' ? 14 : 6) ? 'Anak-anak' : o.desa === 'lembah' ? 'Buronan' : PANGKAT[o.pangkat]);
// Untuk keluarga pemain: tinggal di lembah tidak membuat mereka buronan.
export const pangkatKeluarga = o => (o.umur < 6 ? 'Anak-anak' : PANGKAT[o.pangkat]);
export const kuasa = o => Math.round((Math.max(o.atr.tempur, o.atr.teknik, o.atr.intrik) * 2 + o.atr.wawasan) / 3);

export function catat(G, teks, jenis = 'kabar') {
  G.jurnal.unshift({ w: waktu(G), teks, jenis });
  if (G.jurnal.length > 120) G.jurnal.length = 120;
}

// Momen penting untuk halaman Kisah Keluarga. b: bobot 1-10, j: jenis khusus, gelar: jabatan yang diraih.
export function kenang(G, b, teks, { j, gelar } = {}) {
  const p = pemain(G);
  if (gelar) { p.gelar ??= []; if (!p.gelar.includes(gelar)) p.gelar.push(gelar); }
  p.kisah ??= [];
  if (p.kisah.some(k => k.teks === teks)) return;
  p.kisah.push({ n: G.hitung, t: G.tahun, u: Math.floor(p.umur), b, teks, ...(j ? { j } : {}) });
  if (p.kisah.length > 18) p.kisah.splice(p.kisah.indexOf(p.kisah.reduce((x, y) => (y.b < x.b ? y : x))), 1);
}

export const kunciHub = (a, b) => [a, b].sort().join('|');
export const hub = (G, a, b) => G.hub[kunciHub(a, b)];
export const musuhPerang = (G, desa) => DESA_UTAMA.filter(d => d !== desa && hub(G, d, desa)?.status === 'perang');

export function rel(p, id) {
  return (p.relasi[id] ??= { trust: 20, rival: 0 });
}
export function ubahRel(p, id, trust = 0, rival = 0) {
  const r = rel(p, id);
  if (trust > 0) trust *= (punya(p, 'setia') ? 1.4 : 1) * (punya(p, 'kasih') ? 1.2 : 1) * (punya(p, 'paranoid') ? 0.7 : 1);
  r.trust = Math.round(jepit(r.trust + trust, 0, 100));
  r.rival = Math.round(jepit(r.rival + rival, 0, 100));
}

export function buatOrang(G, d) {
  const id = 'o' + G.nid++;
  const jk = d.jk || (peluang(G, 0.5) ? 'L' : 'P');
  const umur = d.umur ?? 20;
  const klan = d.klan ?? null;
  const o = {
    id, jk, nama: d.nama || pilih(G, NAMA[jk]), umur, hidup: true,
    desa: d.desa, klan, pangkat: 0, atr: {}, vit: 100, vitMaks: 100,
    stress: bulat(G, 0, 20), rep: 0, ryo: bulat(G, 20, 200), jasa: 0,
    sifat: d.sifat ? [...d.sifat] : [], jurus: [], relasi: {}, dendam: [],
    pasangan: null, anak: [], ortu: d.ortu || [], rupa: bulat(G, 1, 1e6),
  };
  for (const a of ATR) o.atr[a] = bulat(G, 6, 13);
  if (d.atr) Object.assign(o.atr, d.atr);
  if (punya(o, 'rentan')) o.vit = o.vitMaks = 80;
  const kali = punya(o, 'darah') ? 2 : 1;
  for (const [a, n] of Object.entries(klanDari(klan).bonus)) o.atr[a] = jepit(o.atr[a] + n * kali, 1, 100);
  G.orang[id] = o;
  return o;
}

// NPC dewasa: tumbuhkan atribut dan pangkat sesuai umur.
function matangkan(G, o) {
  const th = jepit(o.umur - 6, 0, 30);
  const utama = pilih(G, ATR);
  for (const a of ATR) o.atr[a] = Math.round(jepit(o.atr[a] + th * (a === utama ? 2 : 0.9) * (0.6 + acak(G) * 0.6), 1, 92));
  o.rep = bulat(G, -20, 30);
  if (o.umur >= 10) o.sifat.push(...acakPribadi(G, 2));
  const k = Math.max(...ATR.map(a => o.atr[a]));
  o.pangkat = o.umur < 12 ? 0 : o.umur >= 20 && k >= 62 ? 3 : o.umur >= 15 && k >= 44 ? 2 : 1;
  if (o.umur > 45) o.vitMaks = o.vit = Math.max(50, 100 - (o.umur - 45));
}
export function acakPribadi(G, n) {
  const s = new Set();
  while (s.size < n) s.add(pilih(G, PRIBADI));
  return [...s];
}

export function nikahkan(a, b) { a.pasangan = b.id; b.pasangan = a.id; }

export function lahirkan(G, x, y, nama) {
  const ibu = x.jk === 'P' ? x : y, ayah = x.jk === 'P' ? y : x;
  const utama = x.id === G.pemain ? x : y.id === G.pemain ? y : ayah;
  const samaKlan = x.klan && x.klan === y.klan;
  const sifat = [];
  if (utama.klan && peluang(G, samaKlan ? 0.85 : 0.35)) sifat.push('darah');
  for (const s of ['chakra', 'jenius']) {
    const n = punya(x, s) + punya(y, s);
    if (peluang(G, n === 2 ? 0.7 : n === 1 ? 0.35 : 0.06)) sifat.push(s);
  }
  if (peluang(G, samaKlan ? 0.14 : 0.04)) sifat.push('rentan');
  const atr = {};
  for (const a of ATR) atr[a] = Math.round(5 + (x.atr[a] + y.atr[a]) / 2 * 0.12 + acak(G) * 5);
  const k = buatOrang(G, { umur: 0, desa: utama.desa, klan: utama.klan, sifat, atr, ortu: [ayah.id, ibu.id], nama });
  k.ryo = 0; k.stress = 0;
  x.anak.push(k.id); y.anak.push(k.id);
  return k;
}

export function duniaBaru(opsi) {
  const G = {
    versi: VERSI, era: ERA[opsi.era] ? opsi.era : 'damai', rng: (opsi.benih ?? Math.floor(Math.random() * 2 ** 31)) | 0, nid: 1,
    tahun: 22, musim: 0, hitung: 0, orang: {}, jurus: {}, desa: {}, klan: {}, hub: {},
    bara: 20, sindikat: false, jurnal: [], papan: [], gelap: [], regu: [], calon: [], antre: [], terakhir: {}, intel: {}, pusaka: {}, tutor: { akademi: !!opsi.tutor, petunjuk: !!opsi.tutor, lihat: {}, beres: {} }, krisis: null, turnamen: null, cerita: null, gema: [],
    pemain: null, aksi: 0, bakar: false, generasi: 1, silsilah: [], gugur: null, misi: null, duel: null, tamat: false, musimBersama: false,
  };
  for (const d of DESA_UTAMA) G.desa[d] = { kas: bulat(G, 900, 1500), pemimpin: null };
  for (const k of Object.keys(KLAN)) G.klan[k] = { kepala: null, puas: bulat(G, 45, 70) };
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    G.hub[kunciHub(DESA_UTAMA[i], DESA_UTAMA[j])] = { nilai: bulat(G, -35, 15), status: 'damai', sejak: 0 };
  }
  // Warga dunia: 3 desa x (3 klan x 8 + 8 warga biasa) + 6 buronan
  for (const d of DESA_UTAMA) {
    const klanDesa = Object.keys(KLAN).filter(k => KLAN[k].desa === d);
    for (const k of [...klanDesa, null]) for (let i = 0; i < 8; i++) {
      const umur = [bulat(G, 5, 8), bulat(G, 9, 14), bulat(G, 15, 22), bulat(G, 20, 30), bulat(G, 24, 38), bulat(G, 28, 45), bulat(G, 36, 55), bulat(G, 46, 64)][i];
      matangkan(G, buatOrang(G, { desa: d, klan: k, umur: umur + bulat(G, 0, 3) / 4 }));
    }
  }
  for (let i = 0; i < 6; i++) matangkan(G, buatOrang(G, { desa: 'lembah', klan: pilih(G, [...Object.keys(KLAN), null]), umur: bulat(G, 22, 44) }));
  if (G.era === 'perang') {
    // Dunia yang sudah lama saling membenci, dengan satu perang yang sedang berjalan.
    for (const h of Object.values(G.hub)) { h.nilai = bulat(G, -48, -30); h.status = 'siaga'; }
    Object.assign(pilih(G, Object.values(G.hub)), { nilai: -70, status: 'perang' });
    G.bara = 55;
  }
  if (G.era === 'sindikat') {
    for (let i = 0; i < 7; i++) matangkan(G, buatOrang(G, { desa: 'lembah', klan: pilih(G, [...Object.keys(KLAN), null]), umur: bulat(G, 20, 42) }));
    for (const d of DESA_UTAMA) G.desa[d].kas = bulat(G, 300, 600);
    G.bara = 60; G.sindikat = true;
  }
  // Kepala klan & pemimpin desa
  for (const k of Object.keys(KLAN)) G.klan[k].kepala = terkuat(G, o => o.klan === k && o.desa === KLAN[k].desa)?.id;
  for (const d of DESA_UTAMA) G.desa[d].pemimpin = terkuat(G, o => o.desa === d && o.umur >= 28)?.id;
  // Beberapa pasangan yang sudah menikah sejak awal
  for (const o of hidup(G)) if (o.umur >= 24 && !o.pasangan && o.desa !== 'lembah' && peluang(G, 0.7)) {
    const c = hidup(G).find(x => x.jk !== o.jk && !x.pasangan && x.desa === o.desa && x.umur >= 22 && Math.abs(x.umur - o.umur) < 9);
    if (c) nikahkan(o, c);
  }
  // Pemain
  const sifat = opsi.bakat ? [opsi.bakat] : [];
  const p = buatOrang(G, { nama: opsi.nama, jk: opsi.jk, desa: opsi.desa, klan: opsi.klan, umur: 6, sifat });
  const ortu = hidup(G).filter(o => o.desa === p.desa && o.klan === p.klan && o.umur >= 26 && o.umur <= 45);
  const a = ortu.find(o => o.pasangan) || ortu[0];
  if (a) { a.anak.push(p.id); p.ortu.push(a.id); const b = G.orang[a.pasangan]; if (b) { b.anak.push(p.id); p.ortu.push(b.id); } }
  p.ryo = 30; p.stress = 5; p.curiga = 0;
  G.pemain = p.id;
  catat(G, `${p.nama} masuk akademi ${DESA[p.desa].nama} di usia enam tahun.`, 'pribadi');
  return G;
}

export function terkuat(G, f) {
  return hidup(G).filter(o => o.umur >= 18 && o.id !== G.pemain && f(o)).sort((a, b) => (b.pangkat - a.pangkat) * 40 + kuasa(b) + b.atr.karisma / 2 - kuasa(a) - a.atr.karisma / 2)[0];
}
