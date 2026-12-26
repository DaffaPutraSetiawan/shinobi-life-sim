// Target hidup. nilai(p, G) dibandingkan dengan maks. batas: umur terakhir. mulai: kapan target ini masih masuk akal ditawarkan.
import { ISTILAH } from './dunia.js';
const punyaGelar = (p, g) => (p.gelar?.includes(g) ? 1 : 0);
export const TARGET = [
  { id: 'okashira', jenis: 'jalan', nama: `Jadi ${ISTILAH.pemimpin} sebelum usia 40`, ket: 'Butuh Jonin, usia 30, dan reputasi 40.', maks: 1, batas: 40, nilai: p => punyaGelar(p, ISTILAH.pemimpin), mulai: p => p.umur <= 30 && !p.buron },
  { id: 'kepala', jenis: 'jalan', nama: 'Jadi Kepala Klan sebelum usia 40', ket: 'Butuh Jonin, usia 25, dan dukungan 40.', maks: 1, batas: 40, nilai: p => punyaGelar(p, 'Kepala Klan'), mulai: p => p.klan && p.umur <= 31 && !p.buron },
  { id: 'ketua', jenis: 'jalan', nama: 'Jadi Ketua Sindikat', ket: 'Jalan gelap: jadi buronan, lalu rebut kursinya lewat duel.', maks: 1, nilai: p => punyaGelar(p, 'Ketua Sindikat'), mulai: p => p.umur <= 40 },
  { id: 'jonin', jenis: 'jalan', nama: 'Jadi Jonin sebelum usia 23', ket: 'Kumpulkan jasa sejak Genin dan jangan menunda ujian.', maks: 1, batas: 23, nilai: p => (p.pangkat >= 3 ? 1 : 0), mulai: p => p.umur <= 15 },
  { id: 'hormat', jenis: 'jalan', nama: 'Capai reputasi 75', ket: 'Dikenal dan dihormati di mana-mana.', maks: 75, nilai: p => Math.max(0, p.rep), mulai: p => p.rep < 45 && p.rep > -20 },
  { id: 'takut', jenis: 'jalan', nama: 'Capai reputasi -60', ket: 'Orang menyeberang jalan saat melihatmu.', maks: 60, nilai: p => Math.max(0, -p.rep), mulai: p => p.rep < 10 && p.rep > -30 },
  { id: 'misis', jenis: 'diri', nama: 'Tuntaskan empat misi Rank S', ket: 'Terbuka setelah Jonin. Sulit dan bisa mematikan.', maks: 4, nilai: p => p.hitungS || 0, mulai: p => p.umur <= 38 },
  { id: 'duel', jenis: 'diri', nama: 'Menangkan delapan duel', ket: 'Semua duel dihitung, termasuk latihan dan pertandingan.', maks: 8, nilai: p => p.menangDuel || 0, mulai: p => p.umur <= 40 },
  { id: 'jurus', jenis: 'diri', nama: 'Ciptakan lima jurus', ket: 'Racik di Balai Gulungan. Jurus lama boleh dilepas.', maks: 5, nilai: p => p.racikan || 0, mulai: p => p.umur <= 45 },
  { id: 'kaya', jenis: 'diri', nama: `Kumpulkan 4.000 ${ISTILAH.uang}`, ket: 'Harus ada di tanganmu sekaligus.', maks: 4000, nilai: p => p.ryo, mulai: p => p.umur <= 45 },
  { id: 'tua', jenis: 'diri', nama: 'Hidup sampai usia 70', ket: 'Jarang ada shinobi yang sampai.', maks: 70, nilai: p => Math.floor(p.umur), mulai: p => p.umur <= 50 },
  { id: 'bersih', jenis: 'diri', nama: 'Sampai usia 50 tanpa kontrak gelap', ket: 'Satu kontrak saja di Pasar Gelap, dan target ini gagal.', maks: 50, nilai: p => Math.floor(p.umur), putus: p => p.gelapKe > 0 || !!p.buron, mulai: p => p.umur <= 32 },
  { id: 'murid', jenis: 'keluarga', nama: 'Luluskan dua murid setia', ket: 'Kesetiaan 60 ke atas saat lulus. Terbuka setelah Jonin.', maks: 2, nilai: p => (p.lulusan || []).filter(r => r.status === 'lulus' && r.setia >= 60).length, mulai: p => p.umur <= 36 },
  { id: 'anak', jenis: 'keluarga', nama: 'Antar tiga anak sampai dewasa', ket: 'Tiga anak yang hidup sampai usia 18.', maks: 3, nilai: (p, G) => p.anak.filter(i => G.orang[i]?.umur >= 18).length, mulai: p => p.umur <= 28 },
  { id: 'dekat', jenis: 'keluarga', nama: 'Besarkan dua anak yang sangat dekat denganmu', ket: 'Kedekatan 75 ke atas di usia 12 atau lebih. Temani mereka di Rumah.', maks: 2, nilai: (p, G) => p.anak.filter(i => G.orang[i]?.umur >= 12 && G.orang[i].asuh?.dekat >= 75).length, mulai: p => p.umur <= 32 },
  { id: 'cinta', jenis: 'keluarga', nama: 'Capai Trust 95 dengan pasanganmu', ket: 'Luangkan waktu bersamanya di Rumah.', maks: 95, nilai: p => (p.pasangan ? p.relasi[p.pasangan]?.trust || 0 : 0), mulai: p => p.umur <= 45 },
  { id: 'pusaka', jenis: 'keluarga', nama: 'Simpan empat pusaka sekaligus', ket: 'Ditemukan, direbut, atau ditempa.', maks: 4, nilai: (p, G) => Object.values(G.pusaka).filter(x => !x.hilang).length, mulai: p => p.umur <= 45 },
  { id: 'damai', jenis: 'keluarga', nama: 'Wafat di atas usia 50 tanpa Benang Dendam', ket: 'Dinilai di akhir hidupmu. Dendam yang sudah putus tidak dihitung.', maks: 50, akhir: true, nilai: p => Math.floor(p.umur), syarat: p => !p.dendam.length, mulai: p => p.umur <= 45 },
];
export const BONUS_PEWARIS = 10;
