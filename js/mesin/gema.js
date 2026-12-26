// Pilihan yang berbuntut panjang: kartu awal menanam akibat, akibatnya menunggu bertahun-tahun, dan bisa baru sampai ke anak.
// G.gema = [{ id, jejak, ingat, tokoh, musuh, tahun, tiba, oleh: { id, nama, jk }, kali }]
import { GEMA } from '../data/gema.js';
import { NAMA } from '../data/nama.js';
import { DESA, ISTILAH } from '../data/dunia.js';
import { orang, pemain, fase, kenang } from './keadaan.js';
import { bulat, peluang, pilih } from './acak.js';
import { sebutPelaku, waktuLalu } from './cerita.js';

const MAKS = 6; // akibat yang menunggu sekaligus
export const TANDA = 'Ini akan diingat';

// Kartu awal dan akibatnya dibungkus jadi kartu event biasa: gema_pencuri dan gema_pencuri_lepas.
export const AWAL = GEMA.map(g => ({ id: `gema_${g.id}`, judul: g.judul, gema: { id: g.id, awal: true }, syarat: g.syarat, jeda: 200, narasi: g.narasi, pilihan: g.pilihan }));
const AKIBAT = {};
for (const g of GEMA) for (const x of g.pilihan) AKIBAT[`gema_${g.id}_${x.jejak}`] = {
  id: `gema_${g.id}_${x.jejak}`, judul: x.balas.judul, gema: { id: g.id, jejak: x.jejak }, syarat: { pemicu: 'gema' }, narasi: x.balas.narasi,
  pilihan: x.balas.pilihan.map(y => ({ ...y, ket: G => { const n = cari(G, g.id, x.jejak)?.kali || 1; return n > 1 && y.dampak?.ryo > 0 ? `${ISTILAH.uang} +${y.dampak.ryo * n}, sudah ditambah ${n - 1} kali` : null; } })),
};
const data = id => GEMA.find(g => g.id === id);
const cari = (G, id, jejak) => G.gema.find(x => x.id === id && x.jejak === jejak);
export const kartuGema = id => AKIBAT[id] || AWAL.find(e => e.id === id);
export const SEMUA_GEMA = [...AWAL, ...Object.values(AKIBAT)];

export const bolehTanam = (G, id) => G.gema.length < MAKS && !G.gema.some(x => x.id === id);
export function tokohBaru(G) {
  const p = pemain(G), kenal = new Set([p.id, p.pasangan, ...p.anak, ...p.ortu, ...G.regu].map(i => orang(G, i)?.nama).concat(G.gema.map(x => x.tokoh)));
  for (let i = 0; i < 20; i++) { const n = pilih(G, NAMA[pilih(G, ['L', 'P'])]); if (!kenal.has(n)) return n; }
  return pilih(G, NAMA.L);
}
const bolehDatang = (G, x) => !pemain(G).buron || !!kartuGema(`gema_${x.id}_${x.jejak}`)?.mana;
for (const g of GEMA) for (const x of g.pilihan) AKIBAT[`gema_${g.id}_${x.jejak}`].mana = !!x.balas.mana;
export const basiGema = (G, a) => { const e = kartuGema(a.id); return !e || (!e.gema.awal && (!cari(G, e.gema.id, e.gema.jejak) || (!!pemain(G).buron && !e.mana))); };

export function gemaMusiman(G) {
  const p = pemain(G);
  if (G.antre.length || fase(p) === 'akademi' || p.umur < 15) return;
  const x = G.gema.filter(g => G.hitung >= g.tiba && bolehDatang(G, g)).sort((a, b) => a.tiba - b.tiba)[0];
  if (x && peluang(G, 0.5)) G.antre.push({ id: `gema_${x.id}_${x.jejak}`, ctx: { tokoh: x.tokoh, musuh: x.musuh } });
}

const isi = (t, x) => t.replace('{tokoh}', x.tokoh).replace('{musuh}', DESA[x.musuh]?.nama);
export function catatGema(G, e, i, c) {
  const p = pemain(G), g = data(e.gema.id), tanam = (jejak, kali) => {
    const x = { id: g.id, jejak, tokoh: c.tokoh, musuh: c.musuh, tahun: G.tahun, tiba: G.hitung + bulat(G, g.lama[0] * 4, g.lama[1] * 4), oleh: { id: p.id, nama: p.nama, jk: p.jk }, kali };
    x.ingat = isi(g.pilihan.find(y => y.jejak === jejak).ingat, x); G.gema.push(x);
    return [TANDA];
  };
  if (e.gema.awal) return tanam(g.pilihan[i].jejak, 1);
  const x = cari(G, e.gema.id, e.gema.jejak), y = e.pilihan[i], u = [];
  if (!x) return [];
  G.gema = G.gema.filter(z => z !== x);
  kenang(G, 5, isi(g.pilihan.find(z => z.jejak === x.jejak).balas.kisah, x));
  if (x.kali > 1 && y.dampak?.ryo > 0) { const n = y.dampak.ryo * (x.kali - 1); p.ryo += n; u.push(`${ISTILAH.uang} +${n} dari simpanan yang ditambah`); }
  return y.tanam ? [...u, ...tanam(x.jejak, x.kali + 1)] : u;
}

export const kalimatGema = (G, x) => `${waktuLalu(G, x.tahun)}, ${sebutPelaku(G, x.oleh)} ${x.ingat}.`;
export const ringkasGema = G => G.gema.map(x => kalimatGema(G, x));
export const asalGema = (G, e) => { const x = cari(G, e.gema.id, e.gema.jejak); return x ? kalimatGema(G, x) : ''; };
