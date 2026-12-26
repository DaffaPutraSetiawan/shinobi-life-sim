// Pusaka keluarga. bonus.jenis: 'atr' menambah satu atribut, sisanya efek khusus. n: [biasa, setelah tiga generasi].
export const PUSAKA = {
  pedang:  { nama: 'Pedang', bonus: { jenis: 'atr', a: 'tempur' }, n: [3, 6], ciri: ['Senja', 'Embun Besi', 'Sungai Merah', 'Tulang Naga', 'Bulan Patah'] },
  kipas:   { nama: 'Kipas', bonus: { jenis: 'atr', a: 'teknik' }, n: [3, 6], ciri: ['Tujuh Angin', 'Bangau Putih', 'Bara Pagi', 'Ombak Kecil', 'Daun Emas'] },
  topeng:  { nama: 'Topeng', bonus: { jenis: 'atr', a: 'intrik' }, n: [3, 6], ciri: ['Rubah Tidur', 'Wajah Kedua', 'Gagak Tua', 'Kabut', 'Tanpa Mulut'] },
  kalung:  { nama: 'Kalung', bonus: { jenis: 'atr', a: 'karisma' }, n: [3, 6], ciri: ['Giok Hujan', 'Janji Lama', 'Sembilan Manik', 'Laut Tenang', 'Ibu Suri'] },
  kompas:  { nama: 'Kompas', bonus: { jenis: 'atr', a: 'wawasan' }, n: [3, 6], ciri: ['Bintang Selatan', 'Jalan Pulang', 'Kapal Karam', 'Peziarah', 'Jarum Perak'] },
  jimat:   { nama: 'Jimat', bonus: { jenis: 'luka' }, n: [15, 30], ciri: ['Akar Tua', 'Kuil Gunung', 'Benang Merah', 'Seribu Doa', 'Sisik Ikan'] },
  lonceng: { nama: 'Lonceng', bonus: { jenis: 'tenang' }, n: [2, 4], ciri: ['Hujan Pertama', 'Subuh', 'Kucing Hitam', 'Musim Dingin', 'Tidur Nyenyak'] },
  cawan:   { nama: 'Cawan', bonus: { jenis: 'sehat' }, n: [3, 6], ciri: ['Tabib Buta', 'Mata Air', 'Retak Emas', 'Teh Pahit', 'Umur Panjang'] },
};
export const MAKS_PUSAKA = 6, GENERASI_LEGENDA = 3, UMUR_PAKAI = 12, UMUR_TEMPA = 18, BIAYA_TEMPA = 350, BIAYA_LACAK = 40;
