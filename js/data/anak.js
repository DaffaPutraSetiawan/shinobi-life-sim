// Membesarkan anak. Empat cara mendidik, masing-masing menguatkan dua atribut dan mengarah ke dua sifat.
// sifat: [kalau dekat denganmu, kalau tidak]. dekat: perubahan kedekatan tiap kali dilakukan.
// tahap: kegiatan menurut usia: kecil (3-6), sekolah (7-11), remaja (12-17). {anak} diganti nama.
export const GAYA = {
  hangat: { nama: 'Hangat', atribut: ['karisma', 'wawasan'], sifat: ['setia', 'kasih'], dekat: 8, tahap: {
    kecil: { nama: 'Bacakan cerita', teks: ['{anak} hafal ceritanya dan membetulkanmu di halaman kedua. Kamu salah dengan sengaja di halaman ketiga.', 'Naganya diminta punya nama. Lalu punya ibu. Lalu ibunya diminta tidak marah.'] },
    sekolah: { nama: 'Dengarkan cerita sekolahnya', teks: ['Ceritanya panjang, tokohnya dua puluh, dan tidak satu pun dijelaskan. Kamu mengangguk di tempat yang benar.', '{anak} bercerita sambil berjalan mundur supaya bisa melihat wajahmu. Ia menabrak tiang di kalimat terakhir.'] },
    remaja: { nama: 'Memasak berdua', teks: ['Baru saat memotong bawang {anak} mulai bicara, supaya matanya punya alasan.', 'Supnya terlalu asin. Tidak ada yang bilang apa-apa, dan mangkuknya tetap kosong.'] },
  } },
  tegas: { nama: 'Tegas', atribut: ['teknik', 'tempur'], sifat: ['disiplin', 'ambisius'], dekat: -3, tahap: {
    kecil: { nama: 'Ajari merapikan mainan', teks: ['Semua balok kayu kembali ke kotaknya, diurutkan menurut ukuran. {anak} menatapmu, menunggu dinilai.', '"Sekali lagi," katamu. {anak} menghela napas seperti orang dewasa yang sangat kecil.'] },
    sekolah: { nama: 'Latih kuda-kuda tiap pagi', teks: ['Embun belum kering dan {anak} sudah jatuh sembilan kali. Yang kesepuluh, ia berdiri sebelum kamu menyuruh.', 'Lututnya gemetar, tetapi tidak menekuk. Kamu menghitung sampai seratus, pelan-pelan.'] },
    remaja: { nama: 'Latihan sungguhan', teks: ['Kamu tidak menahan pukulan terakhir. {anak} bangun, mengusap mulutnya, dan tersenyum dengan cara yang baru.', '"Kaptenku lebih baik daripada ini," kata {anak} terengah-engah. Setengah jam kemudian ia menarik ucapannya.'] },
  } },
  bebas: { nama: 'Bebas', atribut: ['tempur', 'karisma'], sifat: ['pragmatis', 'nekat'], dekat: 4, tahap: {
    kecil: { nama: 'Biarkan ia memanjat pohon', teks: ['{anak} sampai di dahan yang bahkan kamu tidak berani. Turunnya butuh dua jam dan satu tangga pinjaman.', 'Ia jatuh, bangun, memeriksa lututnya, lalu memanjat lagi. Kamu belajar tidak berteriak.'] },
    sekolah: { nama: 'Bolos sehari bersamanya', teks: ['Kalian memancing sampai sore dan tidak mendapat ikan. {anak} bilang itu hari sekolah terbaiknya.', 'Gurunya mengirim surat. Kamu membalas bahwa {anak} sakit. {anak} yang mendiktekan gejalanya.'] },
    remaja: { nama: 'Biarkan ia memimpin perjalanan', teks: ['Kalian tersesat empat kali. Di kali kelima, {anak} menemukan air terjun yang tidak ada di peta.', '{anak} menawar penginapan sampai setengah harga, lalu memberikan selisihnya kepada pengamen. Kamu hanya menonton.'] },
  } },
  waspada: { nama: 'Waspada', atribut: ['intrik', 'wawasan'], sifat: ['paranoid', 'pendendam'], dekat: 1, tahap: {
    kecil: { nama: 'Main petak umpet', teks: ['Kamu mencari selama satu jam. {anak} ternyata mengikutimu dari belakang sejak awal.', '{anak} bersembunyi di tempat yang sama tiga kali. Kali keempat, tempat itu kosong dan ada panah kecil dari kapur.'] },
    sekolah: { nama: 'Main tebak bohong', teks: ['Dari sepuluh kalimatmu, {anak} menemukan tujuh kebohongan. Kamu hanya berbohong enam kali.', '"Telingamu bergerak," kata {anak}. Kamu tidak pernah tahu itu, dan sekarang tidak bisa berhenti memikirkannya.'] },
    remaja: { nama: 'Ajari membaca jejak', teks: ['{anak} berjongkok lama. "Dua orang," katanya. "Yang satu menggendong sesuatu yang disayang."', 'Kamu menghapus jejakmu dengan rapi. {anak} tetap menemukanmu, lewat burung-burung yang diam.'] },
  } },
};
export const TAHAP_ANAK = [[3, 'kecil'], [7, 'sekolah'], [12, 'remaja']];
export const DEKAT_AWAL = 45, SANGAT_DEKAT = 75, DEKAT = 50, JAUH = 30;
export const UMUR_SIFAT = [10, 16], POIN_DIDIKAN = 8; // didikan terasa di pewaris kalau gaya terkuatnya mencapai poin ini
export const UMUR_KARTU = [5, 7, 9, 12, 14, 16]; // satu kejadian tiap usia ini

