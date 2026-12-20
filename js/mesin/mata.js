// Mata-mata dan kabar palsu. Pemain tidak pernah diberi tahu langsung apakah sebuah laporan benar.
import { DESA, DESA_UTAMA } from '../data/dunia.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { pemain, orang, catat, hub, musuhPerang } from './keadaan.js';
import { militer } from './dunia.js';
import { sisaAksi } from './aksi.js';
import { okashira } from './okashira.js';
import { kepalaKlan, kasKlan, tambahDukungan } from './politik.js';
import { isKetua, geng } from './sindikat.js';

export const BIAYA_MATA = 120, BIAYA_ADU = 100;
const habis = { galat: 'Aksi musim ini sudah habis.' };
export const jabatan = G => (okashira(G) ? 'okashira' : kepalaKlan(G) ? 'kepala' : isKetua(G) ? 'ketua' : null);
// Mata-mata dibayar dari kas jabatan, bukan dari kantong sendiri.
export function kas(G, n = 0) {
  const p = pemain(G), j = jabatan(G), o = j === 'okashira' ? G.desa[p.desa] : j === 'kepala' ? G.klan[p.klan] : j === 'ketua' ? geng(G) : null;
  if (!o) return 0;
  if (j === 'kepala') kasKlan(G);
  o.kas = Math.max(0, o.kas + n);
  return o.kas;
}
export const NAMA_KAS = { okashira: 'Kas desa', kepala: 'Kas klan', ketua: 'Kas sindikat' };
export const sasaran = G => DESA_UTAMA.filter(d => d !== pemain(G).desa);

export function tanam(G, d) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (!jabatan(G) || !sasaran(G).includes(d) || G.mata?.[d]) return { galat: 'Mata-mata tidak bisa ditanam di sana.' };
  if (kas(G) < BIAYA_MATA) return { galat: `${NAMA_KAS[jabatan(G)]} butuh ${BIAYA_MATA}.` };
  G.aksi++; kas(G, -BIAYA_MATA);
  (G.mata ??= {})[d] = { sejak: G.hitung, mutu: Math.round(jepit(48 + p.atr.intrik * 0.45 + bulat(G, -10, 10), 35, 94)), ganda: false };
  lapor(G, d);
  return { judul: `Mata di ${DESA[d].nama}`, teks: pilih(G, ['Ia akan membuka toko payung di dekat gerbang. Payungnya jelek, tetapi sudut pandangnya bagus.', 'Juru masak baru di dapur markas mereka. Katanya supnya lumayan.', 'Kamu tidak akan bertemu dengannya lagi. Hanya tulisannya yang akan datang, terselip di gulungan kain.']), ubah: [`${NAMA_KAS[jabatan(G)]} -${BIAYA_MATA}`, 'Laporan datang tiap musim'] };
}
function lapor(G, d) {
  const m = G.mata[d], benar = !m.ganda && acak(G) * 100 < m.mutu, k = benar ? 1 : pilih(G, [0.5, 0.62, 1.45, 1.7]);
  const b = n => Math.round(n * k * (0.96 + acak(G) * 0.08));
  G.intel[d] = { militer: b(militer(G, d)), kas: b(G.desa[d].kas), kapan: G.hitung, akurat: benar, sumber: 'mata' };
}
// Perkiraan yang boleh dilihat pemain: mutu awal, tanpa membocorkan agen ganda.
export const keandalan = (G, m) => (m.teruji != null ? `lulus ujian ${G.hitung - m.teruji < 1 ? 'musim ini' : `${G.hitung - m.teruji} musim lalu`}` : m.mutu >= 78 ? 'tampak terampil' : m.mutu >= 58 ? 'tampak cukup baik' : 'tampak gugup');
export const peluangUji = G => Math.round(jepit(35 + pemain(G).atr.intrik * 0.6, 30, 92));
export function uji(G, d) {
  const m = G.mata?.[d];
  if (sisaAksi(G) < 1) return habis;
  if (!m) return { galat: 'Tidak ada mata-mata di sana.' };
  G.aksi++;
  if (acak(G) * 100 >= peluangUji(G)) return { judul: 'Ujian yang tidak menjawab', teks: 'Jawabannya masuk akal. Jawaban yang salah juga biasanya begitu.', ubah: ['Belum ada kepastian'] };
  if (m.ganda) { delete G.mata[d]; delete G.intel[d]; return { judul: 'Agen ganda', teks: `Ia menyebut kata sandi yang hanya kamu berikan kepada ${DESA[d].nama}. Semua laporannya selama ini ditulis untukmu oleh mereka.`, ubah: [`Mata-mata di ${DESA[d].nama} dibongkar`, 'Laporan terakhirnya palsu'] }; }
  m.teruji = G.hitung; m.mutu = Math.min(97, m.mutu + 8);
  const salah = G.intel[d]?.sumber === 'mata' && !G.intel[d].akurat; if (salah) lapor2(G, d);
  return { judul: 'Ia masih milikmu', teks: 'Tiga pertanyaan, tiga jawaban yang tidak mungkin ia karang.', ubah: ['Mata-mata ini setia', salah ? 'Laporan terakhirnya keliru dan sudah diperbaiki' : 'Laporan terakhirnya benar'] };
}
const lapor2 = (G, d) => { G.intel[d] = { militer: militer(G, d), kas: G.desa[d].kas, kapan: G.hitung, akurat: true, sumber: 'mata' }; };
export function tarik(G, d) {
  if (!G.mata?.[d]) return { galat: 'Tidak ada mata-mata di sana.' };
  delete G.mata[d];
  return { judul: 'Ditarik pulang', teks: 'Toko payung itu tutup tanpa pemberitahuan. Tidak ada yang merindukan payungnya.', ubah: [`Mata-mata di ${DESA[d].nama} pulang`] };
}

