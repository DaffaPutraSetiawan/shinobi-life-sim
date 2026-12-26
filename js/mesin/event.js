// Mesin kartu event: memilih, mengisi teks, menghitung cek, dan menerapkan dampak.
import { EVENT } from '../data/event.js';
import { DESA, DESA_UTAMA, ATRIBUT, ISTILAH, PANGKAT } from '../data/dunia.js';
import { SIFAT } from '../data/sifat.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { kuasa, orang, pemain, hidup, punya, fase, musuhPerang, ubahRel, rel, nikahkan, buatOrang, catat, hub, umurBulat, kenang } from './keadaan.js';
import { matikan, militer, segarkanPapan } from './dunia.js';
import { mulaiDuel, pesaing, beratDuel, LUKA_MATI } from './duel.js';
import { JENIS } from '../data/duel.js';
import { terapkanSindikat, isKetua, ketuaLembah, penantangKetua } from './sindikat.js';
import { terapkanMata, jabatan } from './mata.js';
import { terapkanBencana, krisisDi } from './bencana.js';
import { kartuAnak, basiAnak, terapkanAnak, ubahDekat, ketAsuh } from './anak.js';
import { kartuGema, catatGema, basiGema, bolehTanam, tokohBaru, AWAL } from './gema.js';
import { kartuCerita, catatBab, kunciCerita, babSelesai } from './cerita.js';
import { terapkanMurid, PEMILIH_MURID, pernahMurid } from './murid.js';
import { terapkanPusaka, pilihPusaka, adaPusaka, sita as sitaPusaka } from './pusaka.js';
import { terapkanOkashira, peluangPemilu, okashira, turunOkashira } from './okashira.js';
import { terapkanPolitik, peluangSuara, kepalaKlan, turunKepala } from './politik.js';
import { kabur, ringkasIkut, tambahBuruan, kuatPemburu } from './buron.js';

const kartu = id => EVENT.find(e => e.id === id) || kartuCerita(id) || kartuGema(id) || kartuAnak(id);
export const bolehNikah = (G, p, o) =>
  o.hidup && o.id !== p.id && !pernahMurid(p, o.id) && o.jk !== p.jk && !o.pasangan && o.umur >= 18 && p.umur >= 18 && o.desa === p.desa &&
  Math.abs(o.umur - p.umur) <= 10 && !p.ortu.includes(o.id) && !p.anak.includes(o.id) && !o.ortu.some(i => p.ortu.includes(i));

const PEMILIH = {
  // Lewat fungsi, bukan disalin: modul murid bisa saja belum selesai dimuat saat baris ini dibaca.
  murid: G => PEMILIH_MURID.murid(G), muridBesar: G => PEMILIH_MURID.muridBesar(G), temanMurid: G => PEMILIH_MURID.temanMurid(G),
  sebaya: (G, p) => hidup(G).filter(o => o.desa === p.desa && o.id !== p.id && Math.abs(o.umur - p.umur) <= 2 && !o.ortu.some(i => p.ortu.includes(i))),
  regu: G => G.regu.map(i => orang(G, i)),
  pasangan: (G, p) => [orang(G, p.pasangan)].filter(o => o?.hidup && o.desa === p.desa),
  remaja: (G, p) => p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.desa && o.umur >= 12 && o.umur < 18),
  dekat: (G, p) => [...G.regu, p.pasangan].map(i => orang(G, i)).filter(o => o?.hidup),
  // Rekan yang paling dipercaya, untuk dimintai alibi
  sekutu: (G, p) => PEMILIH.dekat(G, p).sort((a, b) => rel(p, b.id).trust - rel(p, a.id).trust).slice(0, 1),
  jodoh: (G, p) => hidup(G).filter(o => bolehNikah(G, p, o)),
  anak: (G, p) => p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.desa && o.umur >= 4 && o.umur < 12),
  // Keluarga yang tertinggal di desa asal saat pemain jadi buronan
  tertinggal: (G, p) => { const s = orang(G, p.pasangan); return p.buron ? (s?.desa === p.buron.asal ? [s] : p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.buron.asal)) : []; },
  dendam: (G, p) => p.dendam.map(d => orang(G, d.id)).filter(o => o?.hidup),
  pesaing: G => pesaing(G),
  ketua: G => [ketuaLembah(G)].filter(o => o?.hidup && o.id !== G.pemain),
  penantangKetua: G => penantangKetua(G),
  okashira: (G, p) => [orang(G, G.desa[p.desa]?.pemimpin)].filter(o => o?.hidup && o.id !== p.id),
  kepala: (G, p) => [orang(G, p.klan && G.klan[p.klan].kepala)].filter(o => o?.hidup && o.id !== p.id),
  penantang: (G, p) => hidup(G).filter(o => p.klan && o.klan === p.klan && o.desa === p.desa && o.id !== p.id && o.umur >= 20 && o.pangkat >= 2 && o.id !== p.pasangan && !p.anak.includes(o.id)).sort((a, b) => kuasa(b) - kuasa(a)).slice(0, 2),
  pemburu: (G, p) => hidup(G).filter(o => o.umur >= 14 && o.id !== p.pasangan && !p.anak.includes(o.id) && o.dendam.some(d => d.id === p.id)),
};

