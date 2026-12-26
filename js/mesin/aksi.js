// Semua aksi musiman pemain. Tiap aksi mengembalikan { judul, teks, ubah } atau { galat }.
import { DESA, DESA_UTAMA, ATRIBUT, ELEMEN, FUNGSI, ISTILAH, KLAN } from '../data/dunia.js';
import { MISI, RANK, UJIAN } from '../data/misi.js';
import { BURON } from '../data/buron.js';
import { tambahBuruan, kuatSembunyi, peluangAmpun, tebusan, pulang, JEDA_AMPUN } from './buron.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, hidup, punya, fase, rel, ubahRel, nikahkan, catat, PANGKAT_NAMA, kenang } from './bantu.js';
import { matikan, segarkanPapan } from './dunia.js';
import { kaliTabib } from './bencana.js';
import { bebasNikah } from './cerita.js';
import { muridPenolong, pembimbing } from './murid.js';
import { bonusPusaka, catatPusaka, mungkinTemuan } from './pusaka.js';
import { terapkan, tambahEksposur, catatIntel, undiEventMisi, bolehNikah } from './event.js';

export const BIAYA_BAKAR = 4;
export const sisaAksi = G => 3 + (G.bakar ? 1 : 0) - G.aksi;
const habis = { galat: 'Aksi musim ini sudah habis. Lanjut ke musim berikutnya, atau bakar umur untuk satu aksi lagi.' };
const pakai = G => { G.aksi++; };

export function bakarUmur(G) {
  const p = pemain(G);
  if (G.bakar || fase(p) === 'akademi') return { galat: 'Belum bisa membakar umur sekarang.' };
  G.bakar = true;
  p.vitMaks -= BIAYA_BAKAR; p.vit = Math.min(p.vit, p.vitMaks);
  p.stress = jepit(p.stress + 6, 0, 100);
  if (p.vit <= 0) matikan(G, p, 'kehabisan umur yang ia bakar sendiri');
  return { judul: 'Umur dibakar', teks: 'Kamu dapat satu aksi tambahan musim ini. Tubuhmu tidak akan pernah kembali seperti semula.', ubah: [`Vitalitas maks -${BIAYA_BAKAR} (permanen)`, 'Stress +6'] };
}

// Tubuh muda belajar paling cepat. Setelah 25, kemajuan datang jauh lebih lambat.
export const laju = umur => (umur < 20 ? 1 : umur < 25 ? 0.5 : umur < 35 ? 0.2 : 0.1);
export function kaliLatih(p, a) {
  return laju(p.umur) * (punya(p, 'disiplin') ? 1.15 : 1) * (punya(p, 'jenius') ? 1.15 : 1) * (a === 'teknik' && punya(p, 'chakra') ? 1.3 : 1) * (p.klan ? 1 : 1.1) * (fase(p) === 'akademi' ? 1.25 : 1) * (p.umur > 40 && a === 'tempur' ? 0.5 : 1);
}
export function latih(G, a, rekan) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  pakai(G);
  let n = 3.1 * Math.max(0, 1 - p.atr[a] / 101) ** 1.35 * (0.8 + acak(G) * 0.4) * kaliLatih(p, a) * (1 + p.atr.wawasan / 400);
  const ubah = [];
  let teks = pilih(G, TEKS_LATIH[a]);
  const r = orang(G, rekan);
  if (r) {
    const re = rel(p, r.id);
    n *= 1.05 + re.rival / 250;
    ubahRel(p, r.id, 5, 3);
    teks = re.rival > 45 ? `${r.nama} tidak mau kalah. Kamu juga tidak.` : `Kamu dan ${r.nama} berlatih sampai bayangan memanjang.`;
    ubah.push(`Trust ${r.nama} naik`);
  }
  const g = pembimbing(G);
  if (g) { n *= 1.2; ubah.push(`Dibimbing ${g.nama}`); }
  if (p.dendam.length && ['tempur', 'teknik'].includes(a)) { n *= punya(p, 'pendendam') ? 1.4 : 1.2; ubah.push('Dorongan Benang Dendam'); }
  n = Math.max(0.1, Math.round(n * 10) / 10);
  p.atr[a] = jepit(p.atr[a] + n, 1, 100);
  p.stress = jepit(p.stress + 4, 0, 100);
  return { judul: `Latihan ${ATRIBUT[a].nama}`, teks, ubah: [`${ATRIBUT[a].nama} +${n.toLocaleString('id')}`, 'Stress +4', ...ubah] };
}
const TEKS_LATIH = {
  tempur: ['Boneka kayu itu kehilangan satu lengan lagi.', 'Telapak tanganmu mengeras sedikit lebih dari kemarin.', 'Seribu tebasan, sembilan ratus di antaranya benar.'],
  teknik: ['Nyala kecil di ujung jarimu bertahan satu tarikan napas lebih lama.', 'Segelnya terbentuk tanpa perlu kamu pikirkan.', 'Daun di telapakmu terbelah lurus.'],
  intrik: ['Kamu melewati tiga penjaga dan mengembalikan topi salah satunya.', 'Simpul jebakanmu tidak lagi terlihat, bahkan olehmu.', 'Kamu belajar diam dengan cara yang berbeda-beda.'],
  karisma: ['Kamu mendengarkan lebih lama dari biasanya. Ternyata itu kuncinya.', 'Penjual ikan memberimu harga keluarga.', 'Kamu berbicara di depan kelas tanpa melihat lantai.'],
  wawasan: ['Peta tua dan catatan tabib itu ternyata membahas hal yang sama.', 'Kamu menemukan kesalahan dalam gulungan guru, lalu memutuskan kapan mengatakannya.', 'Papan strategi itu kalah darimu untuk pertama kalinya.'],
};

