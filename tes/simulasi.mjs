// Memainkan ratusan kehidupan otomatis untuk memeriksa aturan kunci dan keseimbangan.
// Jalankan: npm test
import assert from 'node:assert/strict';
import { duniaBaru, pemain, hidup, orang, fase, ATR, nikahkan, lahirkan } from '../js/mesin/keadaan.js';
import { musimBerikutnya, calonPewaris, lanjutPewaris, akhiri } from '../js/mesin/musim.js';
import * as A from '../js/mesin/aksi.js';
import { bukaEvent, jawabEvent } from '../js/mesin/event.js';
import { jalankanGelap, bersihkanJejak, peluangGelap, targetAda, bisaGelap } from '../js/mesin/gelap.js';
import { kabur, yangIkut, peluangAmpun, tebusan } from '../js/mesin/buron.js';
import { berangkat, lihatBabak, jawabBabak, bertahap, beratMisi } from '../js/mesin/babak.js';
import { mulaiDuel, jawabDuel, jurusDuel, yakin, MAKS_RONDE } from '../js/mesin/duel.js';
import { GERAK, JENIS } from '../js/data/duel.js';
import * as P from '../js/mesin/politik.js';
import * as O from '../js/mesin/okashira.js';
import * as S from '../js/mesin/sindikat.js';
import * as M from '../js/mesin/mata.js';
import * as K from '../js/mesin/pusaka.js';
import * as D from '../js/mesin/murid.js';
import * as H from '../js/mesin/kisah.js';
import * as T from '../js/mesin/target.js';
import * as B from '../js/mesin/bencana.js';
import * as C from '../js/mesin/cerita.js';
import { CERITA } from '../js/data/cerita.js';
import * as E from '../js/mesin/gema.js';
import * as Anak from '../js/mesin/anak.js';
import { GAYA, KARTU_ANAK } from '../js/data/anak.js';
import { SIFAT, PRIBADI } from '../js/data/sifat.js';
import { GEMA } from '../js/data/gema.js';
import { TARGET } from '../js/data/target.js';
import * as U from '../js/mesin/panduan.js';
import { DIDIK } from '../js/data/murid.js';
import { PUSAKA, MAKS_PUSAKA, BIAYA_TEMPA } from '../js/data/pusaka.js';
import { keTeks, dariTeks } from '../js/mesin/simpan.js';
import { KLAN, DESA_UTAMA } from '../js/data/dunia.js';
import { MISI, RANK } from '../js/data/misi.js';
import { BURON } from '../js/data/buron.js';
import { CERITA as BABAK_CERITA } from '../js/data/babak.js';
import { misiBuka, segarkanPapan } from '../js/mesin/dunia.js';

const N = +process.argv[2] || 300;
const acakJs = n => Math.floor(Math.random() * n);
const stat = { asuh: { kali: 0, cara: {} }, gen: [], umur: [], pop: [], perang: 0, musim: 0, jonin: 0, chunin: 0, menikah: 0, gameOver: 0, sebab: {}, umurJonin: [], event: {}, tingkat: {}, kudeta: 0, sindikat: 0, puncak: {}, gelap: 0, gelapRyo: 0, ganda: [], bersih: [], ampun: [], buron: [], musimBuron: 0, nilai: [], warisanBuron: 0, ulang: [], ulangBuron: [], sering: {}, tahap: {}, duel: {}, jenisDuel: {}, politik: { tantang: 0, naik: 0, turun: 0, musim: 0, umur: [] }, murid: { angkat: 0, latih: 0, lulus: 0, putus: 0, khianat: 0, wafat: 0, lampau: 0, guru: 0, kuat: [], setia: [] }, pusaka: { tempa: 0, lacak: 0, legenda: 0, wafat: 0, punya: 0, jumlah: 0 }, geng: { tantang: 0, naik: 0, turun: 0, musim: 0 }, mata: {}, oka: { mosi: 0, naik: 0, warga: 0, turun: 0, musim: 0, umur: [] } };