function cekSyarat(G, e) {
  const p = pemain(G), s = e.syarat || {};
  if (s.pemicu) return false; // hanya lewat pemicu
  if (e.gema && !bolehTanam(G, e.gema.id)) return false;
  if (e.id === 'berpasangan' && G.tutor?.akademi) return false; // disimpan untuk pelajaran duel
  if (s.tempat && (s.tempat === 'lembah') !== !!p.buron) return false;
  const f = fase(p);
  if (s.fase === 'akademi' && f !== 'akademi') return false;
  if (s.fase === 'aktif' && f === 'akademi') return false;
  if (s.umurMin && p.umur < s.umurMin) return false;
  if (s.umurMax && p.umur > s.umurMax) return false;
  if (s.pangkatMin && p.pangkat < s.pangkatMin) return false;
  if (s.lajang && p.pasangan) return false;
  if (s.gelapMin && (p.gelapKe || 0) < s.gelapMin) return false;
  if (s.curigaMin && (p.curiga || 0) < s.curigaMin) return false;
  if (s.musim != null && G.musim !== s.musim) return false;
  if (s.stressMax && p.stress > s.stressMax) return false;
  if (s.perang && !musuhPerang(G, p.desa).length) return false;
  if (s.punyaAnakKecil && !PEMILIH.anak(G, p).length) return false;
  if (s.punyaDendam && !PEMILIH.dendam(G, p).length) return false;
  if (s.kepala && !kepalaKlan(G)) return false;
  if (s.okashira && !okashira(G)) return false;
  if (s.ketua && !isKetua(G)) return false;
  if (s.era && (G.era || 'damai') !== s.era) return false;
  if (s.generasiMin && G.generasi < s.generasiMin) return false;
  if (s.pusaka && !adaPusaka(G, s.pusaka)) return false;
  if (s.jabatan && !s.jabatan.includes(jabatan(G))) return false;
  if (s.keluargaJauh && !PEMILIH.tertinggal(G, p).length) return false;
  if (s.diburu && !PEMILIH.pemburu(G, p).length) return false;
  if (!bebasJeda(G, e)) return false;
  if (e.target && !PEMILIH[e.target](G, p).length) return false;
  return true;
}
const bebasJeda = (G, e) => { const t = G.terakhir[e.id]; return t == null || (!e.sekali && G.hitung - t >= (e.jeda || 0)); };

export function undiEvent(G) {
  const c = [...EVENT, ...AWAL].filter(e => cekSyarat(G, e));
  if (!c.length) return;
  // Kartu yang belum atau jarang muncul lebih diutamakan, supaya cerita tidak cepat berulang.
  const bobot = c.map(e => 1 / (1 + (G.kali?.[e.id] || 0)) ** 2);
  let r = acak(G) * bobot.reduce((a, b) => a + b, 0), i = 0;
  while (i < c.length - 1 && (r -= bobot[i]) > 0) i++;
  G.antre.push({ id: c[i].id, ctx: {} });
}
export function undiEventMisi(G) {
  const e = kartu('dilema');
  if (bebasJeda(G, e) && G.regu.length && peluang(G, 0.3)) G.antre.push({ id: 'dilema', ctx: {} });
}