// ---------- Misi ----------
export const dataMisi = m => (m.ujian ? UJIAN[m.ujian] : (m.buron ? BURON : MISI).find(x => x.id === m.id));
export const sulitMisi = m => (dataMisi(m).sulit ?? RANK[dataMisi(m).rank].sulit) + (m.geser || 0);
export const bayarMisi = m => (m.ujian ? 0 : m.buron ? Math.round(dataMisi(m).bayar * (m.kali || 1)) : Math.round(RANK[dataMisi(m).rank].bayar * m.kali * (1 - (m.pajak ?? 40) / 100)));

export function dayaJurus(G, j, p = pemain(G)) {
  return (j.daya + p.atr.teknik * 0.06) * (punya(p, 'chakra') ? 1.15 : 1) * (punya(p, 'retak') ? 0.75 : 1);
}
export function bonusJurus(G, m, jid) {
  const j = G.jurus[jid];
  if (!j) return 0;
  const d = dataMisi(m);
  return dayaJurus(G, j) * (j.fungsi === d.fungsi ? 1 : 0.4) * (m.musuh && (j.eksposur[m.musuh] || 0) >= 100 ? 0.5 : 1);
}
function skorDasar(G, m, jid) {
  const p = pemain(G), d = dataMisi(m);
  const rekan = G.regu.map(i => orang(G, i));
  const rr = rekan.length ? rekan.reduce((s, o) => s + o.atr[d.utama] * 0.7 + o.atr[d.kedua] * 0.3, 0) / rekan.length : 0;
  let s = p.atr[d.utama] * 0.5 + p.atr[d.kedua] * 0.22 + rr * 0.3 + bonusJurus(G, m, jid);
  if (punya(p, 'nekat')) s += 3;
  if (m.musuh && p.dendam.some(x => x.desa === m.musuh)) s += 4;
  for (const o of rekan) { const r = rel(p, o.id); if (r.trust < 25 && r.rival > 50) s -= 5; if (r.trust >= 70) s += 2; }
  if (p.vit < 30) s -= 8;
  return s - sulitMisi(m);
}
// Lemparan seragam -16..16. Batas: >=5 sempurna, >=-7 sukses cedera, >=-19 gagal selamat, sisanya bencana.
export function peluangMisi(G, m, jid) {
  const s = skorDasar(G, m, jid), P = b => jepit((s + 16 - b) / 32, 0, 1);
  return { sempurna: P(5), sukses: P(-7), selamat: P(-19) };
}

