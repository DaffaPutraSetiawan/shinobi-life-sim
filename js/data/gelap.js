// Kontrak gelap di Gang Belakang. Dikerjakan sendirian, tanpa regu dan tanpa potongan desa.
// curiga: kenaikan dasar meter kecurigaan. akibat: dampak ke dunia, lihat mesin/gelap.js
export const GELAP = [
  { id: 'selundup', nama: 'Selundupkan barang', utama: 'intrik', kedua: 'wawasan', sulit: 22, bayar: 70, curiga: 8, pangkat: 1,
    teks: ['Tiga peti teh. Yang paling bawah terlalu berat untuk berisi teh.', 'Gerobak jerami harus lewat gerbang timur sebelum penjaga berganti.', 'Seseorang menunggu di dermaga dengan lampion yang sengaja dipadamkan.'] },
  { id: 'intel', nama: 'Jual intel desa', utama: 'intrik', kedua: 'karisma', sulit: 32, bayar: 120, curiga: 14, pangkat: 1, akibat: 'intel',
    teks: ['{klien} membayar mahal untuk jadwal patroli perbatasan.', 'Utusan {klien} ingin tahu berapa orang yang menjaga gudang senjata.', '{klien} mencari salinan peta terowongan. Kamu tahu di mana aslinya disimpan.'] },
  { id: 'sabotase', nama: 'Sabotase gudang', utama: 'teknik', kedua: 'intrik', sulit: 44, bayar: 160, curiga: 18, pangkat: 1, akibat: 'sabotase',
    teks: ['{klien} ingin lumbung desamu terbakar. Kosong, katanya. Semoga benar.', 'Satu baut di bengkel senjata, dan musim ini tidak ada pedang baru. {klien} yang membayar.'] },
  { id: 'singkir', nama: 'Singkirkan target', utama: 'tempur', kedua: 'intrik', sulit: 54, bayar: 250, curiga: 25, pangkat: 2, akibat: 'singkir',
    teks: ['Gulungan kecil tanpa segel. Isinya hanya satu nama: {target}.', 'Uangnya sudah dihitung. Yang tersisa hanya {target}, dan jalan pulang yang ia lewati tiap malam.'] },
];
export const UMUR_GELAP = 14;