// Kartu yang sudah tidak masuk akal karena kejadian sebelumnya di musim yang sama, misalnya jabatan lepas atau pusaka sudah hilang.
function basi(G, a) {
  const x = G.pusaka[a.ctx.pusaka];
  if (a.id.startsWith('wabah_')) return krisisDi(G) !== 'wabah' || (a.id === 'wabah_sakit' && (!orang(G, a.ctx.target)?.hidup || orang(G, a.ctx.target).desa !== pemain(G).desa));
  if (a.id.startsWith('paceklik_') && a.id !== 'paceklik_jual') return krisisDi(G) !== 'paceklik';
  if (a.id.startsWith('anak_') && kartuAnak(a.id)) return basiAnak(G, a);
  if (a.id.startsWith('gema_')) return basiGema(G, a);
  if (a.id.startsWith('cerita_')) return !!pemain(G).buron || a.id !== `cerita_${kunciCerita(pemain(G))}_${babSelesai(G) + 1}`;
  if (a.id === 'laporan_genting') return !okashira(G);
  if (a.id === 'mata_tertangkap') return !G.mata?.[a.ctx.musuh];
  if (a.id === 'pusaka_dicuri') return !x || !!x.hilang;
  if (a.id === 'pusaka_rebut' || a.id === 'pusaka_gudang') return !x?.hilang;
  if (['murid_awal', 'murid_lulus'].includes(a.id)) return pemain(G).didik?.id !== a.ctx.target || !orang(G, a.ctx.target)?.hidup;
  if (a.id.startsWith('murid_') && a.ctx.target) { const o = orang(G, a.ctx.target); return !o?.hidup || o.desa !== pemain(G).desa; }
  return a.id === 'pusaka_legenda' && !x;
}
// Ambil event berikutnya dari antrean dan lengkapi isinya. null kalau kosong.
export function bukaEvent(G) {
  const p = pemain(G);
  while (G.antre.length) {
    const a = G.antre[0], e = kartu(a.id), c = a.ctx;
    if (!e || !p.hidup) { G.antre.shift(); continue; }
    if (!a.siap && basi(G, a)) { G.antre.shift(); continue; }
    if (!a.siap) {
      if (e.target && !orang(G, c.target)?.hidup) {
        const t = PEMILIH[e.target](G, p);
        if (!t.length) { G.antre.shift(); continue; }
        const t1 = pilih(G, t); c.target = t1.id;
        if (e.target === 'pesaing') c.musuh = t1.desa;
      }
      c.musuh ??= pilih(G, musuhPerang(G, p.desa).length ? musuhPerang(G, p.desa) : DESA_UTAMA.filter(d => d !== p.desa));
      if (e.syarat?.pusaka && !(c.pusaka = pilihPusaka(G, e.syarat.pusaka))) { G.antre.shift(); continue; }
      if (e.gema) c.tokoh ??= tokohBaru(G);
      if (a.id === 'bayangan') c.sebab = p.dendam.find(d => d.id === c.target)?.sebab;
      G.terakhir[a.id] = G.hitung;
      (G.kali ??= {})[a.id] = (G.kali[a.id] || 0) + 1;
      // Kartu dengan beberapa versi cerita memakainya bergiliran.
      if (Array.isArray(e.narasi)) c.v = (G.kali[a.id] - 1) % e.narasi.length;
      a.siap = true;
    }
    return { kartu: e, ctx: c, narasi: isi(G, typeof e.narasi === 'function' ? e.narasi(G) : Array.isArray(e.narasi) ? e.narasi[c.v || 0] : e.narasi, c), pilihan: e.pilihan.map((x, i) => ({ i, teks: isi(G, x.teks, c), kunci: x.tutup?.(G) || kunciPilihan(p, x, c), cek: infoCek(G, x, c), duel: x.duel ? beratDuel(G, x.duel, c.target, c.musuh) : null, ket: x.duel ? ketDuel(G, x.duel) : x.dampak?.kabur ? ringkasIkut(G) : (typeof x.ket === 'function' ? x.ket(G) : x.ket) || ringkas(x) })) };
  }
  return null;
}
function isi(G, t, c) {
  const p = pemain(G);
  const m = { nama: p.nama, desa: DESA[p.desa].nama, musuh: DESA[c.musuh]?.nama, target: orang(G, c.target)?.nama, jurus: G.jurus[c.jurus]?.nama, anak: orang(G, c.anak)?.nama, pasangan: orang(G, p.pasangan)?.nama, pemimpin: ISTILAH.pemimpin, sebab: c.sebab, pusaka: c.temu?.nama ?? G.pusaka[c.pusaka]?.nama, pemilik: c.temu?.dari, leluhur: G.silsilah.at(-1)?.nama, cita: c.cita, tuan: DESA[c.tuan]?.nama, tokoh: c.tokoh, saudara: orang(G, c.saudara)?.nama, penerus: c.penerus, Penerus: c.penerus && c.penerus[0].toUpperCase() + c.penerus.slice(1) };
  return t.replace(/\{(\w+)\}/g, (_, k) => m[k] ?? 'seseorang');
}
function kunciPilihan(p, x, c) {
  if (x.maksTertangkap && (p.tertangkap || 0) >= x.maksTertangkap) return 'Dewan tidak memberi kesempatan ketiga';
  if (x.butuhTrust && rel(p, c.target).trust < x.butuhTrust) return `Butuh Trust ${x.butuhTrust} (sekarang ${rel(p, c.target).trust})`;
  for (const [a, n] of Object.entries(x.butuh || {})) if (p.atr[a] < n) return `Butuh ${ATRIBUT[a].nama} ${n} (punyamu ${Math.floor(p.atr[a])})`;
  if (x.dampak?.ryo < 0 && p.ryo + x.dampak.ryo < 0) return `Butuh ${-x.dampak.ryo} ${ISTILAH.uang}`;
  return null;
}
function sulitCek(G, x, c) { return x.cek.pemburu ? kuatPemburu(pemain(G)) + (x.cek.geser || 0) : x.cek.lawan ? orang(G, c.target)?.atr[x.cek.atribut] ?? 40 : x.cek.sulit; }
function infoCek(G, x, c) {
  if (!x.cek) return null;
  if (x.cek.pemilu) return { atribut: 'Suara', persen: peluangPemilu(G, orang(G, c.target), x.cek.bonus || 0) };
  if (x.cek.suara) return { atribut: 'Suara', persen: peluangSuara(G, orang(G, c.target), x.cek.bonus || 0) };
  const p = pemain(G), b = x.cek.lawan && punyaDendam(p, c.target) ? 8 : 0;
  return { atribut: ATRIBUT[x.cek.atribut].nama, persen: Math.round(jepit((p.atr[x.cek.atribut] + b - sulitCek(G, x, c) + 22) / 40, 0.05, 0.95) * 100) };
}
const ketDuel = (G, j) => JENIS[j].mati ? `${JENIS[j].ket} Kalah berarti Vitalitas sekitar -${LUKA_MATI} (punyamu ${Math.round(pemain(G).vit)})` : JENIS[j].ket;
const punyaDendam = (p, id) => p.dendam.some(d => d.id === id);
// Petunjuk dampak yang boleh dilihat sebelum memilih.
function ringkas(x) {
  const d = x.dampak || {}, r = [];
  if (d.ryo) r.push(`${ISTILAH.uang} ${tanda(d.ryo)}`);
  if (d.vit) r.push(`Vitalitas ${tanda(d.vit)}`);
  if (d.vitMax) r.push(`Vitalitas maks ${tanda(d.vitMax)}`);
  if (d.rep) r.push(`Reputasi ${tanda(d.rep)}`);
  if (d.curiga) r.push(`Kecurigaan ${tanda(d.curiga)}`);
  if (d.kasDesa) r.push(`Kas desa ${tanda(d.kasDesa)}`);
  if (d.setia) r.push(`Kesetiaan ${tanda(d.setia)}`);
  if (d.kasGeng) r.push(`Kas sindikat ${tanda(d.kasGeng)}`);
  if (d.kasJabatan) r.push(`Kas jabatan ${tanda(d.kasJabatan)}`);
  if (d.genting === 'serang') r.push('Perang langsung dimulai');
  if (d.hubMusuh) r.push(`Hubungan ${d.hubMusuh > 0 ? 'membaik' : 'memburuk'}`);
  if (d.genting === 'siaga') r.push('Kas desa -120');
  if (d.lepasKetua) r.push('Jabatanmu lepas');
  if (d.asuh) r.push(ketAsuh(d.asuh));
  if (d.lindungi) r.push('Keluargamu aman dari wabah ini');
  if (d.wabahLawan) r.push('Wabah lebih cepat reda');
  if (d.timbun) r.push('Dijual nanti saat harga memuncak');
  if (d.didik) r.push(`Kesetiaannya ${tanda(d.didik)}`);
  if (d.muridSifat) r.push(`Ia jadi ${SIFAT[d.muridSifat].nama}`);
  if (d.anakLatih) r.push(`${ATRIBUT[d.anakLatih].nama}-nya +4`);
  if (d.muridPergi) r.push('Hubungan guru dan murid berakhir');
  if (d.pusakaAmbil) r.push('Jadi pusaka keluarga');
  if (d.pusakaLepas) r.push('Pusaka lepas selamanya');
  if (d.pusakaHilang) r.push('Pusaka hilang, bisa dilacak nanti');
  if (d.pusakaKembali) r.push('Pusaka kembali');
  if (d.lepasOkashira) r.push('Jabatanmu lepas');
  if (d.lepasKepala) r.push('Jabatanmu lepas');
  if (d.dukungan) r.push(`Dukungan ${tanda(d.dukungan)}`);
  if (d.kasKlan) r.push(`Kas klan ${tanda(d.kasKlan)}`);
  if (d.hukum) r.push('Pangkat turun, sebagian besar harta disita');
  if (d.buruan) r.push(`Nilai buruan ${tanda(d.buruan)}`);
  if (d.eksposur) r.push(`Eksposur ${tanda(d.eksposur)}%`);
  return r.join(', ');
}
const tanda = n => (n > 0 ? '+' : '') + n;