export function jalankanMisi(G, indeks, jid) {
  const p = pemain(G), m = G.papan[indeks];
  if (sisaAksi(G) < 1) return habis;
  if (!m) return { galat: 'Kontrak ini sudah diambil orang lain.' };
  pakai(G); p.beraksi = true;
  G.papan.splice(indeks, 1);
  return tuntaskanMisi(G, m, jid, skorDasar(G, m, jid) + acak(G) * 32 - 16);
}

// Harga memakai jurus terlarang, dibayar sekali per misi.
export function jurusTerlarang(G, jid) {
  const p = pemain(G), ubah = [];
  if (!G.jurus[jid]?.terlarang) return ubah;
  p.vitMaks -= 3; p.vit = Math.min(p.vit, p.vitMaks); ubah.push('Vitalitas maks -3 (jurus terlarang)');
  if (!punya(p, 'retak') && peluang(G, 0.06)) { p.sifat.push('retak'); ubah.push('Trait baru: Jalur Chakra Retak'); }
  return ubah;
}

// Menerapkan hasil akhir misi dari nilai s. Dipakai misi sekali klik dan misi bertahap.
export function tuntaskanMisi(G, m, jid, s, { lebih = false, catatan = [], efekJurus = true } = {}) {
  const p = pemain(G), d = dataMisi(m), rk = RANK[d.rank], j = G.jurus[jid];
  const ubah = [...catatan], tahan = (punya(p, 'paranoid') ? 0.8 : 1) * (punya(p, 'nekat') ? 1.3 : 1) * (j?.fungsi === 'pulih' ? 0.6 : 1) * (1 - bonusPusaka(G, 'luka') / 100);
  const berat = { D: 0.6, C: 0.8, B: 1, A: 1.2, S: 1.5 }[d.rank];
  const luka = (a, b) => { let n = Math.round(bulat(G, a, b) * tahan * berat); p.vit = Math.max(0, p.vit - n); ubah.push(`Vitalitas -${n}`); };
  const tegang = n => { n = Math.round(n * (punya(p, 'veteran') ? 0.6 : 1) * (n > 8 && punya(p, 'pragmatis') ? 0.7 : 1)); p.stress = jepit(p.stress + n, 0, 100); ubah.push(`Stress +${n}`); };
  let teks, tingkat;
  if (efekJurus) ubah.push(...jurusTerlarang(G, jid));

  if (s >= -7) {
    const sempurna = s >= 5;
    tingkat = sempurna ? 'Sukses sempurna' : 'Sukses dengan cedera';
    const jasa = Math.max(1, Math.round(rk.jasa * (sempurna ? 1.3 : 1) * (punya(p, 'ambisius') ? 1.2 : 1)));
    if (m.ujian) {
      p.pangkat = m.ujian; ubah.push(`Pangkat baru: ${PANGKAT_NAMA[m.ujian]}`); { const r = lebih ? 18 : 8; p.rep = jepit(p.rep + r, -100, 100); ubah.push(`Reputasi +${r}`); }
      catat(G, `Kamu lulus ${d.nama} dan menjadi ${PANGKAT_NAMA[m.ujian]}.`, 'pribadi'); kenang(G, m.ujian === 3 ? 5 : 3, `Menjadi ${PANGKAT_NAMA[m.ujian]}.`);
      teks = 'Namamu dipanggil. Seseorang memberi hormat lebih dulu, dan butuh sedetik untuk sadar bahwa hormat itu untukmu.';
    } else {
      const b = Math.round(bayarMisi(m) * (sempurna ? 1.2 : 1) * (lebih ? 1.5 : 1) * (1 + Math.max(0, m.buron ? -p.rep : p.rep) / 500));
      p.ryo += b; ubah.push(`${ISTILAH.uang} +${b}`);
      const rp = (sempurna ? Math.ceil(rk.jasa / 2) + 1 : 1) * (m.buron ? -1 : 1);
      p.rep = jepit(p.rep + rp, -100, 100);
      if (m.buron) ubah.push(`Reputasi ${rp}`, ...akibatBuron(G, d, m, sempurna));
      else { p.jasa += jasa; G.desa[p.desa].kas += Math.round(rk.bayar * (m.pajak ?? 40) / 100); ubah.push(`Jasa +${jasa}`, `Reputasi +${rp}`); }
      teks = sempurna ? 'Semuanya berjalan sesuai rencana, dan itu jauh lebih jarang terjadi dari yang orang kira.' : 'Tugas selesai. Perban dan laporan menyusul.';
    }
    // Pengalaman: misi yang lebih sulit dari kemampuanmu mengajarkan lebih banyak.
    const xp = Math.round(jepit(0.5 + (sulitMisi(m) - p.atr[d.utama]) / 40, 0, 1.4) * laju(p.umur) * 10) / 10;
    if (xp) { p.atr[d.utama] = jepit(p.atr[d.utama] + xp, 1, 100); ubah.push(`${ATRIBUT[d.utama].nama} +${xp.toLocaleString('id')}`); }
    if (!sempurna) { luka(7, 16); }
    if (!m.ujian && p.vit > 0) { if (d.rank === 'S') { p.hitungS = (p.hitungS || 0) + 1; kenang(G, 4, `Menuntaskan misi Rank S, "${d.nama}".`); } if (d.rank === 'S') catatPusaka(G, `Dibawa ${p.nama} dalam misi "${d.nama}".`); mungkinTemuan(G, d.rank, sempurna || lebih); }
    tegang(sempurna ? 3 : 7);
    G.regu.forEach(i => ubahRel(p, i, sempurna ? 5 : 4));
    if (j && m.musuh && !m.ujian && peluang(G, 0.35)) {
      // Ada saksi. Kadang jadi dilema, kadang kabarnya bocor begitu saja.
      if (G.hitung - (G.terakhir.saksi ?? -99) >= 24) G.antre.push({ id: 'saksi', ctx: { jurus: jid, musuh: m.musuh } });
      else { tambahEksposur(G, jid, m.musuh, 8, true); ubah.push(`Eksposur ${j.nama} di ${DESA[m.musuh].nama} +8%`); }
    }
  } else if (s >= -19) {
    tingkat = 'Gagal, tetapi selamat';
    teks = 'Kalian pulang dengan tangan kosong dan alasan yang tidak ingin didengar siapa pun.';
    luka(5, 12); tegang(12);
    p.rep = jepit(p.rep - 2, -100, 100); ubah.push('Reputasi -2');
    if (m.ujian) teks = 'Kamu belum lulus. Ujian dibuka lagi musim depan.';
  } else {
    tingkat = 'Bencana';
    const rekan = G.regu.map(i => orang(G, i));
    const mrd = muridPenolong(G), penolong = rekan.find(o => rel(p, o.id).trust >= 60 && peluang(G, 0.7)) || mrd;
    luka(...(penolong ? [18, 32] : [32, 55])); tegang(22);
    p.rep = jepit(p.rep - 5, -100, 100); ubah.push('Reputasi -5');
    teks = penolong && penolong === mrd ? `Semuanya runtuh. Lalu ${penolong.nama}, muridmu dulu, muncul entah dari mana dan menggendongmu pulang.` : penolong ? `Semuanya runtuh. ${penolong.nama} kembali untukmu ketika ia bisa saja lari.` : 'Semuanya runtuh. Kamu merangkak pulang selama dua hari.';
    const korban = rekan.find(() => peluang(G, 0.16 * berat));
    if (korban && p.vit > 0) {
      const pelaku = m.musuh && pilih(G, hidup(G).filter(o => o.desa === m.musuh && o.pangkat >= 2));
      matikan(G, korban, pelaku ? `gugur di tangan ${pelaku.nama} dari ${DESA[m.musuh].nama}` : `gugur dalam misi "${d.nama}"`, pelaku || null);
      ubah.push(`${korban.nama} gugur`);
      if (pelaku) ubah.push(`Benang Dendam: ${pelaku.nama}`);
    }
    if (p.vit > 0 && p.vit < 30 && peluang(G, 0.45) && !punya(p, 'luka')) {
      p.sifat.push('luka'); p.vitMaks -= 6; p.atr.tempur = Math.max(1, p.atr.tempur - 4); ubah.push('Trait baru: Luka Permanen');
    }
  }
  if (p.vit <= 0) matikan(G, p, `gugur dalam misi "${d.nama}"`);
  else if (!m.ujian && !m.buron) undiEventMisi(G);
  return { judul: d.nama, tingkat, teks, ubah };
}