// Bot duel: yang cermat mengikuti petunjuk dan memakai jurus, yang asal memilih acak.
function mainDuel(G) {
  const jenis = G.duel.jenis, l = G.duel.lawan, p = pemain(G), rt = a => (a.tempur + a.teknik + a.intrik) / 3, beda = rt(p.atr) - rt(l.atr), vit0 = p.vit;
  let h = { mulai: true }, n = 0;
  while (h.mulai && G.duel) {
    const d = G.duel; if (n === 1) assert.deepEqual(dariTeks(keTeks(G)).duel, JSON.parse(JSON.stringify(d)));
    const balas = Object.keys(GERAK).find(g => GERAK[g].kalahkan === d.tanda.gerak), j = jurusDuel(G)[0];
    h = G.asal ? jawabDuel(G, Object.keys(GERAK)[acakJs(3)]) : j && j.persen > 55 ? jawabDuel(G, 'jurus', j.id) : jawabDuel(G, balas);
    assert(!h.galat, h.galat); assert(++n <= MAKS_RONDE);
  }
  if (!JENIS[jenis].mati) assert(!G.gugur, 'duel bersahabat tidak boleh membunuh');
  const k = `${G.asal ? 'asal  ' : 'cermat'} ${beda > 8 ? 'unggul  ' : beda > -8 ? 'seimbang' : 'kalah   '}`, t = h.tingkat || '?';
  const o = ((stat.duel[k] ??= { n: 0, menang: 0, ronde: 0, mati: 0 })); o.n++; o.ronde += n; if (/Menang|Sukses/.test(t)) o.menang++; if (G.gugur) o.mati++;
  stat.jenisDuel[jenis] = (stat.jenisDuel[jenis] || 0) + 1;
  return h;
}
function layaniEvent(G) {
  let e, n = 0;
  while ((e = bukaEvent(G))) {
    assert(!/seseorang|undefined|\{/.test(e.narasi), `teks event bolong: ${e.kartu.id}: ${e.narasi}`);
    stat.event[e.kartu.id] = (stat.event[e.kartu.id] || 0) + 1;
    const lihat = (pemain(G).lihat ??= {}); lihat[e.kartu.id] = (lihat[e.kartu.id] || 0) + 1;
    const b = e.pilihan.filter(x => !x.kunci);
    assert(b.length, 'event tanpa pilihan: ' + e.kartu.id);
    // Bot kehidupan ganda sering memilih kabur saat disidang
    const lari = e.kartu.id === 'tertangkap' && G.ganda && Math.random() < 0.6 && b.find(x => x.ket?.startsWith('Jadi buronan'));
    let h = jawabEvent(G, (lari || b[acakJs(b.length)]).i);
    if (h.mulai) h = mainDuel(G);
    assert(!/undefined|NaN/.test(h.teks + h.ubah.join()), h.teks);
    if (++n > 30) throw Error('antrean event tidak habis');
    if (G.gugur) return;
  }
}
// Pemain otomatis yang cukup waras: pulihkan diri, ikut ujian, ambil misi berpeluang baik, sisanya latihan.
// Memainkan misi sampai selesai. Bot memilih peluang terbaik, sesekali serakah, dan mundur kalau terdesak.
function jalani(G, x) {
  const berat = bertahap(x.m) && beratMisi(G, x.m);
  { const id = G.papan[x.i].id; if (!G.papan[x.i].ujian) { (stat.misiKe ??= {})[id] = (stat.misiKe[id] || 0) + 1; (pemain(G).ragam ??= []).includes(id) || pemain(G).ragam.push(id); } }
  let h = berangkat(G, x.i, x.j), n = 0;
  while (h.mulai) {
    const b = lihatBabak(G); assert(!/undefined|\{/.test(b.narasi + b.pilihan.map(q => q.teks + q.ket).join()), b.narasi);
    if (n === 1 && Math.random() < 0.05) { const salin = dariTeks(keTeks(G)); assert.deepEqual(lihatBabak(salin), b); }
    const c = b.pilihan.map((q, i) => ({ ...q, i })).filter(q => !q.kunci), top = c.slice().sort((a, b) => b.persen - a.persen)[0], lebih = c.find(q => q.jenis === 'lebih');
    const pick = !G.berani && b.babak === 2 && b.situasi <= -2 && top.persen < 45 ? 'mundur' : lebih && lebih.persen > 60 ? lebih.i : G.asal ? c[acakJs(c.length)].i : top.i;
    h = jawabBabak(G, pick); if (G.duel) h = mainDuel(G); assert(++n <= 3);
  }
  if (berat) { const k = (G.asal ? 'asal ' : G.berani ? 'berani ' : 'hati-hati ') + berat; (stat.tahap[k] ??= {})[h.tingkat] = (stat.tahap[k][h.tingkat] || 0) + 1; }
  assert(G.misi == null);
  return h;
}
function satuAksi(G) {
  const p = pemain(G);
  let h;
  if (fase(p) === 'akademi') h = A.latih(G, ATR[acakJs(5)]);
  else if (p.buron && !G.bosLembah && p.ryo >= tebusan(p) && peluangAmpun(G) > 35 && G.hitung - p.buron.tolak >= 4) { h = A.ajukanAmpun(G); stat.ampun.push(p.buron ? 0 : 1); }
  else if (p.buron && G.politikus !== undefined && G.bosLembah && !S.isKetua(G) && p.buron.nilai >= S.syaratKetua(G) && !S.tungguKetua(G) && p.vit > 60 && S.ketuaLembah(G)) { h = S.tantangKetua(G); assert(h.mulai, h.galat); stat.geng.tantang++; return; }
  else if (M.jabatan(G) && Math.random() < 0.2 && M.kas(G) > 200) {
    const s = M.sasaran(G).filter(d => !G.mata?.[d]), ada = Object.keys(G.mata || {}), adu = M.pasanganAdu(G)[0];
    h = s.length && Math.random() < 0.6 ? M.tanam(G, s[0]) : ada.length && Math.random() < 0.5 ? M.uji(G, ada[0]) : adu ? M.aduDomba(G, ...adu) : A.istirahat(G);
    assert(!h.galat, h.galat); const j = h.judul.startsWith('Mata di') ? 'tanam' : h.judul; stat.mata[j] = (stat.mata[j] || 0) + 1;
  }
  else if (p.buron && p.buron.nilai > (G.bosLembah ? 1100 : 600) && Math.random() < 0.4) h = A.pindahSembunyi(G);
  else if (p.umur >= 14 && K.hilang(G).length && Math.random() < 0.12 && p.ryo > 60) { h = K.lacak(G, K.hilang(G)[0].id); stat.pusaka.lacak++; if (h.mulai) return; }
  else if (D.bisaDidik(p) && !p.didik && Math.random() < 0.08 && D.calonMurid(G).length) { h = D.angkat(G, D.calonMurid(G)[0].id); assert(h.mulai, h.galat); stat.murid.angkat++; return; }
  else if (p.didik && D.murid(G)?.hidup && Math.random() < 0.3) {
    const d = p.didik, o = D.murid(G), s = D.sifatWaris(G)[0];
    h = !d.jurus && o.umur >= 12 && d.setia >= 40 && p.jurus.length ? D.wariskanJurus(G, p.jurus[0]) : !d.sifat && d.setia >= 50 && s ? D.wariskanSifat(G, s) : D.didik(G, G.asal ? 'keras' : ['sabar', 'keras', 'lapangan'][acakJs(3)], G.politikus ? ATR.slice().sort((a, b) => o.atr[b] - o.atr[a])[0] : ATR[acakJs(5)]);
    assert(!h.galat, h.galat); stat.murid.latih++;
  }
  else if (Anak.diRumah(G).length && Math.random() < 0.28 && (G.cara ??= ['abai', 'abai', 'campur', 'campur', ...Object.keys(GAYA)][acakJs(8)]) !== 'abai') {
    const a = Anak.diRumah(G), o = a[acakJs(a.length)]; h = Anak.bersamaAnak(G, o.id, G.cara === 'campur' ? Object.keys(GAYA)[acakJs(4)] : G.cara); assert(!h.galat && !/undefined|NaN|[{}]/.test(h.teks + h.ubah), JSON.stringify(h)); stat.asuh.kali++;
  }
  else if (p.umur >= 18 && !p.tempa && !K.penuh(G) && p.ryo > BIAYA_TEMPA + 150 && Math.random() < 0.1) { h = K.tempa(G, Object.keys(PUSAKA)[acakJs(8)], ''); stat.pusaka.tempa++; }
  else if (p.vit < 45 && p.ryo >= A.biayaKlinik(G)) h = A.berobat(G);
  else if (p.vit < 35 || p.stress > 68) h = A.istirahat(G);
  else if (G.ganda && bisaGelap(p) && Math.random() < 0.45) {
    // Bot kehidupan ganda: bersihkan jejak saat panas, selain itu ambil kontrak terbaik. Versi ceroboh tidak pernah bersih-bersih.
    if (p.curiga > 55 && !G.ceroboh) h = bersihkanJejak(G);
    else { const k = G.gelap.map((x, i) => ({ i, ok: targetAda(G, x), p: targetAda(G, x) ? peluangGelap(G, x).sukses : 0 })).filter(x => x.ok && x.p > 0.6).at(-1); if (k) { const r0 = p.ryo; h = jalankanGelap(G, k.i); stat.gelap++; stat.gelapRyo += p.ryo - r0; } }
  }
  else if (G.politikus && p.pangkat === 3 && !p.buron && Math.random() < 0.35) {
    if (O.layakOkashira(G) && !O.okashira(G) && !O.tungguMosi(G) && orang(G, G.desa[p.desa].pemimpin)?.hidup && O.peluangMosi(G) > 50) { h = O.ajukanMosi(G); stat.oka.mosi++; return assert(!h.galat, h.galat); }
    if (p.rep >= 35 && !O.okashira(G) && Math.random() < 0.4) { h = O.temuiKlan(G, O.klanDesa(p.desa).filter(k => k !== p.klan)[acakJs(2)]); return assert(!h.galat); }
    if (p.klan && !O.okashira(G) && !P.kepalaKlan(G) && P.syaratKepala(G).every(s => s.ada) && P.peluangSuara(G, orang(G, G.klan[p.klan].kepala)) > 50) { h = P.tantang(G); assert(h.mulai); stat.politik.tantang++; return; }
    h = p.ryo > 400 ? P.bantuKeluarga(G) : Math.random() < 0.5 ? P.lobi(G) : P.latihMuda(G);
  }
  else if (p.umur >= 19 && !p.pasangan && Math.random() < 0.5) { const c = A.cariCalon(G)[0]; if (c) { h = A.lamar(G, c.id); if (h.galat) h = A.dekati(G, c.id); } }
  else if (p.pasangan && orang(G, p.pasangan).desa === p.desa && !p.anak.length && Math.random() < 0.4) h = A.waktuPasangan(G);
  else if (p.jurus.length < 3 && p.ryo > 80 && Math.random() < 0.3) h = A.racik(G, { nama: 'Uji ' + G.nid, elemen: 'api', fungsi: ['tunggal', 'area', 'kabur'][acakJs(3)], terlarang: Math.random() < 0.15 });
  if (!h || h.galat) {
    const opsi = G.papan.map((m, i) => ({ i, m, j: [...p.jurus, null].sort((a, b) => A.bonusJurus(G, m, b) - A.bonusJurus(G, m, a))[0] })).map(x => ({ ...x, p: A.peluangMisi(G, x.m, x.j).sukses }));
    // Misi bertahap dinilai dari label beratnya, misi biasa dari peluangnya
    const layak = x => (bertahap(x.m) ? (G.berani ? ['Ringan', 'Seimbang', 'Sulit'] : ['Ringan', 'Seimbang']).includes(beratMisi(G, x.m)) : x.p > 0.75);
    const baik = opsi.filter(layak).sort((a, b) => !!b.m.ujian - !!a.m.ujian || A.sulitMisi(b.m) - A.sulitMisi(a.m))[0];
    h = baik && Math.random() < 0.6 ? jalani(G, baik) : A.latih(G, p.klan ? Object.keys(KLAN[p.klan].bonus)[acakJs(2)] || 'tempur' : ATR[acakJs(5)], G.regu[0]);
    if (h.tingkat) stat.tingkat[h.tingkat] = (stat.tingkat[h.tingkat] || 0) + 1;
  }
  assert(!h.galat, h.galat);
  assert(!/undefined|NaN/.test(JSON.stringify(h)), JSON.stringify(h));
}

let ukuran = 0;
const mulai = performance.now();
for (let i = 0; i < N; i++) {
  const klan = [...Object.keys(KLAN), null][i % 10], desa = klan ? KLAN[klan].desa : DESA_UTAMA[i % 3];
  const G = duniaBaru({ nama: 'Uji', jk: i % 2 ? 'L' : 'P', desa, klan, bakat: [null, 'chakra', 'jenius'][i % 3], benih: 1000 + i, era: ['damai', 'perang', 'sindikat'][Math.floor(i / 2) % 3], tutor: i % 5 === 0 });
  G.ganda = i % 2 === 1; G.ceroboh = i % 4 === 3; G.berani = i % 3 === 1; G.asal = i % 3 === 2; G.politikus = i % 2 === 0; G.bosLembah = i % 4 === 1;
  let jagaJ = false;
  for (let t = 0; t < 600 && !G.tamat; t++) {
    while (!G.gugur && A.sisaAksi(G) > 0) { satuAksi(G); if (!G.gugur) layaniEvent(G); }
    if (!G.gugur) {
      // Aturan kunci: umur > 40 menurunkan tempur tiap tahun
      const p = pemain(G), asli = () => p.atr.tempur - (p.pusaka?.a === 'tempur' ? p.pusaka.n : 0), t0 = asli();
      musimBerikutnya(G);
      if (!G.gugur && p.umur % 1 === 0 && p.umur > 40) assert(asli() < t0 || t0 <= 1);
      if (!G.gugur) layaniEvent(G);
      if (!G.gugur && G.generasi === 1 && [12, 16, 20, 25, 30, 40, 50].includes(p.umur)) (stat.puncak[p.umur] ??= []).push([Math.max(...ATR.map(a => p.atr[a])), p.ryo, p.jasa, p.stress, p.vitMaks]);
      if (!jagaJ && p.pangkat === 3) { jagaJ = true; stat.umurJonin.push(p.umur); }
    }
    stat.musim++;
    { const s = (stat.cerita ??= { mulai: 0, bab2: 0, tamat: 0, diteruskan: 0, umurTamat: [], akhir: {} }), c = G.cerita; if (G.gugur && c && !c.dihitung) { const n = c.jejak.length; if (n === 3) { c.dihitung = 1; s.tamat++; s.umurTamat.push(pemain(G).umur - (G.hitung - c.kapan) / 4); if (new Set(c.oleh.map(o => o.id)).size > 1) s.diteruskan++; const k = `${c.kunci}/${c.jejak[2]}`; s.akhir[k] = (s.akhir[k] || 0) + 1; } }
      if (c) { assert(c.oleh.length === c.jejak.length && c.jejak.length <= 3 && !!c.warisan === (c.jejak.length === 3)); for (const b of C.ringkasCerita(G)) assert(!/undefined|NaN|\{/.test(b.teks) && / (kamu|ibumu|ayahmu|kakekmu|nenekmu|leluhurmu) /.test(b.teks), b.teks); if (c.jejak.length === 1 && !c.h1) { c.h1 = 1; s.mulai++; } if (c.jejak.length === 2 && !c.h2) { c.h2 = 1; s.bab2++; } } }
    { const s = (stat.gema ??= { tanam: 0, tiba: 0, kepadaAnak: 0, menunggu: [], jenis: {} }), kini = (G.gemaLalu ??= {}, new Map(G.gema.map(x => [`${x.id}/${x.jejak}/${x.tahun}`, x]))); assert(kini.size === G.gema.length && G.gema.length <= 6); for (const t of E.ringkasGema(G)) assert(!/undefined|NaN|[{}]/.test(t), t);
      for (const [k, x] of kini) if (!(k in G.gemaLalu)) { G.gemaLalu[k] = x.oleh.id; s.tanam++; } for (const k of Object.keys(G.gemaLalu)) if (!kini.has(k) && G.gemaLalu[k]) { s.tiba++; if (G.gemaLalu[k] !== G.pemain) s.kepadaAnak++; const j = k.split('/').slice(0, 2).join('/'); s.jenis[j] = (s.jenis[j] || 0) + 1; G.gemaLalu[k] = 0; } s.menunggu.push(G.gema.length); }
    { const k = G.krisis, s = (stat.krisis ??= { wabah: 0, paceklik: 0, musim: 0, korban: [], juara: 0, turnamen: 0 }); if (k) { s.musim++; assert(k.jenis === 'paceklik' ? k.sisa > 0 : Object.values(k.kena).every(n => n > 0) && Object.keys(k.kena).length); if (k.sejak !== G.catatKrisis) { G.catatKrisis = k.sejak; s[k.jenis]++; G.korbanKini = k; } }
      if (!k && G.korbanKini) { if (G.korbanKini.jenis === 'wabah') s.korban.push(G.korbanKini.korban); G.korbanKini = null; }
      if (G.turnamen && G.musim === 2) assert(G.turnamen.juara || !hidup(G).length, 'turnamen tanpa juara'); if (B.sedangTurnamen(G)) s.turnamen++; if (G.gugur) s.juara += pemain(G).juara || 0; }
    { const p = pemain(G); if (T.perluTarget(G)) { const a = T.tawaran(G); assert(a.length <= 3 && new Set(a).size === a.length); assert.deepEqual(T.tawaran(G), a, 'tawaran harus tetap'); if (a.length) { const t = a[acakJs(a.length)]; assert(T.pilihTarget(G, t.id).ok); ((stat.target ??= {})[t.id] ??= { ambil: 0, dapat: 0 }).ambil++; } else T.tanpaTarget(G); }
      if (p.target) { const k = T.kemajuan(G); assert(k.nilai >= 0 && k.nilai <= k.maks); }
      const l = U.pelajaran(G); if (l) { assert(!/[{}]|undefined/.test(l.teks)); stat.pelajaran = (stat.pelajaran || 0) + 1; if (l.umur === 9 && !l.sudah && !G.antre.length) { assert(U.mulaiLatihanDuel(G).mulai); layaniEvent(G); assert(G.kali.berpasangan, 'duel pelajaran tidak muncul'); assert(U.kerjakan(G, 'jawab')); } else if (l.aksi[0]) U.kerjakan(G, l.aksi[0]); if (!G.gugur) assert(U.pelajaran(G).sudah || l.umur === 9); } if (G.generasi > 1) assert(!U.pelajaran(G)); }
    { const p = pemain(G), m = D.murid(G);
      if (p.didik && !G.gugur) { assert(m?.hidup && m.desa === p.desa && !p.buron && p.pasangan !== m.id, 'murid tidak sah'); assert(p.didik.setia >= 0 && p.didik.setia <= 100); }
      for (const r of p.lulusan || []) { const o = orang(G, r.id); assert(p.pasangan !== r.id); if (!r.dihitung && r.status === 'lulus' && o?.hidup) { r.dihitung = true; stat.murid.kuat.push(Math.max(...ATR.map(a => o.atr[a]))); stat.murid.setia.push(r.setia); assert(o.umur >= 18); } }
      if (G.gugur) for (const r of p.lulusan || []) { stat.murid[r.status]++; if (r.lampau) stat.murid.lampau++; } }
    { const p = pemain(G), q = p.pusaka, a = Object.values(G.pusaka); assert(a.length <= MAKS_PUSAKA, 'pusaka kebanyakan');
      for (const s of ATR) assert(p.atr[s] >= 1 && p.atr[s] <= 100, `${s} ${p.atr[s]}`);
      if (q) { const x = G.pusaka[q.id]; assert(x && !x.hilang && p.umur >= 12, 'memakai pusaka yang tidak ada'); assert(x.pemakai.some(o => o.id === p.id)); }
      for (const x of a) { assert(x.riwayat.length && x.riwayat.length <= 14 && !/undefined|null|NaN/.test(JSON.stringify(x.riwayat) + K.ketBonus(x))); if (K.legenda(x) && !x.hitungLegenda) { x.hitungLegenda = true; stat.pusaka.legenda++; } }
      if (!G.gugur && p.umur >= 12 && !q && K.milik(G).length) { const r = { ...p.atr }; assert(K.pakai(G, K.milik(G)[0].id).ok); K.simpanPusaka(G); for (const s of ATR) assert(Math.abs(r[s] - p.atr[s]) < 0.11, 'bonus pusaka tidak tercabut utuh'); K.pakai(G, K.milik(G)[0].id); }
    }
    { const p = pemain(G), k = S.isKetua(G); if (k && !p.pernahKetua) { p.pernahKetua = true; stat.geng.naik++; } if (k) stat.geng.musim++; if (p.sedangKetua && !k && !G.gugur) stat.geng.turun++; p.sedangKetua = k;
      if (!k && !G.gugur) assert(G.geng?.ketua !== p.id); for (const d of Object.keys(G.mata || {})) { assert(G.mata[d].mutu > 0); if (G.mata[d].ganda) stat.mata.musimGanda = (stat.mata.musimGanda || 0) + 1; }
      if (k && !G.gugur && S.bisaMemimpin(G)) { const opsi = [...S.KEPUTUSAN_GENG.map(x => [x, null]), ...S.KEPUTUSAN_DESA.flatMap(x => DESA_UTAMA.map(d => [x, d]))].filter(([x, d]) => !S.kunciGeng(G, x, d)), [x, d] = (S.geng(G).setia < 45 && opsi.find(([q]) => q.id === 'bagi')) || opsi[acakJs(opsi.length)], h = S.pimpin(G, x.id, d); assert(!h.galat && !/undefined|NaN/.test(JSON.stringify(h)), JSON.stringify(h)); stat.geng[x.id] = (stat.geng[x.id] || 0) + 1; } }
    { const p = pemain(G), o = O.okashira(G); assert(!o || !P.kepalaKlan(G), 'tidak boleh merangkap'); if (o && !p.pernahOka) { p.pernahOka = true; stat.oka.naik++; stat.oka.umur.push(p.umur); if (!p.klan) stat.oka.warga++; } if (o) stat.oka.musim++; if (p.sedangOka && !o && !G.gugur) stat.oka.turun++; p.sedangOka = o;
      if (o && !G.gugur && O.bisaMemerintah(G)) { const opsi = [...O.DALAM.map(k => [k, null]), ...O.LUAR.flatMap(k => DESA_UTAMA.filter(d => d !== p.desa).map(d => [k, d]))].filter(([k, d]) => !O.kunciPerintah(G, k, d) && (k.id !== 'perang' || Math.random() < 0.15)); assert(opsi.every(([k, d]) => typeof O.ketKeputusan(G, k, d) === 'string')); const cari = id => opsi.find(([k]) => k.id === id);
        const [k, d] = (!G.asal && O.rataPuas(G) < 40 && cari('klan')) || (!G.asal && p.dukungan < 45 && cari('rakyat')) || opsi[acakJs(opsi.length)]; const h = O.perintahkan(G, k.id, d); assert(!h.galat && !/undefined|NaN/.test(JSON.stringify(h)), JSON.stringify(h)); stat.oka[k.id] = (stat.oka[k.id] || 0) + 1; } }
    { const p = pemain(G), kep = P.kepalaKlan(G); assert(!kep || (p.klan && !p.buron));
      for (const k of Object.keys(KLAN)) { const o = orang(G, G.klan[k].kepala); if (!G.gugur && o) assert(o.klan === k, 'kepala klan tidak sah'); }
      if (kep && !p.pernahKepala) { p.pernahKepala = true; stat.politik.naik++; stat.politik.umur.push(p.umur); } if (kep) stat.politik.musim++; if (p.sedangKepala && !kep && !G.gugur) stat.politik.turun++; p.sedangKepala = kep;
      if (P.bisaMemutuskan(G) && !G.gugur) { const k = P.KEPUTUSAN.filter(x => !P.kunciKeputusan(G, x)); const x = p.dukungan < 40 ? k.find(q => q.id === 'ringan') || k[acakJs(k.length)] : k[acakJs(k.length)]; const h = P.putuskan(G, x.id); assert(!h.galat && !/undefined|NaN/.test(JSON.stringify(h)), JSON.stringify(h)); stat.politik[x.id] = (stat.politik[x.id] || 0) + 1; } }
    { const p = pemain(G); assert((p.desa === 'lembah') === !!p.buron, 'desa dan status buronan tidak sinkron');
      if (p.buron) { stat.musimBuron++; stat.nilai.push(p.buron.nilai); assert(!p.curiga && !G.gelap.length); assert(G.gugur || G.papan.every(m => m.buron)); p.pernahBuron = true; } else assert(G.papan.every(m => !m.buron)); }
    { const e = ((stat.era ??= {})[G.era] ??= { musim: 0, perang: 0, sindikat: 0, pop: 0, umur: [], jonin: [], gen: [] }); e.musim++; e.perang += Object.values(G.hub).some(h => h.status === 'perang') ? 1 : 0; e.sindikat += G.sindikat ? 1 : 0; e.pop += hidup(G).length; if (G.gugur) e.umur.push(orang(G, G.gugur.id).umur); if (pemain(G).pangkat === 3 && !pemain(G).catatJonin) { pemain(G).catatJonin = true; if (G.generasi === 1) e.jonin.push(pemain(G).umur); } }
    if (Object.values(G.hub).some(h => h.status === 'perang')) stat.perang++;
    if (G.sindikat) stat.sindikat++;
    const n = hidup(G).length; stat.pop.push(n);
    for (const o of hidup(G)) { assert(o.desa && Number.isFinite(o.umur)); if (o.pasangan) { const q = orang(G, o.pasangan); assert(q?.hidup && q.pasangan === o.id, 'pasangan tidak sinkron'); assert(o.umur >= 18 && q.umur >= 18); } }
    if (G.gugur) {
      const p = orang(G, G.gugur.id);
      assert(p.curiga >= 0 && p.curiga <= 100); (G.ganda ? stat.ganda : stat.bersih).push([p.umur, p.lihat?.tertangkap || 0, p.gelapKe || 0, G.ceroboh ? 1 : 0]);
      if (!G.ganda) assert(!p.tertangkap);
      if (p.pernahBuron) stat.buron.push(p.umur);
      if (p.lihat && p.umur > 40) { const n = Object.values(p.lihat); (p.pernahBuron ? stat.ulangBuron : stat.ulang).push([n.length, Math.max(...n), n.reduce((a, b) => a + b, 0)]); const w = Object.keys(p.lihat).sort((a, b) => p.lihat[b] - p.lihat[a])[0]; stat.sering[w] = (stat.sering[w] || 0) + 1; }
      if (p.umur >= 40) (stat.ragam ??= []).push((p.ragam || []).length);
      stat.umur.push(p.umur); if (p.pangkat === 3) stat.jonin++; if (p.pangkat >= 2) stat.chunin++; if (p.anak.length) stat.menikah++;
      const s = G.gugur.sebab.replace(/".*"/, 'X').replace(/melawan .*/, 'melawan X'); stat.sebab[s] = (stat.sebab[s] || 0) + 1;
      const c = calonPewaris(G); stat.pusaka.wafat++; { const n = Object.values(G.pusaka).length; stat.pusaka.jumlah += n; if (n) stat.pusaka.punya++; }
      const dariBuron = !!p.buron;
      if (c.length) { const w = c[0], s = Anak.asuh(G, w), r = stat.asuh.cara[G.cara || 'abai'] ??= { n: 0, dekat: 0, puncak: 0, dewasa: 0, sifat: {} }; r.n++; r.dekat += s.dekat; if (w.umur >= 18) { r.dewasa++; r.puncak += Math.max(...ATR.map(x => w.atr[x])); } const f = w.sifat.find(x => PRIBADI.includes(x)); if (f) r.sifat[f] = (r.sifat[f] || 0) + 1; assert(!/undefined|NaN/.test(Anak.teksBekal(G, w))); assert(s.dekat >= 0 && s.dekat <= 100 && new Set(s.kartu).size === s.kartu.length); lanjutPewaris(G, c[0].id); assert(pemain(G).umur >= 6); { const q = pemain(G); assert(!q.buron && q.desa !== 'lembah' && (!dariBuron || !q.curiga), 'pewaris harus hidup normal'); if (dariBuron) stat.warisanBuron++; } jagaJ = pemain(G).pangkat === 3; if (pemain(G).guru) stat.murid.guru++; } else { akhiri(G); stat.gameOver++; assert(G.tamat); }
    }
  }
  for (const s of G.silsilah) for (const c of s.capaian) stat.target[TARGET.find(t => t.nama === c).id].dapat++;
  stat.gen.push(G.generasi); stat.era[G.era].gen.push(G.generasi);
  { const a = H.barisKisah(G); assert.equal(a.length, G.silsilah.length + (G.tamat ? 0 : 1)); for (const s of a) { assert(s.o && s.kisah.length <= 8 && s.sebutan && Number.isFinite(s.lahir)); assert(!/undefined|NaN|null|\{/.test(s.kisah.map(k => k.teks).join() + H.akhirHidup(s)), JSON.stringify(s.kisah)); assert(s.kisah.every((k, i) => !i || k.n >= s.kisah[i - 1].n)); stat.kisah = (stat.kisah || 0) + s.kisah.length; stat.baris = (stat.baris || 0) + 1; } const j = H.julukanKeluarga(G, a); (stat.julukan ??= {})[j] = (stat.julukan[j] || 0) + 1; }
  const teks = keTeks(G); ukuran = Math.max(ukuran, teks.length);
  assert.deepEqual(dariTeks(teks), JSON.parse(JSON.stringify(G)));
}
// Simpanan v0.1 tanpa data kehidupan ganda tetap bisa dimuat dan dilanjutkan
{ const G = duniaBaru({ nama: 'L', jk: 'P', desa: 'kuroshio', klan: 'elang', benih: 9 }); delete G.gelap; delete pemain(G).curiga; pemain(G).umur = 15; pemain(G).pangkat = 1; const B = dariTeks(keTeks(G)); assert(B && B.gelap.length === 0); B.antre = []; musimBerikutnya(B); assert(B.gelap.length > 0 && pemain(B).curiga === 0); }
// Aturan keluarga: Trust 70 ikut kabur, di bawah itu tinggal
for (const trust of [80, 40]) {
  const G = duniaBaru({ nama: 'K', jk: 'L', desa: 'kirimori', klan: null, benih: 21 }), p = pemain(G); p.umur = 34; p.pangkat = 2;
  const s = hidup(G).find(o => o.jk === 'P' && o.umur > 22 && o.umur < 38 && o.desa === 'kirimori'); const l = orang(G, s.pasangan); if (l) l.pasangan = null; nikahkan(p, s); p.relasi[s.id] = { trust, rival: 0 };
  const k = lahirkan(G, p, s); k.umur = 5; kabur(G);
  assert.equal(s.desa, trust >= 70 ? 'lembah' : 'kirimori'); assert.equal(k.desa, s.desa); assert.equal(s.pasangan, p.id); assert.equal(p.desa, 'lembah');
  G.gugur = { id: p.id, sebab: 'uji' }; p.hidup = false; p.mati = { tahun: 1, umur: 34, sebab: 'uji' }; lanjutPewaris(G, k.id);
  assert.equal(k.desa, 'kirimori'); assert(!k.buron);
}
// Pewaris dewasa yang ikut ke lembah juga pulang dan hidup normal, termasuk di simpanan lama
for (const lamaSimpan of [false, true]) {
  const G = duniaBaru({ nama: 'D', jk: 'L', desa: 'kirimori', klan: null, benih: 33 }), p = pemain(G); p.umur = 44; p.pangkat = 2;
  const s = hidup(G).find(o => o.jk === 'P' && o.umur > 30 && o.desa === 'kirimori' && !p.ortu.includes(o.id)); const l = orang(G, s.pasangan); if (l) l.pasangan = null; nikahkan(p, s); p.relasi[s.id] = { trust: 90, rival: 0 };
  const k = lahirkan(G, p, s); k.umur = 17; k.pangkat = 1; kabur(G); assert.equal(k.desa, 'lembah');
  G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); lanjutPewaris(G, k.id);
  let H = G;
  if (lamaSimpan) { k.desa = s.desa = 'lembah'; k.buron = { asal: 'kirimori', nilai: 90, warisan: true, tolak: -99 }; G.papan = []; H = dariTeks(keTeks(G)); }
  const q = pemain(H); assert.equal(q.desa, 'kirimori'); assert(!q.buron && !q.curiga); assert.equal(orang(H, s.id).desa, 'kirimori'); assert(H.regu.length === 2 && H.papan.every(m => !m.buron));
  musimBerikutnya(H);
}
function matikanUji(o) { o.hidup = false; o.mati = { tahun: 1, umur: 44, sebab: 'uji' }; }
// Simpanan lama yang masih memuat kartu atau duel rival akademi tidak macet
{ const G = duniaBaru({ nama: 'R', jk: 'L', desa: 'kirimori', klan: null, benih: 4 }); G.antre = [{ id: 'rival', ctx: {} }]; G.duel = { sumber: { event: 'rival' } }; const B = dariTeks(keTeks(G)); assert.equal(B.duel, null); assert.equal(bukaEvent(B), null); musimBerikutnya(B); }
// Jurus terlarang tidak boleh membunuh di duel persahabatan, walau vitalitas maksimalnya hampir habis
for (const [jenis, maks, ada] of [['latih', 2, 0], ['murid', 4, 0], ['latih', 6, 1], ['dendam', 2, 1]]) {
  const G = duniaBaru({ nama: 'T', jk: 'L', desa: 'kirimori', klan: null, benih: 8 }), p = pemain(G); p.umur = 60; p.vitMaks = p.vit = maks;
  G.jurus.x = { id: 'x', nama: 'X', elemen: 'api', fungsi: 'tunggal', terlarang: true, daya: 20, eksposur: {} }; p.jurus = ['x'];
  mulaiDuel(G, jenis, { event: 'berpasangan', pilihan: 0, ctx: { target: hidup(G).find(o => o.id !== p.id && o.umur > 20).id } });
  assert.equal(jurusDuel(G).length, ada, `${jenis} ${maks}`);
  if (ada && !JENIS[jenis].mati) { jawabDuel(G, 'jurus', 'x'); assert(!G.gugur); }
}
// Cerita klan: semua gabungan pilihan jalan, teksnya utuh, dan warisannya sampai ke anak
{ let jalur = 0;
  for (const [k, c] of Object.entries(CERITA)) {
    assert.equal(c.bab.length, 3); const desa = KLAN[k]?.desa || 'kuroshio', akhir = new Set();
    for (const b of c.bab) { assert(b.pilihan.length === 3 && b.pilihan.filter(x => !x.jika).length >= 2, `${k} bisa buntu`); if (b.balas) assert.deepEqual(Object.keys(b.balas).sort(), c.bab[c.bab.indexOf(b) - 1].pilihan.map(x => x.jejak).sort()); }
    for (let kode = 0; kode < 27; kode++) {
      const G = duniaBaru({ nama: 'C', jk: 'P', desa, klan: KLAN[k] ? k : null, benih: 60 + kode }), p = pemain(G); p.umur = 45; p.pangkat = 2; p.ryo = 900;
      const s = hidup(G).find(o => o.jk === 'L' && o.umur > 24 && o.umur < 50 && o.desa === desa); const l = orang(G, s.pasangan); if (l) l.pasangan = null; nikahkan(p, s);
      const a = lahirkan(G, p, s); a.umur = 20; a.pangkat = 1; let utuh = true, q = p;
      for (let i = 0; i < 3 && utuh; i++) {
        if (i === 2 && kode % 2) { G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); p.umur = 45; lanjutPewaris(G, a.id); q = a; } // separuh jalur diteruskan anak
        G.hitung += 48; G.tahun += 12; q.vit = 90; q.vitMaks = 100; assert(C.siapBab(G), `${k} bab ${i + 1} tidak datang`);
        G.antre = []; for (let n = 0; n < 300 && !G.antre.length; n++) C.ceritaMusiman(G);
        const e = bukaEvent(G), j = Math.floor(kode / 3 ** i) % 3; assert.equal(e.kartu.id, `cerita_${k}_${i + 1}`); assert(!/seseorang|undefined|[{}]/.test(e.narasi + JSON.stringify(e.pilihan.map(x => [x.teks, x.ket, x.kunci]))), e.narasi);
        if (e.pilihan[j].kunci) { utuh = false; break; }
        const kuat = { ...q.atr }, h = jawabEvent(G, j); assert(!/seseorang|undefined|[{}]/.test(h.teks + h.ubah), h.teks); assert.equal(C.babSelesai(G), i + 1);
        if (i === 2) { const w = G.cerita.warisan; akhir.add(w.nama); jalur++; for (const [t, n] of Object.entries(w.bonus)) if (ATR.includes(t)) assert(Math.abs(q.atr[t] - Math.max(1, Math.min(100, kuat[t] + n))) < 3.1, `${k} ${t}`);
          if (q === p) { const v = { ...a.atr }, m = a.vitMaks; G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); lanjutPewaris(G, a.id); for (const [t, n] of Object.entries(w.bonus)) if (ATR.includes(t)) assert(Math.abs(a.atr[t] - Math.max(1, v[t] + n)) < 0.01, `${k} ${t} tidak turun ke anak`); else if (t === 'vitMax') assert.equal(a.vitMaks, Math.min(120, m + n)); }
          assert(!C.siapBab(G)); const t = C.ringkasCerita(G).map(b => b.teks).join(' '); assert(!/undefined|NaN|null/.test(t), t); assert(q === p ? /ibumu/.test(t) : /ibumu/.test(t) && /kamu/.test(t), t); }
      }
    }
    assert.equal(akhir.size, 3, `${k} punya akhir yang tidak bisa dicapai`);
  }
  assert(jalur > 150); }
// Misi: semua punya penutup, Rank B ke atas punya cerita tiga babak, dan misi khusus hanya muncul di waktunya
{ for (const m of [...MISI, ...BURON]) { assert(m.akhir?.length === 2 && m.teks && m.nama, m.id); assert(['D', 'C'].includes(m.rank) !== !!BABAK_CERITA[m.id], `${m.id} cerita babak`); if (BABAK_CERITA[m.id]) { const c = BABAK_CERITA[m.id]; assert(c.n.length === 3 && (c.lebih || c.duel), m.id); assert(m.musuh || !/\{musuh\}/.test(c.n.join('')), `${m.id} menyebut musuh`); } }
  assert.equal(new Set([...MISI, ...BURON].map(m => m.id)).size, MISI.length + BURON.length);
  for (const r of Object.keys(RANK)) assert.equal(new Set(MISI.filter(m => m.rank === r && !m.jika).map(m => m.utama)).size, 5, `Rank ${r} harus punya misi untuk semua atribut`);
  const G = duniaBaru({ nama: 'M', jk: 'L', desa: 'kirimori', klan: null, benih: 71 }), p = pemain(G); p.umur = 25; const lihat = new Set(), ulang = [];
  for (const pangkat of [1, 2, 3]) { p.pangkat = pangkat; let lama = []; for (let i = 0; i < 60; i++) { G.hitung++; G.musim = i % 4; G.papan = []; const b = B.sedangTurnamen(G); segarkanPapan(G); const a = G.papan.filter(m => !m.ujian).map(m => m.id); assert.equal(new Set(a).size, a.length); assert(a.length >= 4 || pangkat < 2); for (const id of a) { const d = MISI.find(m => m.id === id); assert(misiBuka(G, d), `${id} muncul di waktu yang salah`); assert(!d.jika || d.jika.musim == null || d.jika.musim === G.musim); assert(d.jika?.desa !== 'kuroshio'); lihat.add(id); } ulang.push(a.filter(x => lama.includes(x)).length / a.length); lama = a; } }
  const biasa = MISI.filter(m => !m.jika || m.jika.musim != null || m.jika.desa === 'kirimori'); assert(biasa.every(m => lihat.has(m.id)), `tidak pernah muncul: ${biasa.filter(m => !lihat.has(m.id)).map(m => m.id)}`); stat.papanUlang = ulang.reduce((a, b) => a + b, 0) / ulang.length; }
// Membesarkan anak: tiap cara mendidik menumbuhkan sifatnya, dekat dan jauh berbeda, dan bekalnya sampai saat jadi pewaris
{ const keluarga = (benih, n = 1) => { const G = duniaBaru({ nama: 'A', jk: 'P', desa: 'kirimori', klan: null, benih }), p = pemain(G); p.umur = 30; p.pangkat = 2; p.ryo = 900; const s = hidup(G).find(o => o.jk === 'L' && o.umur > 24 && o.umur < 45 && o.desa === 'kirimori'); const l = orang(G, s.pasangan); if (l) l.pasangan = null; nikahkan(p, s); return [G, p, Array.from({ length: n }, () => { const a = lahirkan(G, p, s); a.sifat = []; return a; })]; };
  for (const [g, x] of Object.entries(GAYA)) for (const dekat of [90, 40]) {
    const [G, p, [a]] = keluarga(300); a.umur = 9.5; Anak.asuh(G, a).dekat = dekat; a.asuh.poin[g] = 9; assert.equal(Anak.arahSifat(a), x.sifat[dekat > 50 ? 0 : 1]);
    a.umur = 10; Anak.ulangTahunAnak(G, a); assert.deepEqual(a.sifat, [x.sifat[dekat > 50 ? 0 : 1]]); a.umur = 16; Anak.ulangTahunAnak(G, a); assert.deepEqual(a.sifat.slice().sort(), x.sifat.slice().sort()); assert.equal(Anak.umurSifat(a), null);
    a.umur = 20; a.pangkat = 1; const v = { ...a.atr }, rep = p.rep = 50; G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); lanjutPewaris(G, a.id); for (const k of ATR) assert.equal(Math.round(a.atr[k] - v[k]), (dekat > 75 ? 2 : 0) + (x.atribut.includes(k) ? 3 : 0), `${g} ${k}`); assert(a.rep > 0);
  }
  { const [G, p, [a]] = keluarga(301); a.umur = 20; a.pangkat = 1; a.rep = 0; Anak.asuh(G, a).dekat = 10; p.rep = 80; G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); lanjutPewaris(G, a.id); assert.equal(a.rep, 0); }
  for (const k of KARTU_ANAK) for (let j = 0; j < 3; j++) { const [G, p, [a, b]] = keluarga(302 + j, 2); a.umur = k.umur[0]; b.umur = Math.max(4, k.umur[0] - 1); Anak.asuh(G, a); G.antre = [{ id: `anak_${k.id}`, ctx: { target: a.id, saudara: k.saudara ? b.id : undefined } }]; const e = bukaEvent(G); assert(e, k.id); assert(!/seseorang|undefined|[{}]/.test(e.narasi + JSON.stringify(e.pilihan.map(x => [x.teks, x.ket])))); assert(/Didikan/.test(e.pilihan[j].ket), k.id); const h = jawabEvent(G, j); assert(!/seseorang|undefined|NaN|[{}]/.test(h.teks + h.ubah), h.teks); assert(Object.values(a.asuh.poin).reduce((x, y) => x + y) > 0); if (k.saudara) assert(Object.values(b.asuh.poin).reduce((x, y) => x + y) > 0); }
  { const [G, p, [a]] = keluarga(310); a.umur = 5; const u = []; for (let i = 0; i < 4; i++) { const h = Anak.bersamaAnak(G, a.id, 'hangat'); u.push(h.galat ? null : a.asuh.dekat); } assert(u[0] - 45 > u[1] - u[0] && u[3] === null, 'waktu kedua harus berkurang hasilnya'); assert(Anak.bersamaAnak(G, p.id, 'hangat').galat); }
}
// Pilihan yang berbuntut panjang: setiap akibat datang, teksnya utuh, juga saat yang menerima adalah anaknya
{ const T0 = /seseorang|undefined|NaN|[{}]/;
  for (const g of GEMA) for (let i = 0; i < 3; i++) for (let j = 0; j < g.pilihan[i].balas.pilihan.length; j++) for (const anak of [false, true]) {
    const lembah = g.syarat.tempat === 'lembah', G = duniaBaru({ nama: 'G', jk: 'P', desa: 'kirimori', klan: null, benih: 90 + i + j * 3 }), p = pemain(G); p.umur = 45; p.pangkat = 2; p.ryo = 900; if (lembah) kabur(G);
    const s = hidup(G).find(o => o.jk === 'L' && o.umur > 24 && o.umur < 50 && o.desa === 'kirimori'); const l = orang(G, s.pasangan); if (l) l.pasangan = null; nikahkan(p, s); const a = lahirkan(G, p, s); a.umur = 20; a.pangkat = 1;
    G.antre = [{ id: `gema_${g.id}`, ctx: {} }]; let e = bukaEvent(G), h; assert(!T0.test(e.narasi), e.narasi); assert(!e.pilihan[i].kunci); h = jawabEvent(G, i); assert(!T0.test(h.teks + h.ubah), h.teks + h.ubah); assert(h.ubah.includes(E.TANDA)); assert.equal(G.gema.length, 1); assert(!E.bolehTanam(G, g.id)); const { tokoh } = G.gema[0];
    G.antre = []; E.gemaMusiman(G); assert(!G.antre.length, 'akibat datang terlalu cepat');
    let q = p; if (anak) { G.gugur = { id: p.id, sebab: 'uji' }; matikanUji(p); lanjutPewaris(G, a.id); q = a; }
    G.hitung += g.lama[1] * 4 + 1; G.tahun += g.lama[1]; q.vit = q.vitMaks = 100; q.ryo = 900; q.umur = Math.max(q.umur, 20); for (let n = 0; n < 200 && !G.antre.length; n++) E.gemaMusiman(G);
    assert(G.antre.length, `${g.id} tidak pernah datang`); e = bukaEvent(G); assert.equal(e.kartu.id, `gema_${g.id}_${g.pilihan[i].jejak}`); if (/\{tokoh\}/.test(g.pilihan[i].balas.narasi)) assert(e.narasi.includes(tokoh)); const asal = E.asalGema(G, e.kartu); assert(!T0.test(e.narasi + asal + JSON.stringify(e.pilihan.map(x => [x.teks, x.ket])))); assert(asal.includes(anak ? ' ibumu ' : ' kamu '), asal);
    h = jawabEvent(G, j); assert(!T0.test(h.teks + h.ubah), h.teks); assert.equal(G.gema.length, g.pilihan[i].balas.pilihan[j].tanam ? 1 : 0); assert(q.kisah.some(k => !T0.test(k.teks)));
    if (g.id === 'kotak' && i === 0 && j === 1) { G.hitung += 100; G.antre = []; for (let n = 0; n < 200 && !G.antre.length; n++) E.gemaMusiman(G); q.ryo = 0; assert(bukaEvent(G).pilihan[0].ket.includes('640')); jawabEvent(G, 0); assert.equal(q.ryo, 640); }
  } }