export function jawabEvent(G, i) {
  if (!G.antre.length) return { judul: 'Sudah berlalu', teks: 'Kejadian ini sudah selesai.', ubah: [] };
  const a = G.antre.shift(), e = kartu(a.id), x = e.pilihan[i], p = pemain(G), c = a.ctx;
  if (x.duel) return mulaiDuel(G, x.duel, { event: a.id, pilihan: i, ctx: c });
  let hasil = x.hasil, ubah = [];
  // teks diisi sebelum dampak, karena dampak bisa mengubah siapa yang masih hidup
  const jadi = t => isi(G, t, c);
  if (x.cek) {
    const ok = acak(G) * 100 < infoCek(G, x, c).persen;
    hasil = jadi(ok ? x.hasil : x.hasilGagal || x.hasil);
    ubah = terapkan(G, ok ? x.sukses : x.gagal, c);
  } else { hasil = jadi(hasil); ubah = terapkan(G, x.dampak || {}, c); }
  for (const [s, d] of Object.entries(x.sifat || {})) if (punya(p, s)) ubah.push(...terapkan(G, d, c).map(t => `${t} (${SIFAT[s].nama})`));
  if (e.cerita) ubah.push(...catatBab(G, e, i));
  if (e.gema) ubah.push(...catatGema(G, e, i, c));
  return { judul: e.judul, teks: hasil, ubah };
}