// ---------- Buronan ----------
function akibatBuron(G, d, m, sempurna) {
  const p = pemain(G), u = tambahBuruan(G, d.buruan * (sempurna ? 0.8 : 1.2));
  if (d.akibat === 'kas' && m.musuh) { G.desa[m.musuh].kas = Math.max(0, G.desa[m.musuh].kas - d.bayar); u.push(`Kas ${DESA[m.musuh].nama} -${d.bayar}`); }
  if (d.akibat === 'gulungan' && sempurna && (p.gulungan || []).length < 3) {
    const elemen = pilih(G, Object.keys(ELEMEN)), fungsi = pilih(G, Object.keys(FUNGSI)), id = 'j' + G.nid++;
    const nama = `${pilih(G, ['Taring', 'Nafas', 'Cakar', 'Bisikan', 'Tirai', 'Gema'])} ${{ api: 'Bara', air: 'Arus', tanah: 'Batu', angin: 'Topan', petir: 'Guntur', fisik: 'Besi', ilusi: 'Kabut', medis: 'Lumut' }[elemen]}`;
    G.jurus[id] = { id, nama, elemen, fungsi, terlarang: false, daya: 10 + bulat(G, 0, 3), pembuat: `seseorang dari ${DESA[m.musuh].nama}`, julukan: false, eksposur: {} };
    p.gulungan = [...(p.gulungan || []), id]; u.push(`Gulungan baru: ${nama}`);
  }
  return u;
}
export function pindahSembunyi(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  pakai(G);
  const n = kuatSembunyi(p); p.stress = jepit(p.stress + 3, 0, 100);
  return { judul: 'Pindah persembunyian', teks: pilih(G, ['Gua baru, nama baru, dan cerita baru tentang dari mana asal bekas lukamu.', 'Kamu meninggalkan jejak kaki ke utara, lalu berjalan ke selatan di atas batu.', 'Poster wajahmu di pasar kini punya kumis. Itu membantu lebih dari yang kamu kira.']), ubah: [...tambahBuruan(G, -n), 'Stress +3'] };
}
export function ajukanAmpun(G) {
  const p = pemain(G), b = p.buron;
  if (sisaAksi(G) < 1) return habis;
  if (G.hitung - b.tolak < JEDA_AMPUN) return { galat: 'Permohonan terakhirmu baru saja ditolak. Tunggu setahun.' };
  if (p.ryo < tebusan(p)) return { galat: `Siapkan ${tebusan(p)} ${ISTILAH.uang} untuk melunasi nilai buruanmu.` };
  pakai(G);
  const asal = DESA[b.asal].nama, harga = tebusan(p);
  if (acak(G) * 100 < peluangAmpun(G)) {
    p.ryo -= harga;
    return { judul: 'Gerbang dibuka', teks: `Penjaga ${asal} membaca surat itu dua kali, lalu menyingkir. Tidak ada yang bersorak. Tidak ada yang menyerang juga.`, ubah: [`${ISTILAH.uang} -${harga}`, ...pulang(G)] };
  }
  b.tolak = G.hitung; p.stress = jepit(p.stress + 10, 0, 100);
  return { judul: 'Permohonan ditolak', teks: `Suratmu kembali dalam keadaan terbakar separuh. Uangmu tidak diambil. ${asal} ingin kamu tahu bahwa itu pun penghinaan.`, ubah: ['Stress +10', 'Bisa dicoba lagi setahun lagi'] };
}

