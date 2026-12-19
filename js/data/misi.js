// Misi. utama/kedua: atribut yang dinilai. fungsi: jurus yang cocok. musuh: ada desa lawan (bisa muncul saksi).
export const RANK = {
  D: { sulit: 24, bayar: 35, jasa: 1, pangkat: 1 },
  C: { sulit: 36, bayar: 55, jasa: 2, pangkat: 1 },
  B: { sulit: 50, bayar: 85, jasa: 4, pangkat: 2 },
  A: { sulit: 65, bayar: 130, jasa: 7, pangkat: 3 },
  S: { sulit: 80, bayar: 220, jasa: 12, pangkat: 3 },
};
export const PAJAK = 0.4;
export const MISI = [
  { id: 'kucing', rank: 'D', nama: 'Cari ternak yang hilang', utama: 'wawasan', kedua: 'karisma', fungsi: 'jebakan', teks: 'Seekor sapi milik pedagang beras kabur ke hutan. Jejaknya masih baru.' },
  { id: 'ladang', rank: 'D', nama: 'Jaga ladang semalam', utama: 'tempur', kedua: 'wawasan', fungsi: 'jebakan', teks: 'Babi hutan merusak panen tiga malam berturut-turut.' },
  { id: 'surat', rank: 'D', nama: 'Antar surat tertutup', utama: 'intrik', kedua: 'karisma', fungsi: 'kabur', teks: 'Jangan dibuka, jangan terlambat, jangan bertanya.' },
  { id: 'jembatan', rank: 'D', nama: 'Bantu tukang jembatan', utama: 'teknik', kedua: 'tempur', fungsi: 'area', teks: 'Batu besar menutup aliran sungai dan tukang butuh orang yang bisa memindahkannya.' },
  { id: 'kawal', rank: 'C', nama: 'Kawal karavan garam', utama: 'tempur', kedua: 'karisma', fungsi: 'tunggal', teks: 'Jalan pegunungan sedang sepi, dan itu pertanda buruk.' },
  { id: 'bandit', rank: 'C', nama: 'Bubarkan sarang perampok', utama: 'tempur', kedua: 'teknik', fungsi: 'area', teks: 'Belasan perampok menguasai kuil tua di punggung bukit.' },
  { id: 'racun', rank: 'C', nama: 'Antar penawar racun', utama: 'wawasan', kedua: 'intrik', fungsi: 'pulih', teks: 'Satu keluarga pejabat diracun. Waktunya sampai fajar.' },
  { id: 'kedok', rank: 'C', nama: 'Menyamar di pasar malam', utama: 'intrik', kedua: 'karisma', fungsi: 'kabur', musuh: true, teks: 'Seorang kurir asing akan bertukar gulungan di antara kios topeng.' },
  { id: 'batas', rank: 'B', nama: 'Patroli garis batas', utama: 'tempur', kedua: 'wawasan', fungsi: 'tunggal', musuh: true, teks: 'Jejak sepatu di salju bukan milik regu kita.' },
  { id: 'benteng', rank: 'B', nama: 'Petakan pos musuh', utama: 'intrik', kedua: 'wawasan', fungsi: 'kabur', musuh: true, teks: 'Hitung penjaganya, gambar gerbangnya, pulang tanpa terlihat.' },
  { id: 'segel', rank: 'B', nama: 'Segel sumur terkutuk', utama: 'teknik', kedua: 'wawasan', fungsi: 'jebakan', teks: 'Air sumur itu mengeluarkan suara sejak bulan lalu.' },
  { id: 'sandera', rank: 'B', nama: 'Bebaskan sandera tabib', utama: 'karisma', kedua: 'tempur', fungsi: 'pulih', musuh: true, teks: 'Mereka mau bicara dulu. Mungkin hanya bicara.' },
  { id: 'runding', rank: 'A', nama: 'Utusan ke meja runding', utama: 'karisma', kedua: 'intrik', fungsi: 'kabur', musuh: true, teks: 'Tiga cangkir teh, dua pihak, satu yang berniat khianat.' },
  { id: 'kurir', rank: 'A', nama: 'Cegat kurir perang', utama: 'tempur', kedua: 'intrik', fungsi: 'tunggal', musuh: true, teks: 'Gulungan itu tidak boleh sampai ke seberang lembah.' },
  { id: 'tambang', rank: 'A', nama: 'Runtuhkan tambang logam', utama: 'teknik', kedua: 'tempur', fungsi: 'area', musuh: true, teks: 'Satu penyangga utama, ratusan batang besi chakra.' },
  { id: 'wabah', rank: 'A', nama: 'Hentikan wabah perbatasan', utama: 'wawasan', kedua: 'karisma', fungsi: 'pulih', teks: 'Dua desa kecil sudah sunyi. Yang ketiga masih menyalakan api.' },
  { id: 'jenderal', rank: 'S', nama: 'Duel melawan jenderal', utama: 'tempur', kedua: 'teknik', fungsi: 'tunggal', musuh: true, teks: 'Ia mengirim undangan dengan namamu di atasnya.' },
  { id: 'arsip', rank: 'S', nama: 'Curi arsip rahasia desa lawan', utama: 'intrik', kedua: 'teknik', fungsi: 'kabur', musuh: true, teks: 'Ruang itu tidak ada di peta mana pun, termasuk peta mereka.' },
  { id: 'gerbang', rank: 'S', nama: 'Tahan gerbang sendirian', utama: 'teknik', kedua: 'tempur', fungsi: 'area', musuh: true, teks: 'Bantuan datang saat matahari terbit. Sekarang tengah malam.' },
];
export const UJIAN = {
  2: { id: 'ujian2', ujian: 2, rank: 'B', sulit: 42, nama: 'Ujian Chunin', utama: 'tempur', kedua: 'wawasan', fungsi: 'tunggal', teks: 'Tiga hari di hutan tertutup. Yang keluar dengan dua gulungan, lulus.' , umur: 14, jasa: 12 },
  3: { id: 'ujian3', ujian: 3, rank: 'A', sulit: 55, nama: 'Penilaian Jonin', utama: 'teknik', kedua: 'karisma', fungsi: 'area', teks: 'Dewan ingin melihatmu memimpin regu saat semuanya berjalan salah.', umur: 18, jasa: 32 },
};