// Dipanggil saat duel dari kartu event selesai. hasil: menang | kalah | seri | kabur
export function selesaiDuelEvent(G, hasil, teks, d, efek) {
  const e = kartu(d.sumber.event), x = e.pilihan[d.sumber.pilihan], c = { ...d.sumber.ctx, sebabMati: `gugur dalam duel melawan ${d.lawan.nama}` }, p = pemain(G), mati = JENIS[d.jenis].mati;
  const dampak = { ...(hasil === 'menang' ? x.sukses : hasil === 'kalah' ? x.gagal : hasil === 'seri' && x.seri ? x.seri : hasil === 'kabur' && x.kabur ? x.kabur : hasil === 'seri' ? (mati ? { vit: -15, stress: 6 } : { vit: -5, rep: 2 }) : { stress: 8, rep: -2 }) };
  if (!mati && dampak.vit < 0) dampak.vit = -Math.min(-dampak.vit, Math.max(0, Math.floor(p.vit) - 5)); // duel bersahabat tidak pernah membunuh
  if (!dampak.vit) delete dampak.vit;
  const akhir = isi(G, hasil === 'menang' ? x.hasil : hasil === 'kalah' ? x.hasilGagal : hasil === 'seri' ? 'Kalian sama-sama terlalu lelah untuk mengangkat tangan. Tidak ada yang menang hari ini.' : 'Tidak ada yang mengejar. Itu tidak membuatmu merasa lebih baik.', c);
  const ubah = [...efek, ...terapkan(G, dampak, c)];
  if (p.hidup && hasil !== 'kabur') for (const [s, q] of Object.entries(x.sifat || {})) if (punya(p, s)) ubah.push(...terapkan(G, q, c).map(t => `${t} (${SIFAT[s].nama})`));
  return { judul: e.judul, tingkat: { menang: 'Menang', kalah: 'Kalah', seri: 'Seri', kabur: 'Lolos' }[hasil], teks: `${teks} ${akhir}`, ubah };
}

