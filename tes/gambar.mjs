// Setiap kejadian, misi, duel, dan tempat harus punya gambar, dan semua gambar harus jadi tanpa angka rusak.
import { readFileSync } from 'node:fs';
import { DAFTAR } from '../js/data/adegan.js';
import { EVENT } from '../js/data/event.js';
import { CERITA } from '../js/data/cerita.js';
import { GEMA } from '../js/data/gema.js';
import { KARTU_ANAK } from '../js/data/anak.js';
import { MISI } from '../js/data/misi.js';
import { BURON } from '../js/data/buron.js';
import { JENIS } from '../js/data/duel.js';
import { KLAN } from '../js/data/dunia.js';
import { adegan } from '../js/ui/adegan.js';
import { potret } from '../js/ui/potret.js';
import { pemandangan, petaDunia, GARIS } from '../js/ui/peta.js';

const salah = [], cek = (nama, svg) => { if (/undefined|NaN|\[object|null/.test(svg)) salah.push(`${nama}: ${svg.match(/.{0,50}(undefined|NaN|\[object|null).{0,30}/)[0]}`); };

// 1. Semua kartu dan misi punya adegan.
const wajib = [...EVENT.map(e => e.id), ...Object.keys(CERITA).flatMap(k => [1, 2, 3].map(i => `cerita_${k}_${i}`)), ...GEMA.flatMap(g => [`gema_${g.id}`, ...g.pilihan.map(x => `gema_${g.id}_${x.jejak}`)]), ...KARTU_ANAK.map(k => `anak_${k.id}`), ...[...MISI, ...BURON].map(m => `misi_${m.id}`), 'ujian2', 'ujian3', ...Object.keys(JENIS).map(k => `duel_${k}`), 'gugur', 'tamat', 'awal'];
for (const k of wajib) if (!DAFTAR[k]) salah.push(`belum ada gambar: ${k}`);
const utama = readFileSync(new URL('../js/utama.js', import.meta.url), 'utf8');
for (const [, k] of utama.matchAll(/latarNanti = [^;]*?'(\w+)'/g)) if (!DAFTAR[k]) salah.push(`belum ada gambar: ${k}`);

// 2. Isi tiap adegan dikenal penggambarnya, dan hasilnya utuh.
const sumber = readFileSync(new URL('../js/ui/adegan.js', import.meta.url), 'utf8');
const dikenal = new Set([...sumber.matchAll(/^  (\w+): (?:\(|c =>)/gm), ...sumber.matchAll(/^BENDA\.(\w+)/gm)].map(m => m[1]));
for (const [k, t] of Object.entries(DAFTAR)) {
  for (const x of t.split(' ').filter((_, i) => i !== 1)) if (!dikenal.has(x.split('.')[0])) salah.push(`${k}: tidak dikenal "${x}"`);
  for (const musim of [0, 3]) cek(`adegan ${k}`, adegan(k, { musim, warna: '#4c7a3f', atap: '#34566b', seed: 7 }));
}

// 3. Potret segala usia, pangkat, klan, dan jabatan.
let n = 0;
for (const klan of [...Object.keys(KLAN), null]) for (const jk of ['L', 'P']) for (const umur of [2, 9, 15, 30, 48, 70]) for (const jabatan of [null, 'okashira', 'kepala', 'ketua']) for (const stress of [0, 90]) {
  cek(`potret ${klan} ${umur}`, potret({ rupa: 1000 + 7919 * ++n, umur, jk, klan, stress, rep: n % 60, pangkat: umur < 12 ? 0 : 1 + (n % 3), sifat: n % 3 ? [] : ['luka', 'retak', 'veteran'], desa: n % 5 ? 'kirimori' : 'lembah', vit: n % 4 ? 90 : 10, nama: 'Uji' }, '', { jabatan }));
}

// 4. Peta desa dan dunia di semua musim dan keadaan.
for (const musim of [0, 1, 2, 3]) {
  for (const desa of ['kirimori', 'tetsugake', 'kuroshio', 'lembah']) for (const kini of [null, 'wabah', 'paceklik', 'turnamen', 'arena']) for (const satu of [false, true]) { const s = pemandangan(desa, musim, true, kini, satu); cek(`peta ${desa} ${musim} ${kini}`, s); if (satu && !s.startsWith('<svg ')) salah.push('gambar simpanan harus satu svg'); }
  for (const status of ['damai', 'siaga', 'perang']) cek(`dunia ${musim} ${status}`, petaDunia(Object.fromEntries(Object.keys(GARIS).map(k => [k, { status }])), musim));
}

console.log(salah.length ? salah.slice(0, 30).join('\n') + `\n${salah.length} masalah gambar.` : `${Object.keys(DAFTAR).length} adegan, ${n} potret, dan semua peta tergambar.`);
process.exit(salah.length ? 1 : 0);