// ---------- Jurus ----------
export const BIAYA_RACIK = 40, BIAYA_UBAH = 30, MAKS_JURUS = 5;
export const peluangRacik = p => jepit(45 + p.atr.teknik * 0.5 + p.atr.wawasan * 0.3, 10, 95) / 100;
export function racik(G, { nama, elemen, fungsi, terlarang }) {
  const p = pemain(G);
  nama = String(nama || '').trim().slice(0, 28);
  if (sisaAksi(G) < 1) return habis;
  if (!nama) return { galat: 'Beri nama jurusmu dulu.' };
  if (!ELEMEN[elemen] || !FUNGSI[fungsi]) return { galat: 'Pilih elemen dan fungsi jurus.' };
  if (p.jurus.length >= MAKS_JURUS) return { galat: `Kamu hanya bisa menguasai ${MAKS_JURUS} jurus.` };
  if (p.ryo < BIAYA_RACIK) return { galat: `Bahan riset butuh ${BIAYA_RACIK} ${ISTILAH.uang}.` };
  pakai(G); p.ryo -= BIAYA_RACIK;
  if (!peluang(G, peluangRacik(p))) {
    p.atr.teknik = jepit(p.atr.teknik + 1.5, 1, 100);
    return { judul: 'Racikan gagal', teks: 'Asap ungu, alis hangus, dan satu halaman catatan tentang apa yang tidak boleh diulang.', ubah: [`${ISTILAH.uang} -${BIAYA_RACIK}`, 'Teknik +1,5'] };
  }
  const id = 'j' + G.nid++;
  const daya = Math.round((5 + p.atr.teknik * 0.05 + p.atr.wawasan * 0.03 + acak(G) * 2) * (terlarang ? 1.8 : 1));
  G.jurus[id] = { id, nama, elemen, fungsi, terlarang: !!terlarang, daya, pembuat: p.nama, julukan: false, eksposur: {} };
  p.jurus.push(id); p.racikan = (p.racikan || 0) + 1;
  catat(G, `Kamu menciptakan jurus ${nama}.`, 'pribadi'); kenang(G, 2, `Menciptakan jurus ${nama}.`);
  return { judul: nama, teks: 'Segel terakhir mengunci. Jurus ini sekarang milikmu.', ubah: [`${ISTILAH.uang} -${BIAYA_RACIK}`, `Daya ${daya}`, terlarang ? 'Terlarang: vitalitas maks -3 setiap dipakai' : 'Standar'] };
}
export function ubahJurus(G, id) {
  const p = pemain(G), j = G.jurus[id];
  if (sisaAksi(G) < 1) return habis;
  if (p.ryo < BIAYA_UBAH) return { galat: `Modifikasi butuh ${BIAYA_UBAH} ${ISTILAH.uang}.` };
  pakai(G); p.ryo -= BIAYA_UBAH;
  for (const d of Object.keys(j.eksposur)) j.eksposur[d] = Math.round(j.eksposur[d] * 0.3);
  j.daya += 1;
  return { judul: `${j.nama} dimodifikasi`, teks: 'Urutan segelnya berubah. Siapa pun yang sudah menghafalnya harus mulai dari awal.', ubah: [`${ISTILAH.uang} -${BIAYA_UBAH}`, 'Daya +1', 'Eksposur turun 70% di semua desa'] };
}
export function pelajariGulungan(G, id) {
  const p = pemain(G), j = G.jurus[id];
  if (sisaAksi(G) < 1) return habis;
  if (p.umur < 10) return { galat: 'Gulungan keluarga baru boleh dibuka di usia 10 tahun.' };
  if (p.jurus.length >= MAKS_JURUS) return { galat: `Kamu hanya bisa menguasai ${MAKS_JURUS} jurus.` };
  pakai(G);
  p.gulungan = p.gulungan.filter(x => x !== id); p.jurus.push(id);
  return { judul: `${j.nama} dipelajari`, teks: `Tulisan tangan ${j.pembuat} di pinggir gulungan menjelaskan apa yang tidak tertulis di tengahnya.`, ubah: ['Jurus warisan dikuasai'] };
}
export function lupakanJurus(G, id) { const p = pemain(G); p.jurus = p.jurus.filter(x => x !== id); return { judul: 'Jurus dilepas', teks: 'Satu tempat kosong untuk jurus baru.', ubah: [] }; }