const LABEL = { vit: 'Vitalitas', stress: 'Stress', rep: 'Reputasi', ryo: ISTILAH.uang, jasa: 'Jasa' };
export function terapkan(G, d, c = {}) {
  const p = pemain(G), u = [], t = orang(G, c.target);
  const namaT = t?.nama;
  for (const [k, n] of Object.entries(d)) {
    if (ATRIBUT[k]) {
      // Makin ahli, makin sedikit yang bisa dipelajari dari satu kejadian. Penuh sampai 50, sepertiga di 90.
      const m = n > 0 ? Math.max(0.1, Math.round(n * jepit((110 - p.atr[k]) / 60, 0.1, 1) * 10) / 10) : n;
      p.atr[k] = jepit(p.atr[k] + m, 1, 100); u.push(`${ATRIBUT[k].nama} ${m > 0 ? '+' : ''}${m.toLocaleString('id')}`);
    }
    else if (k === 'vit') { p.vit = jepit(p.vit + n, 0, p.vitMaks); u.push(`Vitalitas ${tanda(n)}`); }
    else if (k === 'vitMax') { p.vitMaks = jepit(p.vitMaks + n, 0, 120); p.vit = Math.min(p.vit, p.vitMaks); u.push(`Vitalitas maks ${tanda(n)}`); }
    else if (k === 'stress') { p.stress = jepit(p.stress + n, 0, 100); u.push(`Stress ${tanda(n)}`); }
    else if (k === 'stressJadi') { p.stress = n; u.push(`Stress turun ke ${n}`); }
    else if (k === 'rep') { p.rep = jepit(p.rep + n, -100, 100); u.push(`Reputasi ${tanda(n)}`); }
    else if (k === 'ryo' || k === 'jasa') { p[k] = Math.max(0, p[k] + n); u.push(`${LABEL[k]} ${tanda(n)}`); }
    else if (terapkanPolitik.kunci?.has(k)) u.push(...(terapkanPolitik(G, k, n) || []));
    else if (terapkanOkashira.kunci.has(k)) u.push(...(terapkanOkashira(G, k, n, t) || []));
    else if (terapkanSindikat.kunci.has(k)) u.push(...(terapkanSindikat(G, k, n) || []));
    else if (terapkanMata.kunci.has(k)) u.push(...(terapkanMata(G, k, n, c) || []));
    else if (terapkanAnak.kunci.has(k)) u.push(...terapkanAnak(G, k, n, c));
    else if (k === 'trust' && t && p.anak.includes(t.id)) u.push(...ubahDekat(G, t, n));
    else if (terapkanBencana.kunci.has(k)) u.push(...terapkanBencana(G, k, n, c));
    else if (terapkanMurid.kunci.has(k)) u.push(...terapkanMurid(G, k, n, c));
    else if (terapkanPusaka.kunci.has(k)) u.push(...terapkanPusaka(G, k, n, c));
    else if (k === 'lanjutan') G.antre.unshift({ id: n, ctx: { target: c.target, musuh: c.musuh, sebab: c.sebab } });
    else if (k === 'kabur') { u.push(...kabur(G)); G.antre.unshift({ id: 'pelarian', ctx: {} }); }
    else if (k === 'buruan') u.push(...tambahBuruan(G, n));
    else if (k === 'jemput' && t) { const ikut = [t, ...p.anak.map(i => orang(G, i))].filter((o, i, a) => o?.hidup && o.desa === p.buron?.asal && (o === t || o.umur < 18) && a.indexOf(o) === i); ikut.forEach(o => (o.desa = 'lembah')); u.push(`${ikut.map(o => o.nama).join(', ')} sekarang bersamamu`); catat(G, `${ikut.map(o => o.nama).join(', ')} menyusulmu ke Lembah Tanpa Nama.`, 'pribadi'); }
    else if (k === 'curiga') u.push(...tambahCuriga(G, n));
    else if (k === 'curigaJadi') { p.curiga = n; setelCuriga(p); u.push(`Kecurigaan turun ke ${n}`); }
    else if (k === 'hukum') u.push(...hukum(G));
    else if (k === 'bara') G.bara = jepit(G.bara + n, 0, 100);
    else if (k === 'trust' && t) { ubahRel(p, t.id, n); u.push(`Trust ${namaT} ${n > 0 ? 'naik' : 'turun'}`); }
    else if (k === 'trustRegu') { G.regu.forEach(i => ubahRel(p, i, n)); u.push('Trust regu naik'); }
    else if (k === 'sifat') { if (!punya(p, n) && SIFAT[n]) { p.sifat.push(n); u.push(`Trait baru: ${SIFAT[n].nama}`); } }
    else if (k === 'eksposur') { tambahEksposur(G, c.jurus, c.musuh, n, true); u.push(`Eksposur di ${DESA[c.musuh].nama} ${tanda(n)}%`); }
    else if (k === 'nikah' && t) { if (!p.pasangan && !t.pasangan) { nikahkan(p, t); ubahRel(p, t.id, 35); u.push(`Menikah dengan ${t.nama}`); catat(G, `Kamu menikah dengan ${t.nama}.`, 'pribadi'); kenang(G, 5, `Menikah dengan ${t.nama}.`); } }
    else if (k === 'anakLatih' && t) { t.atr[n] = jepit(t.atr[n] + 4, 1, 100); u.push(`${ATRIBUT[n].nama} ${t.nama} +4`); }
    else if (k === 'bunuhTarget' && t) { p.dendam = p.dendam.filter(x => x.id !== t.id); matikan(G, t, `dibunuh ${p.nama} dari ${DESA[p.desa].nama}`, p); u.push(`${t.nama} tewas`); kenang(G, 7, `Membalas dendam dan membunuh ${t.nama}.`, { j: 'dendam' }); catat(G, `Kamu membunuh ${t.nama}. Keluarganya tidak akan lupa.`, 'duka'); }
    else if (k === 'hapusDendam' && t) { p.dendam = p.dendam.filter(x => x.id !== t.id); u.push('Satu Benang Dendam putus'); kenang(G, 5, `Memaafkan ${t.nama}, dan memutus satu Benang Dendam.`); }
    else if (k === 'hapusPemburu' && t) { t.dendam = t.dendam.filter(x => x.id !== p.id); u.push(`Dendam ${t.nama} mereda`); }
    else if (k === 'dendamMusuh') {
      const korban = hidup(G).filter(o => o.desa === c.musuh && o.pangkat >= 1 && o.pangkat <= 2 && o.umur >= 16);
      if (korban.length) { const o = pilih(G, korban); matikan(G, o, 'tidak pernah pulang dari perbatasan', p); u.push(`${o.nama} dari ${DESA[c.musuh].nama} tewas`); }
    }
    else if (k === 'intelMusuh') { catatIntel(G, c.musuh, true); u.push(`Intel akurat tentang ${DESA[c.musuh].nama}`); }
  }
  if (p.vit <= 0 && p.hidup) matikan(G, p, c.sebabMati || 'gugur karena luka-lukanya', c.sebabMati && t?.hidup ? t : null);
  return u;
}