// Bakar umur selalu memotong vitalitas maksimal secara permanen
{ const G = duniaBaru({ nama: 'B', jk: 'L', desa: 'kirimori', klan: null, benih: 5 }); pemain(G).umur = 15; const v = pemain(G).vitMaks; A.bakarUmur(G); assert.equal(pemain(G).vitMaks, v - 4); assert.equal(A.sisaAksi(G), 4); assert(A.bakarUmur(G).galat); }

const rata = a => (a.reduce((s, x) => s + x, 0) / a.length).toFixed(1);
const L = stat.umur.length;
console.log(`${N} dinasti, ${L} kehidupan, ${stat.musim} giliran, ${((performance.now() - mulai) / 1000).toFixed(1)} detik`);
console.log(`Umur wafat rata-rata ${rata(stat.umur)} | generasi rata-rata ${rata(stat.gen)}, maks ${Math.max(...stat.gen)} | game over ${stat.gameOver}`);
console.log(`Punya anak ${(stat.menikah / L * 100).toFixed(0)}% | Chunin+ ${(stat.chunin / L * 100).toFixed(0)}% | Jonin ${(stat.jonin / L * 100).toFixed(0)}% (umur rata-rata ${rata(stat.umurJonin)})`);
console.log(`Penduduk ${Math.min(...stat.pop)}-${Math.max(...stat.pop)}, rata-rata ${rata(stat.pop)} | musim perang ${(stat.perang / stat.musim * 100).toFixed(0)}% | sindikat ${(stat.sindikat / stat.musim * 100).toFixed(0)}% | save terbesar ${(ukuran / 1024).toFixed(0)} KB`);
console.log('Umur -> atribut puncak, ryo, jasa, stress, vitalitas maks:', Object.entries(stat.puncak).map(([u, r]) => `${u}: ${[0, 1, 2, 3, 4].map(i => Math.round(r.reduce((s, x) => s + x[i], 0) / r.length)).join('/')}`).join('  '));
{ const r = (a, i) => rata(a.map(x => x[i])), h = stat.ganda.filter(x => !x[3]), c = stat.ganda.filter(x => x[3]);
console.log(`Hidup bersih: umur ${r(stat.bersih, 0)} | ganda hati-hati: umur ${r(h, 0)}, kontrak ${r(h, 2)}, tertangkap ${r(h, 1)}x | ganda ceroboh: umur ${r(c, 0)}, kontrak ${r(c, 2)}, tertangkap ${r(c, 1)}x | bayaran rata-rata ${(stat.gelapRyo / stat.gelap).toFixed(0)}`); }
console.log(`Pernah buronan: ${stat.buron.length} orang, umur wafat ${rata(stat.buron)} | musim sebagai buronan ${stat.musimBuron}, nilai rata-rata ${rata(stat.nilai)}, maks ${Math.max(...stat.nilai)} | permohonan ampun ${stat.ampun.length}, diterima ${(stat.ampun.reduce((a, b) => a + b, 0) / stat.ampun.length * 100).toFixed(0)}% | pewaris buronan yang pulang dan hidup normal ${stat.warisanBuron}`);
console.log(`Event per kehidupan (wafat di atas 40): buronan ${rata(stat.ulangBuron.map(x => x[1]))}x tersering; lainnya ${rata(stat.ulang.map(x => x[2]))} kartu, ${rata(stat.ulang.map(x => x[0]))} jenis berbeda, kartu tersering muncul ${rata(stat.ulang.map(x => x[1]))}x (${Object.entries(stat.sering).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]).join(', ')})`);
for (const [k, v] of Object.entries(stat.tahap).sort()) { const t = Object.values(v).reduce((a, b) => a + b, 0); console.log('Bertahap', k.padEnd(20), t, Object.entries(v).map(([a, b]) => `${a} ${(b / t * 100).toFixed(0)}%`).join(', ')); }
for (const [k, o] of Object.entries(stat.duel).sort()) console.log('Duel', k, String(o.n).padStart(6), `menang ${(o.menang / o.n * 100).toFixed(0)}%, rata-rata ${(o.ronde / o.n).toFixed(1)} ronde, berujung maut ${(o.mati / o.n * 100).toFixed(1)}%`);
console.log('Jenis duel', JSON.stringify(stat.jenisDuel));
{ const { umur, ...x } = stat.politik; console.log(`Politik: naik jadi kepala klan rata-rata umur ${rata(umur)}`, JSON.stringify(x)); }
{ const { umur, ...x } = stat.oka; console.log(`Okashira: naik rata-rata umur ${umur.length ? rata(umur) : '-'}`, JSON.stringify(x)); }
console.log('Sindikat:', JSON.stringify(stat.geng)); console.log('Mata-mata:', JSON.stringify(stat.mata));
for (const [k, e] of Object.entries(stat.era)) console.log(`Era ${k.padEnd(8)} umur wafat ${rata(e.umur)}, generasi ${rata(e.gen)}, Jonin umur ${rata(e.jonin)} (median ${e.jonin.sort((a, b) => a - b)[e.jonin.length >> 1]}, ${e.jonin.length} orang), perang ${(e.perang / e.musim * 100).toFixed(0)}%, sindikat ${(e.sindikat / e.musim * 100).toFixed(0)}%, penduduk ${(e.pop / e.musim).toFixed(0)}`);
{ const { korban, ...x } = stat.krisis; console.log('Kejadian besar:', JSON.stringify(x), 'korban wabah rata-rata', rata(korban), 'maks', Math.max(...korban)); }
{ const { umurTamat, akhir, ...x } = stat.cerita; console.log('Cerita klan:', JSON.stringify(x), 'umur tamat', rata(umurTamat), 'akhir berbeda', Object.keys(akhir).length, JSON.stringify(akhir)); }
{ for (const [k, r] of Object.entries(stat.asuh.cara)) console.log(`Asuh ${k.padEnd(8)} pewaris ${r.n}, kedekatan ${(r.dekat / r.n).toFixed(0)}, atribut puncak pewaris dewasa ${(r.puncak / r.dewasa).toFixed(0)}, sifat ${JSON.stringify(r.sifat)}`); console.log('Waktu bersama anak', stat.asuh.kali, 'kartu anak', Object.entries(stat.event).filter(([k]) => k.startsWith('anak_')).map(([k, v]) => `${k} ${v}`).join(', ')); }
{ const { menunggu, jenis, ...x } = stat.gema; console.log('Akibat lama:', JSON.stringify(x), 'menunggu rata-rata', rata(menunggu), 'per kehidupan', (x.tiba / L).toFixed(1), 'jenis', Object.keys(jenis).length, 'dari 33', JSON.stringify(jenis)); }
console.log(`Papan misi: ${(stat.papanUlang * 100).toFixed(0)}% misi terulang dari musim sebelumnya. Dikerjakan ${Object.keys(stat.misiKe || {}).length} dari ${MISI.length + BURON.length} jenis, rata-rata ${rata(stat.ragam)} jenis per kehidupan yang sampai usia 40; paling sering ${Object.entries(stat.misiKe).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k} ${v}`).join(', ')}; belum pernah ${[...MISI, ...BURON].filter(m => !stat.misiKe[m.id]).map(m => m.id).join(', ') || '-'}`);
console.log('Target:', Object.entries(stat.target).map(([k, v]) => `${k} ${v.dapat}/${v.ambil}`).join(', '), '| tidak pernah ditawarkan:', TARGET.filter(t => !stat.target[t.id]).map(t => t.id).join() || '-', '| pelajaran', stat.pelajaran);
console.log('Julukan:', JSON.stringify(stat.julukan), 'momen per generasi', (stat.kisah / stat.baris).toFixed(1));
{ const { kuat, setia, ...x } = stat.murid; console.log('Murid:', JSON.stringify(x), 'atribut puncak saat lulus', rata(kuat), 'setia', rata(setia)); }
console.log('Pusaka:', JSON.stringify(stat.pusaka));
console.log('Hasil misi', stat.tingkat); console.log('Sebab wafat', stat.sebab); console.log('Event', stat.event);
console.log('Semua pemeriksaan lolos.');