// Kejadian masa kecil. umur: usia anak. saudara: true berarti butuh dua anak di rumah.
// asuh: poin cara mendidik. trust: kedekatan. dampak.saudara berlaku untuk anak yang kedua.
export const KARTU_ANAK = [
  { id: 'monster', judul: 'Monster di bawah lantai', umur: [4, 6],
    narasi: '{target} tidak mau tidur. Menurutnya ada monster di bawah lantai, dan monster itu tahu namanya.',
    pilihan: [
      { teks: 'Tidur di lantai bersamanya', dampak: { asuh: { hangat: 2 }, trust: 10, stress: -6 }, hasil: 'Kamu bangun dengan leher kaku. Monsternya, kata {target}, sekarang takut kepadamu.' },
      { teks: 'Suruh ia memeriksanya sendiri', dampak: { asuh: { tegas: 2 }, trust: -3, anakLatih: 'tempur' }, hasil: 'Ia turun membawa sendok kayu. Lama sekali tidak ada suara. "Cuma tikus," katanya, kecewa.' },
      { teks: 'Ajari ia memasang perangkap', dampak: { asuh: { waspada: 2 }, trust: 5, anakLatih: 'intrik' }, hasil: 'Besoknya kamu yang tersandung talinya. {target} mencatat hasilnya dengan serius.' },
    ] },
  { id: 'pasar', judul: 'Hilang di pasar', umur: [4, 7],
    narasi: 'Kamu menoleh sebentar, dan {target} sudah tidak ada. Pasar terasa sepuluh kali lebih besar daripada tadi.',
    pilihan: [
      { teks: 'Panggil namanya sekeras mungkin', dampak: { asuh: { hangat: 2 }, trust: 8, stress: 4 }, hasil: 'Ia muncul dari bawah meja penjual manisan. "Kenapa kamu menangis?" tanyanya.' },
      { teks: 'Diam, dan pikirkan ke mana ia akan pergi', dampak: { asuh: { waspada: 2 }, trust: 3, anakLatih: 'wawasan' }, hasil: 'Penjual kura-kura. Tentu saja. {target} sedang menawar harganya.' },
      { teks: 'Percaya ia bisa pulang sendiri', dampak: { asuh: { bebas: 2 }, trust: 2, anakLatih: 'karisma', stress: 8 }, hasil: 'Ia sudah di rumah waktu kamu sampai, dengan tiga teman baru dan seekor kura-kura.' },
    ] },
  { id: 'tanya', judul: 'Pertanyaan saat makan malam', umur: [5, 8],
    narasi: '"Pekerjaanmu membunuh orang, ya?" tanya {target} sambil mengunyah. Semua sumpit di meja berhenti.',
    pilihan: [
      { teks: '"Kadang. Dan aku selalu ingat siapa."', dampak: { asuh: { hangat: 1, waspada: 1 }, trust: 8, stress: 5, anakLatih: 'wawasan' }, hasil: '{target} mengangguk lama, lalu memindahkan ikannya yang paling besar ke mangkukmu.' },
      { teks: '"Aku menjaga supaya kamu bisa makan dengan tenang."', dampak: { asuh: { tegas: 2 }, trust: 3 }, hasil: 'Ia menatap nasinya dengan rasa hormat yang baru.' },
      { teks: '"Habiskan sayurmu."', dampak: { asuh: { waspada: 1, tegas: 1 }, trust: -6, stress: -2 }, hasil: 'Ia menghabiskannya. Ia juga berhenti bertanya, dan itu baru terasa jauh kemudian.' },
    ] },
  { id: 'berkelahi', judul: 'Pulang dengan bibir berdarah', umur: [7, 11],
    narasi: '{target} pulang dengan bibir pecah dan tidak mau bilang siapa pelakunya. Ia hanya bertanya apakah kamu marah.',
    pilihan: [
      { teks: 'Obati, tanpa bertanya', dampak: { asuh: { hangat: 2 }, trust: 10 }, hasil: 'Baru malam itu, dalam gelap, ceritanya keluar. Ternyata ia membela anak yang lebih kecil.' },
      { teks: 'Ajari ia memukul dengan benar', dampak: { asuh: { tegas: 2 }, trust: 2, anakLatih: 'tempur' }, hasil: 'Seminggu kemudian anak lain yang pulang dengan bibir pecah. Orang tuanya mengetuk pintumu.' },
      { teks: '"Cari tahu dulu kelemahannya."', dampak: { asuh: { waspada: 2 }, trust: 4, anakLatih: 'intrik' }, hasil: '{target} kembali dengan daftar. Anak itu takut angsa. Masalahnya selesai tanpa satu pukulan pun.' },
    ] },
  { id: 'nilai', judul: 'Peringkat paling bawah', umur: [7, 11],
    narasi: 'Guru akademi memanggilmu. {target} ada di peringkat paling bawah untuk pelajaran segel, dan paling atas untuk menggambar wajah gurunya.',
    pilihan: [
      { teks: 'Temani belajar tiap malam', dampak: { asuh: { hangat: 1, tegas: 1 }, trust: 6, stress: 4, anakLatih: 'teknik' }, hasil: 'Di akhir musim ia naik tujuh peringkat. Gambarnya juga makin bagus.' },
      { teks: 'Tidak ada main selama sebulan', dampak: { asuh: { tegas: 2 }, trust: -9, anakLatih: 'teknik' }, hasil: 'Ia naik dua belas peringkat dan berhenti menggambar. Kertas terakhirnya kamu temukan di tempat sampah.' },
      { teks: 'Bingkai gambarnya', dampak: { asuh: { bebas: 2 }, trust: 11, anakLatih: 'karisma' }, hasil: 'Gurunya ternyata minta dibuatkan satu lagi.' },
    ] },
  { id: 'laci', judul: 'Dua puluh Ryo di laci', umur: [7, 12],
    narasi: 'Dua puluh Ryo hilang dari laci. Di bawah bantal {target} ada layang-layang baru yang bagus sekali.',
    pilihan: [
      { teks: 'Tunggu sampai ia mengaku', dampak: { asuh: { hangat: 2 }, trust: 7, stress: 3 }, hasil: 'Butuh empat hari. Ia meletakkan layang-layang itu di mejamu dan berkata, "Ini sebenarnya punyamu."' },
      { teks: 'Suruh ia bekerja untuk menggantinya', dampak: { asuh: { tegas: 2 }, trust: 1, anakLatih: 'tempur' }, hasil: 'Ia menimba air untuk tetangga selama dua minggu, lalu menerbangkan layang-layangnya dengan sangat bangga.' },
      { teks: 'Tanya bagaimana caranya membuka laci', dampak: { asuh: { waspada: 1, bebas: 1 }, trust: 5, anakLatih: 'intrik' }, hasil: 'Dengan jepit rambut, ternyata. Kamu minta diajari.' },
    ] },
  { id: 'pagar', judul: 'Asap di balik pagar', umur: [9, 13],
    narasi: 'Dari balik pagar, kamu melihat {target} meniru gerakanmu. Segelnya salah di tiga tempat, dan ada asap kecil yang seharusnya tidak ada.',
    pilihan: [
      { teks: 'Betulkan satu per satu', dampak: { asuh: { tegas: 1, hangat: 1 }, trust: 7, anakLatih: 'teknik' }, hasil: 'Di percobaan kedua puluh, asapnya berubah jadi cahaya. Kalian berdua pura-pura sudah menduganya.' },
      { teks: 'Larang sampai ia cukup umur', dampak: { asuh: { waspada: 2 }, trust: -7, stress: -3 }, hasil: 'Ia patuh. Atau lebih tepatnya, ia mencari pagar yang lebih jauh.' },
      { teks: 'Pura-pura tidak melihat', dampak: { asuh: { bebas: 2 }, trust: 5, anakLatih: 'tempur' }, hasil: 'Pagar itu terbakar hari Kamis. Hari Jumat sudah ada pagar baru, dipaku sendiri, agak miring.' },
    ] },
  { id: 'cita', judul: 'Bukan ninja', umur: [11, 15],
    narasi: '{target} mengumumkan cita-citanya saat sarapan. Ia mau jadi pembuat kembang api. Bukan ninja.',
    pilihan: [
      { teks: 'Belikan ia buku tentang mesiu', dampak: { asuh: { bebas: 2 }, trust: 13, ryo: -40, anakLatih: 'teknik' }, hasil: 'Gudang sekarang punya jendela di atapnya. Jendelanya bulat, dan tidak direncanakan.' },
      { teks: '"Jadi ninja dulu. Sesudah itu terserah."', dampak: { asuh: { tegas: 2 }, trust: -5, anakLatih: 'tempur' }, hasil: '"Berapa lama dulu itu?" tanyanya. Kamu tidak punya jawaban yang jujur.' },
      { teks: 'Ceritakan cita-citamu waktu seumurnya', dampak: { asuh: { hangat: 2 }, trust: 9, stress: -8 }, hasil: 'Ia tertawa sampai supnya keluar dari hidung. Lalu ia bertanya kenapa kamu berhenti.' },
    ] },
  { id: 'misi', judul: 'Tas yang dikemas lima kali', umur: [12, 15],
    narasi: '{target} berangkat untuk misi pertamanya di luar desa besok pagi. Tasnya sudah dibongkar dan dikemas ulang lima kali.',
    pilihan: [
      { teks: 'Selipkan bekal dan surat pendek', dampak: { asuh: { hangat: 2 }, trust: 10 }, hasil: 'Ia pulang tiga hari kemudian. Bekalnya habis. Suratnya tidak ia sebut, tetapi kamu melihatnya di dalam sepatunya.' },
      { teks: 'Periksa tasnya seperti seorang kapten', dampak: { asuh: { tegas: 2 }, trust: 1, anakLatih: 'wawasan' }, hasil: 'Kamu mengeluarkan sebelas barang. Ia memasukkan kembali satu: boneka lamanya. Kamu pura-pura tidak melihat.' },
      { teks: 'Ikuti diam-diam dari jauh', dampak: { asuh: { waspada: 2 }, trust: -4, vit: -4, anakLatih: 'intrik' }, hasil: 'Di malam kedua ada suara dari semak di belakangmu. "Pulang," kata {target}.' },
    ] },
  { id: 'pintu', judul: 'Pintu yang dibanting', umur: [13, 17],
    narasi: '"Kamu tidak pernah ada di rumah!" Pintu kamar {target} dibanting begitu keras sampai satu gambar jatuh dari dinding. Gambar kalian berdua.',
    pilihan: [
      { teks: 'Duduk di depan pintunya sampai dibuka', dampak: { asuh: { hangat: 2 }, trust: 14, stress: 4 }, hasil: 'Pintunya terbuka menjelang pagi. "Kamu masih di situ," katanya. Itu bukan pertanyaan.' },
      { teks: '"Suatu hari kamu akan mengerti."', dampak: { asuh: { tegas: 2 }, trust: -11 }, hasil: 'Ia sudah mengerti hari itu juga. Itu masalahnya.' },
      { teks: 'Perbaiki gambarnya, beri ia waktu', dampak: { asuh: { bebas: 2 }, trust: 5, ryo: -10 }, hasil: 'Kamu menggantungnya sedikit miring. Besoknya sudah lurus, dan kalian berdua tidak membahasnya.' },
    ] },
  { id: 'surat', judul: 'Dua belas lembar', umur: [14, 17],
    narasi: '{target} menulis surat untuk anak tukang roti, dua belas lembar. Kamu menemukannya saat mengganti seprai. Di halaman sembilan ada namamu.',
    pilihan: [
      { teks: 'Kembalikan tanpa membaca', dampak: { asuh: { bebas: 1, hangat: 1 }, trust: 6, stress: 4 }, hasil: 'Kamu melipatnya sedikit salah. "Kamu baca, ya?" "Tidak." Itu benar, dan ia baru percaya seminggu kemudian.' },
      { teks: 'Baca halaman sembilan', dampak: { asuh: { waspada: 2 }, trust: -8, stress: -12 }, hasil: 'Isinya hal-hal baik tentangmu yang tidak pernah ia ucapkan. Ia tahu kamu membacanya, karena seminggu itu kamu tersenyum terus.' },
      { teks: 'Ajari ia menulis lebih singkat', dampak: { asuh: { tegas: 1, hangat: 1 }, trust: 3, anakLatih: 'karisma' }, hasil: 'Versi barunya hanya satu kalimat. Berhasil.' },
    ] },
  { id: 'perintah', judul: 'Perintah yang salah', umur: [14, 17], desa: true,
    narasi: '{target} menolak perintah kaptennya karena menurutnya perintah itu salah. Dewan memanggilmu dan bertanya apa pendapatmu sebagai orang tua.',
    pilihan: [
      { teks: 'Bela ia', dampak: { asuh: { hangat: 1, bebas: 1 }, trust: 14, jasa: -2, rep: -2 }, hasil: 'Kaptennya dipindah sebulan kemudian. Tidak ada yang bilang {target} benar, dan begitulah cara dewan meminta maaf.' },
      { teks: 'Suruh ia minta maaf', dampak: { asuh: { tegas: 2 }, trust: -10, jasa: 2, rep: 2 }, hasil: 'Ia minta maaf dengan kalimat yang sempurna dan mata yang tidak ikut.' },
      { teks: 'Ajari ia menolak tanpa kelihatan menolak', dampak: { asuh: { waspada: 2 }, trust: 6, anakLatih: 'intrik' }, hasil: '"Jadi aku cukup salah dengar?" tanyanya. Kamu bangga sekali dan tidak bilang apa-apa.' },
    ] },
  { id: 'kue', judul: 'Satu kue, dua anak', umur: [4, 12], saudara: true,
    narasi: 'Tinggal satu kue, dan {target} serta {saudara} menatapnya dari dua sisi meja. Tidak ada yang berkedip.',
    pilihan: [
      { teks: 'Satu memotong, yang lain memilih', dampak: { asuh: { tegas: 1, waspada: 1 }, trust: 4, saudara: { asuh: { tegas: 1, waspada: 1 }, trust: 4 } }, hasil: 'Potongannya rata sampai ke butir wijen terakhir. Mereka memeriksanya dengan penggaris.' },
      { teks: 'Makan kuenya sendiri', dampak: { asuh: { bebas: 1 }, trust: -3, stress: -7, saudara: { asuh: { bebas: 1 }, trust: -3 } }, hasil: 'Untuk pertama kalinya hari itu, mereka sepakat tentang sesuatu.' },
      { teks: 'Buat kue lagi bertiga', dampak: { asuh: { hangat: 2 }, trust: 8, stress: 3, saudara: { asuh: { hangat: 2 }, trust: 8 } }, hasil: 'Dapurnya butuh dua hari untuk dibersihkan. Kuenya gosong, dan habis.' },
    ] },
  { id: 'juri', judul: 'Lingkaran di halaman', umur: [8, 17], saudara: true,
    narasi: '{target} dan {saudara} ingin tahu siapa yang lebih kuat. Mereka sudah menggambar lingkaran di halaman dan menunjukmu sebagai juri.',
    pilihan: [
      { teks: 'Jadi juri yang adil', dampak: { asuh: { tegas: 2 }, trust: -2, anakLatih: 'tempur', saudara: { asuh: { tegas: 2 }, trust: 3, anakLatih: 'tempur' } }, hasil: '{saudara} menang tipis. {target} menuntut tanding ulang tiap hari selama sebulan.' },
      { teks: 'Tantang mereka berdua sekaligus', dampak: { asuh: { bebas: 2 }, trust: 8, vit: -4, stress: -8, saudara: { asuh: { bebas: 2 }, trust: 8 } }, hasil: 'Mereka belum pernah sekompak itu. Punggungmu masih mengingatnya.' },
      { teks: 'Tanya kenapa mereka ingin tahu', dampak: { asuh: { hangat: 1, waspada: 1 }, trust: 3, anakLatih: 'wawasan', saudara: { asuh: { hangat: 1, waspada: 1 }, trust: 3 } }, hasil: 'Mereka berpikir lama, lalu sepakat bahwa kamu paling pandai merusak suasana.' },
    ] },
];