export function catatIntel(G, d, akurat) {
  const kabur = n => akurat ? n : Math.round(n * (0.7 + acak(G) * 0.6) / 10) * 10;
  G.intel[d] = { militer: kabur(militer(G, d)), kas: kabur(G.desa[d].kas), kapan: G.hitung, akurat };
}

// ---------- Kecurigaan ----------
// Ambang 40 dan 70 memunculkan event sekali, lalu aktif lagi setelah meter turun cukup jauh.
const AMBANG = [[40, 'tatapan', 28, 8], [70, 'selidik', 55, 8]]; // ambang, event, aktif lagi di bawah, jeda musim
function setelCuriga(p) { p.tandaCuriga = (p.tandaCuriga || []).filter(id => p.curiga > AMBANG.find(a => a[1] === id)[2]); }
export function tambahCuriga(G, n) {
  const p = pemain(G), lama = p.curiga || 0;
  if (p.buron) return []; // sudah jadi buronan, tidak ada lagi yang perlu dicurigai
  p.curiga = Math.round(jepit(lama + n, 0, 100));
  setelCuriga(p);
  const antre = id => { if (!G.antre.some(a => a.id === id)) G.antre.push({ id, ctx: {} }); };
  if (p.curiga >= 100) antre('tertangkap');
  else if (n > 0) {
    // Hanya ambang tertinggi yang baru dilewati yang memunculkan event.
    const lewat = AMBANG.filter(([b, id]) => p.curiga >= b && !p.tandaCuriga.includes(id));
    p.tandaCuriga.push(...lewat.map(a => a[1]));
    const e = lewat.at(-1);
    if (e && G.hitung - (G.terakhir[e[1]] ?? -99) >= e[3]) antre(e[1]);
  }
  return p.curiga === lama ? [] : [`Kecurigaan ${tanda(p.curiga - lama)}`];
}
function hukum(G) {
  turunKepala(G); turunOkashira(G);
  const p = pemain(G), u = [], sita = Math.round(p.ryo * 0.7);
  if (p.pangkat > 1) { p.pangkat--; u.push(`Pangkat turun: ${PANGKAT[p.pangkat]}`); }
  p.jasa = Math.floor(p.jasa / 2); u.push('Jasa tinggal separuh');
  if (sita) { p.ryo -= sita; u.push(`${ISTILAH.uang} -${sita}`); }
  p.rep = jepit(p.rep - 20, -100, 100); p.stress = jepit(p.stress + 15, 0, 100); p.curiga = 20; setelCuriga(p);
  p.tertangkap = (p.tertangkap || 0) + 1;
  p.panas = 0; p.gangTutup = G.hitung + 4; G.gelap = []; // kontak menjauh setahun setelah penangkapan
  segarkanPapan(G);
  catat(G, `Kamu dihukum dewan ${DESA[p.desa].nama} karena bekerja untuk pihak luar.`, 'duka'); kenang(G, 6, `Dihukum dewan ${DESA[p.desa].nama} karena kerja gelap.`);
  u.push(...sitaPusaka(G));
  return [...u, 'Reputasi -20', 'Stress +15', 'Kecurigaan turun ke 20'];
}

export function tambahEksposur(G, jid, desa, n, antre) {
  const j = G.jurus[jid];
  if (!j || !desa) return;
  const lama = j.eksposur[desa] || 0, baru = jepit(lama + n, 0, 100);
  j.eksposur[desa] = baru;
  if (!antre) return;
  if (baru >= 70 && !j.julukan) { j.julukan = true; G.antre.push({ id: 'julukan', ctx: { jurus: jid, musuh: desa } }); }
  if (baru >= 100 && lama < 100) G.antre.push({ id: 'terbaca', ctx: { jurus: jid, musuh: desa } });
}