// ---------- Kabar palsu: mengadu dua desa lain ----------
export const pasanganAdu = G => { const s = sasaran(G), h = []; for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (G.mata?.[s[i]] || G.mata?.[s[j]]) h.push([s[i], s[j]]); return h; };
export const peluangAdu = G => Math.round(jepit(22 + pemain(G).atr.intrik * 0.62, 15, 85));
export function aduDomba(G, a, b) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (!jabatan(G) || !pasanganAdu(G).some(([x, y]) => x === a && y === b)) return { galat: 'Butuh mata-mata di salah satu desa itu.' };
  if (kas(G) < BIAYA_ADU) return { galat: `${NAMA_KAS[jabatan(G)]} butuh ${BIAYA_ADU}.` };
  G.aksi++; kas(G, -BIAYA_ADU);
  const h = hub(G, a, b), ubah = [`${NAMA_KAS[jabatan(G)]} -${BIAYA_ADU}`];
  if (acak(G) * 100 < peluangAdu(G)) { h.nilai = jepit(h.nilai - 30, -100, 100); if (h.aliansi && h.nilai < 0) h.aliansi = false; G.bara = jepit(G.bara + 3, 0, 100); return { judul: 'Kabar palsu menyebar', teks: `Surat itu "ditemukan" di saku yang tepat. Di ${DESA[a].nama} dan ${DESA[b].nama}, dua orang mulai berhenti saling menyapa.`, ubah: [...ubah, `Hubungan ${DESA[a].nama} dan ${DESA[b].nama} memburuk`] }; }
  const d = G.mata[a] ? a : b; delete G.mata[d];
  if (!p.buron) for (const x of [a, b]) { const q = hub(G, p.desa, x); q.nilai = jepit(q.nilai - 14, -100, 100); }
  p.rep = jepit(p.rep - 5, -100, 100);
  return { judul: 'Suratnya dikenali', teks: 'Tintanya terlalu baru, dan tanda tangannya terlalu bagus. Keduanya tahu dari mana surat itu datang.', ubah: [...ubah, 'Reputasi -5', `Mata-mata di ${DESA[d].nama} hilang`, ...(p.buron ? [] : ['Hubungan dengan kedua desa memburuk'])] };
}