// ---------- Sosial ----------
export function nongkrong(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (p.ryo < 10) return { galat: `Traktiran butuh 10 ${ISTILAH.uang}.` };
  pakai(G); p.ryo -= 10;
  G.regu.forEach(i => ubahRel(p, i, 9 + p.atr.karisma / 12, -2));
  p.stress = jepit(p.stress - 9, 0, 100);
  return { judul: p.buron ? 'Semeja dengan komplotan' : 'Semeja dengan regu', teks: `${G.regu.map(i => orang(G, i).nama).join(' dan ')} berebut tusuk sate terakhir. Kamu yang mendapatkannya.`, ubah: [`${ISTILAH.uang} -10`, 'Trust regu naik', 'Stress -9'] };
}
export function bermain(G, id) {
  const p = pemain(G), o = orang(G, id);
  if (sisaAksi(G) < 1) return habis;
  pakai(G); ubahRel(p, id, 16, 0); p.atr.karisma = jepit(p.atr.karisma + 1.5, 1, 100); p.stress = jepit(p.stress - 8, 0, 100);
  return { judul: `Bermain dengan ${o.nama}`, teks: 'Kalian membangun markas rahasia dari papan bekas. Letaknya sangat tidak rahasia.', ubah: [`Trust ${o.nama} naik`, 'Karisma +1,5', 'Stress -8'] };
}
export function dengarRumor(G, desa) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (p.ryo < 15) return { galat: `Informan minta 15 ${ISTILAH.uang}.` };
  pakai(G); p.ryo -= 15;
  const akurat = acak(G) * 100 < p.atr.intrik + p.atr.wawasan * 0.3;
  catatIntel(G, desa, akurat);
  p.atr.intrik = jepit(p.atr.intrik + 0.8, 1, 100);
  return { judul: `Rumor tentang ${DESA[desa].nama}`, teks: akurat ? 'Dua orang yang tidak saling kenal menceritakan hal yang sama. Ini bisa dipercaya.' : 'Ceritanya berubah tiap gelas. Anggap saja perkiraan kasar.', ubah: [`${ISTILAH.uang} -15`, akurat ? 'Intel akurat' : 'Intel perkiraan', 'Lihat di Mode Dunia'] };
}
export function cariCalon(G) {
  const p = pemain(G);
  G.calon = G.calon.filter(i => orang(G, i) && bolehNikah(G, p, orang(G, i)));
  const sisa = hidup(G).filter(o => bolehNikah(G, p, o) && !G.calon.includes(o.id)).sort((a, b) => (p.relasi[b.id]?.trust || 0) - (p.relasi[a.id]?.trust || 0) || Math.abs(a.umur - p.umur) - Math.abs(b.umur - p.umur));
  while (G.calon.length < 3 && sisa.length) G.calon.push(sisa.shift().id);
  return G.calon.map(i => orang(G, i));
}
export function dekati(G, id) {
  const p = pemain(G), o = orang(G, id);
  if (sisaAksi(G) < 1) return habis;
  if (!bolehNikah(G, p, o)) return { galat: 'Ia tidak bisa didekati lagi.' };
  pakai(G);
  const cocok = o.sifat.filter(s => p.sifat.includes(s)).length;
  ubahRel(p, id, 12 + p.atr.karisma / 6 + cocok * 5); p.stress = jepit(p.stress - 6, 0, 100);
  return { judul: `Berjalan bersama ${o.nama}`, teks: cocok ? 'Kalian menyelesaikan kalimat satu sama lain, lalu sama-sama malu.' : 'Percakapannya canggung di awal, dan terlalu singkat di akhir.', ubah: [`Trust ${o.nama} naik`, 'Stress -6'] };
}
export const MAHAR = 100;
export function lamar(G, id) {
  const p = pemain(G), o = orang(G, id);
  if (sisaAksi(G) < 1) return habis;
  if (!bolehNikah(G, p, o) || p.pasangan) return { galat: 'Lamaran tidak mungkin dilakukan.' };
  if (rel(p, id).trust < 60) return { galat: `${o.nama} belum cukup mengenalmu (Trust minimal 60).` };
  if (p.ryo < MAHAR) return { galat: `Upacara butuh ${MAHAR} ${ISTILAH.uang}.` };
  pakai(G);
  if ((o.klan === 'akar' || p.klan === 'akar') && o.klan !== p.klan && p.rep < 30 && !bebasNikah(G)) {
    p.stress = jepit(p.stress + 10, 0, 100);
    return { judul: 'Lamaran ditolak klan', teks: 'Klan Akar Lama tidak menikahkan anggotanya dengan orang luar. Reputasi 30 mungkin bisa mengubah pikiran mereka.', ubah: ['Stress +10'] };
  }
  p.ryo -= MAHAR; nikahkan(p, o); ubahRel(p, id, 20); p.stress = jepit(p.stress - 20, 0, 100);
  catat(G, `Kamu menikah dengan ${o.nama}.`, 'pribadi'); kenang(G, 5, `Menikah dengan ${o.nama}.`);
  return { judul: `Menikah dengan ${o.nama}`, teks: 'Hujan turun tepat saat upacara dimulai. Para tetua bilang itu pertanda baik. Kalian berdua basah kuyup dan tidak peduli.', ubah: [`${ISTILAH.uang} -${MAHAR}`, 'Stress -20'] };
}

