// Murid. Tiga cara mendidik: hasil latihan dan kesetiaan saling tarik-menarik.
export const DIDIK = {
  sabar:    { nama: 'Dampingi dengan sabar', ket: 'Hasil sedang, kesetiaan naik', kali: 0.9, setia: 6,
    teks: ['{murid} salah sebelas kali. Kamu membetulkan sebelas kali, dengan nada yang sama.', 'Kalian berhenti saat {murid} sudah bisa, bukan saat matahari terbenam. Hari ini keduanya bersamaan.', '{murid} bertanya apakah kamu dulu juga payah. Kamu menjawab jujur, dan ia tertawa lama sekali.'] },
  keras:    { nama: 'Latih dengan keras', ket: 'Hasil terbesar, kesetiaan turun', kali: 1.5, setia: -5,
    teks: ['{murid} tidak menangis. Ia menunggu sampai kamu berbalik dulu.', '"Sekali lagi," katamu untuk kelima puluh kalinya. {murid} mengulanginya untuk kelima puluh kalinya.', 'Tangannya lecet dan gerakannya sempurna. Kamu memuji salah satunya.'] },
  lapangan: { nama: 'Ajak melihat dunia', ket: 'Hasil baik di dua atribut, tetapi bisa berbahaya', kali: 1, setia: 3,
    teks: ['Kalian mengawal gerobak labu ke desa sebelah. {murid} menganggapnya misi terpenting abad ini.', '{murid} berbicara dengan penjaga perbatasan dan pulang dengan tiga cerita yang belum pernah kamu dengar.', 'Hujan turun, petanya basah, dan {murid} yang menemukan jalan pulang.'] },
};
// Pengaruh sifat yang diwariskan kepada murid.
export const EFEK_SIFAT = {
  setia: 'Kesetiaan +12 dan sulit berkhianat', kasih: 'Kesetiaan +8', disiplin: 'Hasil latihannya +15%', ambisius: 'Hasil latihannya +20%, tetapi lebih mudah berkhianat',
  nekat: 'Tempur +5', paranoid: 'Intrik +5', pragmatis: 'Wawasan +5', pendendam: 'Teknik +5, kesetiaan -5',
};
export const UMUR_LULUS = 18, SETIA_JURUS = 40, SETIA_SIFAT = 50, SETIA_TEMAN = 60, SETIA_KHIANAT = 30;