// ---------- Tiap musim ----------
export function mataMusiman(G) {
  const p = pemain(G);
  if (!G.mata || !Object.keys(G.mata).length) return;
  if (!jabatan(G)) { G.mata = {}; catat(G, 'Tanpa jabatan, jaringan mata-matamu bubar.', 'pribadi'); return; }
  for (const d of Object.keys(G.mata)) {
    const m = G.mata[d];
    if (d === p.desa) { delete G.mata[d]; continue; }
    if (!m.ganda && G.hitung - m.sejak > 2 && peluang(G, 0.035 * (1.5 - m.mutu / 100))) m.ganda = true; // ujian lama tetap tercatat, jadi pemain tidak otomatis tahu
    lapor(G, d);
    if (peluang(G, 0.03) && !G.antre.some(a => a.id === 'mata_tertangkap')) G.antre.push({ id: 'mata_tertangkap', ctx: { musuh: d } });
  }
  // Laporan genting: mungkin benar, mungkin tidak.
  const d = Object.keys(G.mata).find(x => okashira(G) && hub(G, p.desa, x).status !== 'perang' && !hub(G, p.desa, x).aliansi);
  if (d && !musuhPerang(G, p.desa).length && !musuhPerang(G, d).length && G.hitung - (G.terakhir.laporan_genting ?? -99) >= 12 && peluang(G, 0.1)) {
    const m = G.mata[d], benar = !m.ganda && acak(G) * 100 < m.mutu - 12;
    G.antre.push({ id: 'laporan_genting', ctx: { musuh: d, benar } });
  }
}

const mulaiPerang = (G, d, kabar) => { const h = hub(G, pemain(G).desa, d); h.status = 'perang'; h.sejak = G.hitung; h.aliansi = false; h.nilai = Math.min(h.nilai, -60); G.bara = jepit(G.bara + 8, 0, 100); catat(G, kabar, 'perang'); };
export function terapkanMata(G, k, n, c) {
  const p = pemain(G), d = c.musuh;
  if (k === 'hilangMata') { if (G.mata) delete G.mata[d]; return [`Mata-mata di ${DESA[d].nama} hilang`]; }
  if (k === 'hubMusuh') { if (p.buron) return []; const h = hub(G, p.desa, d); h.nilai = jepit(h.nilai + n, -100, 100); return [`Hubungan dengan ${DESA[d].nama} ${n > 0 ? 'membaik' : 'memburuk'}`]; }
  if (k === 'kasJabatan') { kas(G, n); return [`${NAMA_KAS[jabatan(G)] || 'Kas'} ${n > 0 ? '+' : ''}${n}`]; }
  if (k === 'genting') {
    const ds = G.desa[p.desa], nama = DESA[d].nama, benar = c.benar;
    if (n === 'serang') {
      if (benar) { ds.bonus = (ds.bonus || 0) + 35; mulaiPerang(G, d, `Kamu menyerang lebih dulu. Perkemahan ${nama} memang sudah siap berangkat.`); return ['Laporannya benar', `Perang dengan ${nama}`, 'Kekuatan militer +35', ...tambahDukungan(G, 12)]; }
      mulaiPerang(G, d, `Kamu menyerang ${nama} karena laporan palsu. Perkemahan itu ternyata rombongan peziarah.`); p.rep = jepit(p.rep - 15, -100, 100); return ['Laporannya palsu', `Perang dengan ${nama}`, 'Reputasi -15', ...tambahDukungan(G, -16)];
    }
    if (n === 'siaga') { ds.kas = Math.max(0, ds.kas - 120); if (benar) { hub(G, p.desa, d).nilai = jepit(hub(G, p.desa, d).nilai + 6, -100, 100); return ['Kas desa -120', `${nama} membatalkan serangannya`, ...tambahDukungan(G, 8)]; } return ['Kas desa -120', 'Tidak ada yang datang']; }
    if (n === 'periksa') return benar ? ['Laporannya benar', `${nama} memang bersiap, dan kini tahu kamu tahu`, ...tambahDukungan(G, 5)] : ['Laporannya palsu', ...(G.mata?.[d] ? (delete G.mata[d], [`Mata-mata di ${nama} dipecat`]) : [])];
    if (n === 'abai') { if (!benar) return ['Tidak terjadi apa-apa']; mulaiPerang(G, d, `${nama} menyerang tanpa peringatan. Kamu sudah diberi tahu.`); ds.kas = Math.max(0, ds.kas - 150); return ['Laporannya benar', `Perang dengan ${nama}`, 'Kas desa -150', ...tambahDukungan(G, -14)]; }
  }
  return null;
}
terapkanMata.kunci = new Set(['hilangMata', 'hubMusuh', 'kasJabatan', 'genting']);