// ---------- Pemulihan ----------
export const biayaKlinik = (G, p = pemain(G)) => (p.buron ? 60 : 30) * kaliTabib(G);
export function berobat(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  const biaya = biayaKlinik(G);
  if (p.ryo < biaya) return { galat: `Tabib minta ${biaya} ${ISTILAH.uang}.` };
  if (p.vit >= p.vitMaks) return { galat: 'Vitalitasmu sudah penuh.' };
  pakai(G); p.ryo -= biaya;
  const n = Math.min(p.vitMaks - p.vit, 34); p.vit += n;
  return { judul: 'Perawatan klinik', teks: 'Ramuannya pahit, tabibnya lebih pahit lagi. Keduanya manjur.', ubah: [`${ISTILAH.uang} -${biaya}`, `Vitalitas +${Math.round(n)}`] };
}
export function istirahat(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  pakai(G);
  const n = punya(p, 'ambisius') ? 14 : 20, v = Math.min(p.vitMaks - p.vit, 9);
  p.stress = jepit(p.stress - n, 0, 100); p.vit += v;
  return { judul: 'Istirahat di rumah', teks: 'Suara hujan di atap, teh yang dibiarkan dingin, dan tidak ada yang memanggil namamu.', ubah: [`Stress -${n}`, `Vitalitas +${Math.round(v)}`] };
}
export function waktuPasangan(G) {
  const p = pemain(G), o = orang(G, p.pasangan);
  if (sisaAksi(G) < 1) return habis;
  if (!o || o.desa !== p.desa) return { galat: 'Pasanganmu tidak ada di sini.' };
  pakai(G); G.musimBersama = true; ubahRel(p, o.id, 10); p.stress = jepit(p.stress - 14, 0, 100);
  return { judul: `Musim bersama ${o.nama}`, teks: 'Kalian memperbaiki pagar, gagal memasak, dan tertawa lebih banyak dari setahun terakhir.', ubah: ['Stress -14', 'Peluang punya anak naik musim ini'] };
}
export function ajariAnak(G, id) {
  const p = pemain(G), o = orang(G, id);
  if (sisaAksi(G) < 1) return habis;
  pakai(G);
  const a = Object.keys(p.atr).sort((x, y) => p.atr[y] - p.atr[x])[bulat(G, 0, 1)];
  const n = Math.round((2 + p.atr[a] / 25) * 10) / 10;
  o.atr[a] = jepit(o.atr[a] + n, 1, 100); ubahRel(p, id, 8); p.stress = jepit(p.stress - 5, 0, 100);
  return { judul: `Mengajari ${o.nama}`, teks: `${o.nama} bertanya "kenapa" sebelas kali. Kamu tahu jawaban untuk sembilan di antaranya.`, ubah: [`${ATRIBUT[a].nama} ${o.nama} +${n.toLocaleString('id')}`, 'Stress -5'] };
}
