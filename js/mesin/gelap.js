// Kehidupan ganda: papan kontrak gelap, pelaksanaan, dan menghapus jejak.
import { GELAP, UMUR_GELAP } from '../data/gelap.js';
import { DESA, DESA_UTAMA, ATRIBUT, ISTILAH } from '../data/dunia.js';
import { era } from '../data/era.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, hidup, punya, ubahRel, rel, catat } from './keadaan.js';
import { matikan } from './dunia.js';
import { tambahCuriga } from './event.js';
import { sisaAksi } from './aksi.js';

export const bisaGelap = p => p.umur >= UMUR_GELAP && !p.buron;
export const dataGelap = k => GELAP.find(x => x.id === k.id);
const isi = (G, t, k) => t.replace('{klien}', DESA[k.klien].nama).replace('{target}', orang(G, k.target)?.nama ?? 'seseorang');
export const teksGelap = (G, k) => isi(G, dataGelap(k).teks[k.t], k);

export function segarkanGelap(G) {
  const p = pemain(G);
  G.gelap = [];
  if (!bisaGelap(p) || G.hitung < (p.gangTutup || 0)) return;
  const boleh = GELAP.filter(g => p.pangkat >= g.pangkat), isiPapan = new Set(['selundup']);
  while (isiPapan.size < Math.min(3, boleh.length)) isiPapan.add(pilih(G, boleh).id);
  for (const g of boleh.filter(x => isiPapan.has(x.id))) {
    const k = { id: g.id, klien: pilih(G, DESA_UTAMA.filter(d => d !== p.desa)), t: bulat(G, 0, g.teks.length - 1), target: null };
    if (g.akibat === 'singkir') {
      // Target: shinobi dewasa desa mana pun, bukan keluarga, regu, atau pemimpin desa.
      const c = hidup(G).filter(o => o.desa !== 'lembah' && o.pangkat >= 2 && o.umur >= 20 && o.id !== p.id && o.id !== p.pasangan && !p.anak.includes(o.id) && !p.ortu.includes(o.id) && !o.ortu.some(i => p.ortu.includes(i)) && !G.regu.includes(o.id) && !DESA_UTAMA.some(d => G.desa[d].pemimpin === o.id));
      if (!c.length) continue;
      k.target = pilih(G, c).id;
    }
    G.gelap.push(k);
  }
}
export const targetAda = (G, k) => !k.target || !!orang(G, k.target)?.hidup;

const sulit = (G, k) => (k.target ? Math.max(dataGelap(k).sulit, orang(G, k.target).atr.tempur * 0.9) : dataGelap(k).sulit) + nama(pemain(G)) * 26;
const skor = (G, k) => { const p = pemain(G), d = dataGelap(k); return p.atr[d.utama] * 0.7 + p.atr[d.kedua] * 0.35 + (punya(p, 'nekat') ? 3 : 0) - (p.vit < 30 ? 8 : 0) - sulit(G, k); };
// Lemparan seragam -16..16. >=6 mulus, >=-5 berhasil, >=-15 gagal, sisanya kepergok.
export function peluangGelap(G, k) { const s = skor(G, k), P = b => jepit((s + 16 - b) / 32, 0, 1); return { mulus: P(6), sukses: P(-5), selamat: P(-15) }; }
// Terlalu sering beraksi dalam waktu dekat (panas) membuat tiap kontrak makin mencolok.
export const curigaKontrak = (p, d) => Math.max(2, Math.round(d.curiga * (1 - p.atr.intrik / 450) * (1 + (p.panas || 0) * 0.2)));
// Makin dikenal di Pasar Gelap, makin sulit dan makin mahal kontraknya. Penuh setelah 50 kontrak.
const nama = p => Math.min(1, (p.gelapKe || 0) / 50);
export const bayarGelap = (G, d) => Math.round(d.bayar * era(G).gelap * (1 + nama(pemain(G)) * 0.5) / 5) * 5;

