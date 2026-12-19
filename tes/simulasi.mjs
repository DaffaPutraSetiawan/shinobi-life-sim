// Memainkan ratusan kehidupan otomatis untuk memeriksa aturan kunci dan keseimbangan.
// Jalankan: npm test
import assert from 'node:assert/strict';
import { duniaBaru, pemain, hidup, orang, fase, ATR } from '../js/mesin/keadaan.js';
import { musimBerikutnya, calonPewaris, lanjutPewaris, akhiri } from '../js/mesin/musim.js';
import * as A from '../js/mesin/aksi.js';
import { bukaEvent, jawabEvent } from '../js/mesin/event.js';
import { keTeks, dariTeks } from '../js/mesin/simpan.js';
import { KLAN, DESA_UTAMA } from '../js/data/dunia.js';

const N = +process.argv[2] || 300;
const acakJs = n => Math.floor(Math.random() * n);
const stat = { gen: [], umur: [], pop: [], perang: 0, musim: 0, jonin: 0, chunin: 0, menikah: 0, gameOver: 0, sebab: {}, umurJonin: [], event: {}, tingkat: {}, kudeta: 0, sindikat: 0, puncak: {} };

function layaniEvent(G) {
  let e, n = 0;
  while ((e = bukaEvent(G))) {
    assert(!/seseorang|undefined|\{/.test(e.narasi), `teks event bolong: ${e.kartu.id}: ${e.narasi}`);
    stat.event[e.kartu.id] = (stat.event[e.kartu.id] || 0) + 1;
    const b = e.pilihan.filter(x => !x.kunci);
    assert(b.length, 'event tanpa pilihan: ' + e.kartu.id);
    const h = jawabEvent(G, b[acakJs(b.length)].i);
    assert(!/undefined|NaN/.test(h.teks + h.ubah.join()), h.teks);
    if (++n > 30) throw Error('antrean event tidak habis');
    if (G.gugur) return;
  }
}
// Pemain otomatis yang cukup waras: pulihkan diri, ikut ujian, ambil misi berpeluang baik, sisanya latihan.
function satuAksi(G) {
  const p = pemain(G);
  let h;
  if (fase(p) === 'akademi') h = A.latih(G, ATR[acakJs(5)]);
  else if (p.vit < 45 && p.ryo >= 30) h = A.berobat(G);
  else if (p.vit < 35 || p.stress > 68) h = A.istirahat(G);
  else if (p.umur >= 19 && !p.pasangan && Math.random() < 0.5) { const c = A.cariCalon(G)[0]; if (c) { h = A.lamar(G, c.id); if (h.galat) h = A.dekati(G, c.id); } }
  else if (p.pasangan && !p.anak.length && Math.random() < 0.4) h = A.waktuPasangan(G);
  else if (p.jurus.length < 3 && p.ryo > 80 && Math.random() < 0.3) h = A.racik(G, { nama: 'Uji ' + G.nid, elemen: 'api', fungsi: ['tunggal', 'area', 'kabur'][acakJs(3)], terlarang: Math.random() < 0.15 });
  if (!h || h.galat) {
    const opsi = G.papan.map((m, i) => ({ i, m, j: [...p.jurus, null].sort((a, b) => A.bonusJurus(G, m, b) - A.bonusJurus(G, m, a))[0] })).map(x => ({ ...x, p: A.peluangMisi(G, x.m, x.j).sukses }));
    const baik = opsi.filter(x => x.p > (x.m.ujian ? 0.5 : 0.75)).sort((a, b) => !!b.m.ujian - !!a.m.ujian || A.sulitMisi(b.m) - A.sulitMisi(a.m))[0];
    h = baik && Math.random() < 0.6 ? A.jalankanMisi(G, baik.i, baik.j) : A.latih(G, p.klan ? Object.keys(KLAN[p.klan].bonus)[acakJs(2)] || 'tempur' : ATR[acakJs(5)], G.regu[0]);
    if (h.tingkat) stat.tingkat[h.tingkat] = (stat.tingkat[h.tingkat] || 0) + 1;
  }
  assert(!h.galat, h.galat);
  assert(!/undefined|NaN/.test(JSON.stringify(h)), JSON.stringify(h));
}

let ukuran = 0;
const mulai = performance.now();
for (let i = 0; i < N; i++) {
  const klan = [...Object.keys(KLAN), null][i % 10], desa = klan ? KLAN[klan].desa : DESA_UTAMA[i % 3];
  const G = duniaBaru({ nama: 'Uji', jk: i % 2 ? 'L' : 'P', desa, klan, bakat: [null, 'chakra', 'jenius'][i % 3], benih: 1000 + i });
  let jagaJ = false;
  for (let t = 0; t < 600 && !G.tamat; t++) {
    while (!G.gugur && A.sisaAksi(G) > 0) { satuAksi(G); if (!G.gugur) layaniEvent(G); }
    if (!G.gugur) {
      // Aturan kunci: umur > 40 menurunkan tempur tiap tahun
      const p = pemain(G), t0 = p.atr.tempur, u0 = p.umur;
      musimBerikutnya(G);
      if (!G.gugur && p.umur % 1 === 0 && p.umur > 40) assert(p.atr.tempur < t0 || t0 <= 1);
      if (!G.gugur) layaniEvent(G);
      if (!G.gugur && [12, 16, 20, 30, 40, 50].includes(p.umur)) (stat.puncak[p.umur] ??= []).push([Math.max(...ATR.map(a => p.atr[a])), p.ryo, p.jasa, p.stress, p.vitMaks]);
      if (!jagaJ && p.pangkat === 3) { jagaJ = true; stat.umurJonin.push(p.umur); }
    }
    stat.musim++;
    if (Object.values(G.hub).some(h => h.status === 'perang')) stat.perang++;
    if (G.sindikat) stat.sindikat++;
    const n = hidup(G).length; stat.pop.push(n);
    for (const o of hidup(G)) { assert(o.desa && Number.isFinite(o.umur)); if (o.pasangan) { const q = orang(G, o.pasangan); assert(q?.hidup && q.pasangan === o.id, 'pasangan tidak sinkron'); assert(o.umur >= 18 && q.umur >= 18); } }
    if (G.gugur) {
      const p = orang(G, G.gugur.id);
      stat.umur.push(p.umur); if (p.pangkat === 3) stat.jonin++; if (p.pangkat >= 2) stat.chunin++; if (p.anak.length) stat.menikah++;
      const s = G.gugur.sebab.replace(/".*"/, 'X'); stat.sebab[s] = (stat.sebab[s] || 0) + 1;
      const c = calonPewaris(G);
      if (c.length) { lanjutPewaris(G, c[0].id); assert(pemain(G).umur >= 6); jagaJ = pemain(G).pangkat === 3; } else { akhiri(G); stat.gameOver++; assert(G.tamat); }
    }
  }
  stat.gen.push(G.generasi);
  const teks = keTeks(G); ukuran = Math.max(ukuran, teks.length);
  assert.deepEqual(dariTeks(teks), JSON.parse(JSON.stringify(G)));
}
// Bakar umur selalu memotong vitalitas maksimal secara permanen
{ const G = duniaBaru({ nama: 'B', jk: 'L', desa: 'kirimori', klan: null, benih: 5 }); pemain(G).umur = 15; const v = pemain(G).vitMaks; A.bakarUmur(G); assert.equal(pemain(G).vitMaks, v - 4); assert.equal(A.sisaAksi(G), 4); assert(A.bakarUmur(G).galat); }

const rata = a => (a.reduce((s, x) => s + x, 0) / a.length).toFixed(1);
const L = stat.umur.length;
console.log(`${N} dinasti, ${L} kehidupan, ${stat.musim} giliran, ${((performance.now() - mulai) / 1000).toFixed(1)} detik`);
console.log(`Umur wafat rata-rata ${rata(stat.umur)} | generasi rata-rata ${rata(stat.gen)}, maks ${Math.max(...stat.gen)} | game over ${stat.gameOver}`);
console.log(`Punya anak ${(stat.menikah / L * 100).toFixed(0)}% | Chunin+ ${(stat.chunin / L * 100).toFixed(0)}% | Jonin ${(stat.jonin / L * 100).toFixed(0)}% (umur rata-rata ${rata(stat.umurJonin)})`);
console.log(`Penduduk ${Math.min(...stat.pop)}-${Math.max(...stat.pop)}, rata-rata ${rata(stat.pop)} | musim perang ${(stat.perang / stat.musim * 100).toFixed(0)}% | sindikat ${(stat.sindikat / stat.musim * 100).toFixed(0)}% | save terbesar ${(ukuran / 1024).toFixed(0)} KB`);
console.log('Umur -> atribut puncak, ryo, jasa, stress, vitalitas maks:', Object.entries(stat.puncak).map(([u, r]) => `${u}: ${[0, 1, 2, 3, 4].map(i => Math.round(r.reduce((s, x) => s + x[i], 0) / r.length)).join('/')}`).join('  '));
console.log('Hasil misi', stat.tingkat); console.log('Sebab wafat', stat.sebab); console.log('Event', stat.event);
console.log('Semua pemeriksaan lolos.');
