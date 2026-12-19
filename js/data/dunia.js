// Data statis dunia: istilah, desa, klan. Ubah di sini tanpa menyentuh logika.

// Istilah yang tampil ke pemain. Ganti di satu tempat ini kalau mau nama lain.
export const ISTILAH = {
  pemimpin: 'Okashira',        // pemimpin desa (di GDD: Kage)
  buron: 'Kitab Buron',        // daftar buronan (di GDD: Bingo Book)
  uang: 'Ryo',
};

export const MUSIM = ['Musim Semi', 'Musim Panas', 'Musim Gugur', 'Musim Dingin'];
export const PANGKAT = ['Murid', 'Genin', 'Chunin', 'Jonin'];

export const ATRIBUT = {
  tempur: { nama: 'Tempur', ket: 'Senjata, taijutsu, duel jarak dekat' },
  teknik: { nama: 'Teknik', ket: 'Chakra, elemen, daya jurus' },
  intrik: { nama: 'Intrik', ket: 'Menyusup, menipu, membaca jebakan' },
  karisma: { nama: 'Karisma', ket: 'Kepercayaan regu, negosiasi, pasangan' },
  wawasan: { nama: 'Wawasan', ket: 'Belajar jurus, taktik, medis' },
};

export const DESA = {
  kirimori: {
    nama: 'Kirimori', arti: 'Desa Rimba Kabut', warna: '#2f6b57', hubDasar: 5,
    ket: 'Tradisional, menjunjung ikatan regu dan diplomasi.',
    ekonomi: 'Pengawalan dagang dan pengobatan',
    konflik: 'Klan bangsawan lama melawan ninja rakyat biasa yang naik daun.',
  },
  tetsugake: {
    nama: 'Tetsugake', arti: 'Desa Tebing Besi', warna: '#8a3b2e', hubDasar: -5,
    ket: 'Militeristik, hierarki ketat, hukum keras bagi pembelot.',
    ekonomi: 'Pertahanan negara dan tambang logam chakra',
    konflik: 'Jenderal ekspansionis melawan Dewan Tetua yang berhemat.',
  },
  kuroshio: {
    nama: 'Kuroshio', arti: 'Desa Teluk Gelap', warna: '#2d4d86', hubDasar: -8,
    ket: 'Tertutup, pragmatis, dengan seleksi yang kejam.',
    ekonomi: 'Intelijen, sabotase, dan operasi senyap',
    konflik: 'Antar-klan saling curiga; rival disingkirkan lewat racun dan agen ganda.',
  },
  lembah: {
    nama: 'Lembah Tanpa Nama', arti: 'Zona netral', warna: '#6b5b7a', netral: true,
    ket: 'Tidak bertuan. Kota dagang kecil di antara reruntuhan.',
    ekonomi: 'Pasar gelap gulungan jurus',
    konflik: 'Tiga desa berebut pengaruh, buronan mencari tempat sembunyi.',
  },
};
export const DESA_UTAMA = ['kirimori', 'tetsugake', 'kuroshio'];

export const KLAN = {
  akar:   { nama: 'Akar Lama',    desa: 'kirimori',  warna: '#4c7a3f', bonus: { teknik: 8, wawasan: 4 }, ket: 'Elemen alam dan penyegelan.', beban: 'Menolak anggotanya menikahi orang luar klan.' },
  bayang: { nama: 'Bayang Sunyi', desa: 'kirimori',  warna: '#3d4a57', bonus: { intrik: 6, wawasan: 6 }, ket: 'Taktik, pelacakan, perangkap.', beban: 'Sering diberi tugas kotor sehingga rawan dendam.' },
  daun:   { nama: 'Daun Putih',   desa: 'kirimori',  warna: '#7fa89a', bonus: { wawasan: 8, karisma: 4, tempur: -4 }, ket: 'Medis dan penawar racun.', beban: 'Lemah di tempur langsung.' },
  bara:   { nama: 'Tempa Bara',   desa: 'tetsugake', warna: '#c2492f', bonus: { tempur: 5, teknik: 5, karisma: 2 }, ket: 'Penempa senjata penyalur chakra.', beban: 'Kaya raya, jadi sasaran pajak.' },
  batu:   { nama: 'Kulit Batu',   desa: 'tetsugake', warna: '#7c6f62', bonus: { tempur: 10 }, ket: 'Taijutsu dan tubuh sekeras batu.', beban: 'Teknik puncaknya memakan umur.' },
  bumi:   { nama: 'Patah Bumi',   desa: 'tetsugake', warna: '#a5752c', bonus: { tempur: 6, teknik: 6, karisma: -4 }, ket: 'Penghancur area dan pengepungan.', beban: 'Reputasi brutal menyulitkan diplomasi.' },
  cermin: { nama: 'Cermin Kabut', desa: 'kuroshio',  warna: '#7d6aa3', bonus: { teknik: 6, intrik: 6, karisma: -3 }, ket: 'Ilusi dan manipulasi ingatan.', beban: 'Dicurigai semua klan, termasuk desanya sendiri.' },
  arus:   { nama: 'Arus Dingin',  desa: 'kuroshio',  warna: '#3a7fa6', bonus: { tempur: 5, intrik: 7 }, ket: 'Serangan senyap lewat air dan kabut.', beban: 'Seleksi keras membuat anggota muda membelot.' },
  elang:  { nama: 'Mata Elang',   desa: 'kuroshio',  warna: '#b08a2e', bonus: { intrik: 8, wawasan: 4 }, ket: 'Jaringan mata-mata dan sandi.', beban: 'Memegang terlalu banyak rahasia.' },
};
export const WARGA = { nama: 'Warga Biasa', warna: '#5d6675', bonus: {}, ket: 'Bebas aturan klan. Belajar 10% lebih cepat.', beban: 'Tanpa teknik rahasia dan dukungan klan.' };
export const klanDari = id => KLAN[id] || WARGA;

export const ELEMEN = { api: 'Api', air: 'Air', tanah: 'Tanah', angin: 'Angin', petir: 'Petir', fisik: 'Fisik', ilusi: 'Ilusi', medis: 'Medis' };
export const FUNGSI = {
  tunggal: { nama: 'Serangan tunggal', ket: 'Cocok untuk duel dan buruan' },
  area:    { nama: 'Serangan area', ket: 'Cocok untuk pertempuran besar' },
  kabur:   { nama: 'Pengelabuan', ket: 'Cocok untuk menyusup dan lolos' },
  jebakan: { nama: 'Jebakan', ket: 'Cocok untuk intel dan penjagaan' },
  pulih:   { nama: 'Pemulihan', ket: 'Cocok untuk penyelamatan, mengurangi cedera' },
};