export function jalankanGelap(G, i) {
  const p = pemain(G), k = G.gelap[i];
  if (sisaAksi(G) < 1) return { galat: 'Aksi musim ini sudah habis.' };
  if (!k || !targetAda(G, k)) return { galat: 'Kontrak ini sudah tidak berlaku.' };
  const d = dataGelap(k), s = skor(G, k) + acak(G) * 32 - 16, dasar = curigaKontrak(p, d), bayar = bayarGelap(G, d), ubah = [];
  G.aksi++; G.gelap.splice(i, 1); p.gelapKe = (p.gelapKe || 0) + 1; p.panas = Math.min(8, (p.panas || 0) + 1); p.malamIni = true;
  const curiga = n => ubah.push(...tambahCuriga(G, Math.round(n)));
  const stress = n => { p.stress = jepit(p.stress + n, 0, 100); ubah.push(`Stress +${n}`); };
  const luka = (a, b) => { const n = Math.round(bulat(G, a, b) * (punya(p, 'paranoid') ? 0.8 : 1)); p.vit = Math.max(0, p.vit - n); ubah.push(`Vitalitas -${n}`); };
  let teks, tingkat;
  if (s >= -5) {
    const mulus = s >= 6;
    tingkat = mulus ? 'Tanpa jejak' : 'Berhasil, tetapi ada yang melihat';
    teks = mulus ? 'Tidak ada saksi, tidak ada pertanyaan. Kamu sudah di rumah sebelum ayam pertama berkokok.' : 'Pekerjaannya selesai. Di tikungan terakhir, seseorang membuka jendela terlalu cepat.';
    p.ryo += bayar; ubah.push(`${ISTILAH.uang} +${bayar}`);
    p.atr[d.utama] = jepit(p.atr[d.utama] + 0.8, 1, 100); ubah.push(`${ATRIBUT[d.utama].nama} +0,8`);
    if (d.akibat === 'intel') { G.desa[k.klien].bonus = (G.desa[k.klien].bonus || 0) + 18; ubah.push(`Militer ${DESA[k.klien].nama} menguat`); }
    if (d.akibat === 'sabotase') { G.desa[p.desa].kas = Math.max(0, G.desa[p.desa].kas - 150); G.bara = jepit(G.bara + 1.5, 0, 100); ubah.push(`Kas ${DESA[p.desa].nama} -150`); catat(G, `Gudang ${DESA[p.desa].nama} terbakar di malam hari. Pelakunya belum diketahui.`, 'politik'); }
    if (d.akibat === 'singkir') {
      const t = orang(G, k.target);
      catat(G, `${t.nama} dari ${DESA[t.desa].nama} tidak pernah pulang. Pelakunya belum diketahui.`, 'duka');
      matikan(G, t, 'tidak pernah pulang', p);
      ubah.push(`${t.nama} tewas`, 'Keluarganya menyimpan dendam');
    }
    curiga(dasar * (mulus ? 0.6 : 1));
  } else if (s >= -15) {
    tingkat = 'Gagal';
    teks = 'Kontaknya tidak datang, yang datang justru patroli. Kamu menghabiskan malam di bawah lantai gudang.';
    luka(4, 10); curiga(dasar * 1.2);
  } else {
    tingkat = 'Kepergok';
    teks = 'Seseorang meneriakkan ciri-cirimu. Kamu lolos lewat atap, dengan darah di lengan baju.';
    luka(16, 30); curiga(dasar * 1.8);
  }
  stress((d.akibat === 'singkir' && punya(p, 'kasih') ? 22 : 6) + (punya(p, 'setia') && d.akibat ? 10 : 0));
  if (p.vit <= 0) matikan(G, p, 'tewas di lorong gelap, jauh dari siapa pun yang mengenalnya');
  return { judul: d.nama, tingkat, teks, ubah };
}

export const kuatBersih = p => Math.round(6 + p.atr.intrik / 11);
export function bersihkanJejak(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return { galat: 'Aksi musim ini sudah habis.' };
  if (!p.curiga) return { galat: 'Tidak ada jejak yang perlu dihapus.' };
  G.aksi++;
  p.atr.intrik = jepit(p.atr.intrik + 0.5, 1, 100);
  return { judul: 'Jejak dihapus', teks: pilih(G, ['Buku catatan penjaga malam kehilangan satu halaman.', 'Kamu terlihat di tiga tempat ramai pada malam yang sama. Semua orang ingat kamu di sana.', 'Sepatu lama dibakar, rute pulang diganti, dan satu penjaga warung lupa pernah melihatmu.']), ubah: [...tambahCuriga(G, -kuatBersih(p)), 'Intrik +0,5'] };
}

// Dipanggil tiap musim.
export function curigaMusiman(G) {
  const p = pemain(G);
  const beraksi = p.malamIni; p.malamIni = false;
  if (!beraksi) p.panas = Math.max(0, (p.panas || 0) - 1);
  if (!p.curiga) return;
  const pelapor = p.curiga >= 50 && G.regu.map(i => orang(G, i)).find(o => rel(p, o.id).trust < 25 && peluang(G, 0.3));
  if (pelapor) { catat(G, `${pelapor.nama} melaporkan kebiasaan malammu ke atasan.`, 'duka'); tambahCuriga(G, 12); } else if (!beraksi) tambahCuriga(G, -3);
}
