// Duel: Serang mengalahkan Tipu, Tipu mengalahkan Bertahan, Bertahan mengalahkan Serang.
export const GERAK = {
  serang:   { nama: 'Serang', atribut: 'tempur', kalahkan: 'tipu', kalahDari: 'bertahan' },
  bertahan: { nama: 'Bertahan', atribut: 'teknik', kalahkan: 'serang', kalahDari: 'tipu' },
  tipu:     { nama: 'Tipu', atribut: 'intrik', kalahkan: 'bertahan', kalahDari: 'serang' },
};

// mati: kalah bisa berujung maut. luka: vitalitas yang hilang saat kalah di duel mematikan diatur di data event.
export const JENIS = {
  latih:     { ket: 'Duel persahabatan. Kalah hanya berarti memar.', mati: false },
  turnamen:  { ket: 'Ada wasit dan penonton. Kalah berarti cedera ringan.', mati: false },
  sindikat:  { ket: 'Duel ini bisa mematikan.', mati: true },
  murid:     { ket: 'Duel guru dan murid. Kalah berarti cedera, bukan maut.', mati: false },
  pusaka:    { ket: 'Yang kalah pergi dengan memar dan tangan kosong.', mati: false },
  kudeta:    { ket: 'Duel ini bisa mematikan.', mati: true },
  tahta:     { ket: 'Duel kehormatan di depan klan. Kalah berarti cedera dan kehilangan dukungan.', mati: false },
  dendam:    { ket: 'Duel ini bisa mematikan.', mati: true },
  pemburu:   { ket: 'Duel ini bisa mematikan.', mati: true },
  jenderal:  { ket: 'Duel ini bisa mematikan.', mati: true },
};

export const KEBIASAAN = {
  garang:   { ket: 'Dikenal garang dan tidak sabar.', serang: 5, bertahan: 2, tipu: 3 },
  sabar:    { ket: 'Dikenal sabar, menunggu lawan salah langkah.', serang: 2, bertahan: 5, tipu: 3 },
  licik:    { ket: 'Dikenal licik. Jangan percaya gerakan pertamanya.', serang: 3, bertahan: 2, tipu: 5 },
  tenang:   { ket: 'Sulit ditebak.', serang: 3, bertahan: 3, tipu: 3 },
};

// Tanda yang terlihat sebelum lawan bergerak.
export const TANDA = {
  serang:   ['Bahunya menegang dan berat badannya pindah ke depan.', 'Napasnya dihela pendek, jarinya mencengkeram lebih erat.', 'Matanya berhenti berkedip dan menatap dadamu.'],
  bertahan: ['Kakinya melebar, kedua tangannya turun ke depan perut.', 'Ia mundur setengah langkah dan menunggu.', 'Napasnya panjang dan teratur. Ia tidak terburu-buru.'],
  tipu:     ['Ia tersenyum sedikit terlalu cepat.', 'Tangan kirinya menghilang di balik lengan baju.', 'Matanya melirik ke kanan, lalu cepat kembali.'],
};

// RONDE[gerakmu][gerak lawan]
export const RONDE = {
  serang: {
    tipu: ['Tipuannya bagus. Kamu tidak memberinya waktu untuk menyelesaikannya.', 'Seranganmu menembus gerakan palsunya.'],
    bertahan: ['Seranganmu ditangkis, dan balasannya datang dari sudut yang tidak kamu jaga.', 'Seperti memukul dinding. Dinding itu memukul balik.'],
    serang: ['Dua serangan bertemu di tengah dengan suara yang membuat burung-burung terbang.', 'Kalian bergerak bersamaan. Yang lebih kuat yang menentukan.'],
  },
  bertahan: {
    serang: ['Kamu menunggu sampai detik terakhir, lalu memakai tenaganya sendiri untuk menjatuhkannya.', 'Serangannya habis di pertahananmu. Giliranmu.'],
    tipu: ['Kamu menjaga sisi yang salah. Ia sudah di belakangmu.', 'Pertahananmu kokoh, dan menghadap ke arah yang keliru.'],
    bertahan: ['Kalian saling menunggu. Sehelai daun jatuh di antara kalian.', 'Tidak ada yang bergerak. Hanya napas yang terdengar.'],
  },
  tipu: {
    bertahan: ['Ia menjaga bayanganmu. Kamu yang asli datang dari samping.', 'Satu gerakan palsu, dua gerakan palsu, lalu yang sungguhan.'],
    serang: ['Tipuanmu belum selesai ketika serangannya sudah sampai.', 'Ia tidak tertipu, karena ia memang tidak memperhatikan.'],
    tipu: ['Kalian sama-sama menipu bayangan. Yang lebih cepat sadar yang menang.', 'Dua gerakan palsu bertabrakan. Canggung, lalu berbahaya.'],
  },
};
