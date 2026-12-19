// Misi bertahap (Rank B ke atas dan ujian): mendekat, halangan, puncak.
export const BABAK = ['Mendekat', 'Halangan', 'Puncak'];

// Sifat tiap cara. gagal: perubahan Situasi saat gagal. mudah: geseran tingkat kesulitan.
export const GAYA = {
  tempur: { ket: 'Gagal berarti luka', gagal: -1, luka: [5, 10] },
  teknik: { ket: 'Berhasil besar atau gagal besar', berhasil: 2, gagal: -2, mudah: -4 },
  intrik: { ket: 'Tenang, tanpa efek samping', gagal: -1 },
  karisma: { ket: 'Trust regu naik kalau berhasil', gagal: -1, trust: 3 },
  wawasan: { ket: 'Lebih sulit, tetapi gagal tidak memperburuk keadaan', gagal: 0, mudah: -5 },
};

// CARA[babak][atribut] = [[pilihan, kalau berhasil, kalau gagal], ...]
export const CARA = [
  {
    tempur: [['Ambil jalan terpendek, lawan apa pun yang menghalangi', 'Dua orang mencoba menghentikanmu. Keduanya berubah pikiran.', 'Jalan terpendek ternyata yang paling dijaga.'], ['Bergerak cepat sebelum ada yang bersiap', 'Kalian tiba sebelum kabarnya.', 'Kalian tiba bersama kabarnya.']],
    teknik: [['Buka jalan dengan chakra', 'Tebing itu sekarang punya tangga.', 'Suaranya terdengar sampai ke lembah sebelah.'], ['Seberangi bagian tersulit dengan jurus', 'Tidak ada yang menjaga tempat yang dianggap mustahil.', 'Chakramu goyah di tengah jalan, di tempat terburuk.']],
    intrik: [['Bergerak malam hari tanpa terlihat', 'Seekor burung hantu melihatmu. Tidak ada yang lain.', 'Satu ranting patah, dan malam jadi sangat sunyi.'], ['Menyamar dan berjalan lewat pintu depan', 'Penjaga bahkan menawarimu air.', 'Penyamaranmu sempurna, kecuali sepatunya.']],
    karisma: [['Cari orang lokal yang mau membantu', 'Seorang nenek menunjukkan jalan yang tidak ada di peta.', 'Orang yang kamu percaya ternyata juga dipercaya pihak lain.'], ['Samakan langkah dengan seluruh regu', 'Tiga orang bergerak seperti satu.', 'Semua setuju, tetapi pada rencana yang berbeda-beda.']],
    wawasan: [['Pelajari medannya dulu', 'Setelah satu hari mengamati, kamu tahu di mana mereka tidak melihat.', 'Catatanmu lengkap, tetapi tidak ada yang berguna.'], ['Tunggu cuaca yang tepat', 'Kabut turun persis saat kamu menduganya.', 'Cuaca tidak pernah berubah. Waktu terbuang.']],
  },
  {
    tempur: [['Hadapi langsung', 'Selesai dalam tujuh gerakan. Kamu menghitungnya.', 'Lawanmu lebih banyak dari yang terlihat.'], ['Terobos sambil melindungi regu', 'Tidak ada yang menyentuh rekanmu.', 'Kamu menahan semuanya, termasuk yang seharusnya kamu hindari.']],
    teknik: [['Patahkan dengan ledakan chakra', 'Yang tersisa hanya debu dan jalan yang terbuka.', 'Ledakannya terlalu besar, dan arahnya salah.'], ['Ubah medannya dengan jurus', 'Tanah yang tadi milik mereka sekarang milikmu.', 'Medannya berubah. Sayangnya tidak sesuai rencana.']],
    intrik: [['Alihkan perhatian dan menyelinap', 'Semua mata menatap api kecil di ujung yang salah.', 'Umpannya bagus. Ada satu orang yang tidak tertarik.'], ['Pasang jebakan dan tunggu', 'Mereka masuk satu per satu, dengan sangat sopan.', 'Jebakanmu menangkap seekor babi hutan yang marah.']],
    karisma: [['Bicara dan beli waktu', 'Saat mereka sadar sedang diulur, semuanya sudah terlambat.', 'Mereka mendengarkan dengan sabar, sambil mengepung.'], ['Kobarkan semangat regu', 'Rekanmu berdiri lagi sebelum kamu selesai bicara.', 'Kata-katamu bagus. Keadaannya tidak.']],
    wawasan: [['Cari celah yang terlewat', 'Ada satu hal yang tidak masuk akal, dan di situlah jawabannya.', 'Celahnya ada, dan sudah ditambal minggu lalu.'], ['Tahan diri dan hitung polanya', 'Setiap dua belas napas, ada jeda. Kamu memakai jeda itu.', 'Polanya berubah tepat setelah kamu memahaminya.']],
  },
  {
    tempur: [['Selesaikan dengan tanganmu sendiri', 'Satu tarikan napas, satu gerakan, lalu hening.', 'Gerakan yang sama, setengah napas terlambat.'], ['Habiskan semua tenaga yang tersisa', 'Kakimu menyerah tepat setelah semuanya selesai.', 'Tenagamu habis lebih dulu.']],
    teknik: [['Kerahkan seluruh chakramu', 'Untuk sesaat, malam jadi seterang siang.', 'Cahayanya padam sebelum sampai.'], ['Pakai segel yang belum pernah kamu coba', 'Ternyata memang begini cara kerjanya.', 'Ternyata bukan begini cara kerjanya.']],
    intrik: [['Selesaikan sebelum ada yang sadar', 'Mereka baru akan menyadarinya besok pagi.', 'Seseorang sadar.'], ['Biarkan mereka mengira sudah menang', 'Senyum di wajah mereka bertahan tiga detik.', 'Mereka memang sudah menang.']],
    karisma: [['Satukan semua orang untuk satu dorongan terakhir', 'Tidak ada yang bertanya apakah ini mungkin.', 'Dorongannya kuat, tetapi tidak bersamaan.'], ['Pertaruhkan semuanya pada kata-kata', 'Hening lama, lalu senjata diturunkan.', 'Hening lama, lalu senjata diangkat.']],
    wawasan: [['Jalankan rencana langkah demi langkah', 'Langkah ketujuh, kedelapan, selesai.', 'Langkah keenam tidak pernah ada dalam rencana mereka.'], ['Serang titik lemah yang kamu temukan', 'Satu ketukan di tempat yang tepat.', 'Titik itu bukan titik lemah. Itu umpan.']],
  },
];

// Cerita per misi: tiga narasi, lalu tujuan tambahan yang lebih berisiko di babak puncak.
export const CERITA = {
  batas: { n: ['Garis batas hanya deretan tiang kayu di atas salju. Jejak sepatu {musuh} memotongnya di dua tempat.', 'Asap tipis naik dari balik bukit. Satu regu {musuh}, dan mereka belum tahu kalian ada di sini.', 'Pemimpin mereka berdiri. Ia melihat bekas tapakmu, lalu melihat ke arahmu.'], lebih: 'Tangkap pemimpinnya hidup-hidup' },
  benteng: { n: ['Pos {musuh} berdiri di tikungan sungai. Dua menara, satu gerbang, dan anjing yang tidak pernah tidur.', 'Ruang peta ada di lantai dua. Di tangga, dua penjaga bermain dadu dan salah satunya sedang kalah.', 'Peta itu terbentang di meja. Di sebelahnya ada daftar nama, dan kamu mengenali salah satunya.'], lebih: 'Ambil peta dan daftar agennya' },
  segel: { n: ['Desa di sekitar sumur sudah kosong. Pintu-pintu dibiarkan terbuka, seolah semua orang pergi di tengah makan.', 'Air sumur naik tanpa hujan. Suara di dalamnya mulai mengulang kata-katamu dengan jeda yang salah.', 'Segel lama terlihat di dasar: retak, dan sedang didorong dari bawah.'], lebih: 'Segel dan pelajari apa yang ada di bawahnya' },
  sandera: { n: ['Tabib itu ditahan di kuil tua di wilayah {musuh}. Penculiknya menyalakan lampu di semua jendela supaya terlihat.', 'Pemimpin mereka mau bicara. Pisaunya tidak turun selama ia bicara.', 'Tabib itu menatapmu dan menggeleng pelan. Ada orang lain di balik tirai.'], lebih: 'Bebaskan tabib dan semua tawanan lain' },
  runding: { n: ['Meja rundingnya ada di tengah jembatan, supaya kedua pihak sama-sama tidak nyaman.', 'Utusan {musuh} tersenyum pada kalimat yang seharusnya membuatnya marah. Tehnya belum disentuh.', 'Gulungan perjanjian dibuka. Satu kalimat di bagian bawah tidak ada di naskah kemarin.'], lebih: 'Bongkar pengkhianatnya di depan semua orang' },
  kurir: { n: ['Kurir {musuh} berkuda tanpa berhenti. Ia akan melewati celah ini saat bulan di atas kepala.', 'Ternyata ada tiga kurir, dengan tiga gulungan yang sama persis.', 'Yang asli melempar gulungannya ke api dan mencabut pedang.'], lebih: 'Selamatkan gulungannya dari api' },
  tambang: { n: ['Tambang {musuh} bernapas seperti makhluk hidup. Uap keluar dari mulutnya setiap beberapa menit.', 'Penyangga utama ada di lorong keempat, dan para penambang masih bekerja di sana.', 'Sumbu sudah terpasang. Di ujung lorong, ada yang membunyikan lonceng.'], lebih: 'Bawa pulang batang besi chakranya' },
  wabah: { n: ['Dua desa pertama sudah sunyi. Di desa ketiga, seseorang masih menyalakan api di atas bukit.', 'Yang sakit terlalu banyak, obatnya terlalu sedikit, dan kepala desa menolak menutup pasar.', 'Sumbernya ternyata satu sumur. Menutupnya berarti desa ini kehabisan air dalam tiga hari.'], lebih: 'Murnikan sumurnya, jangan ditutup' },
  jenderal: { n: ['Tempat yang ia pilih adalah padang terbuka. Tidak ada tempat sembunyi untuk siapa pun, termasuk dirinya.', 'Jenderal {musuh} itu melepas jubahnya perlahan. Di bawahnya ada lebih banyak bekas luka dari yang bisa kamu hitung.', 'Kalian berdua tahu pertukaran berikutnya adalah yang terakhir.'], lebih: 'Kalahkan tanpa membunuhnya', duel: 'jenderal' },
  arsip: { n: ['Arsip {musuh} tersembunyi di bawah pemandian umum. Uapnya menutupi segalanya, termasuk penjaganya.', 'Rak-raknya bergerak setiap jam. Pintu masukmu tadi sekarang adalah dinding.', 'Gulungan yang kamu cari ada di depan mata, di ruangan yang lantainya sedikit terlalu bersih.'], lebih: 'Ambil juga gulungan yang disegel merah' },
  gerbang: { n: ['Tengah malam. Di balik gerbang ada desa yang tertidur. Di depannya, obor {musuh} sejauh mata memandang.', 'Gelombang kedua datang tanpa berteriak. Itu lebih buruk.', 'Langit mulai kelabu. Tanganmu gemetar, dan gerbang masih berdiri.'], lebih: 'Dorong mereka mundur sampai ke sungai' },
  ujian2: { n: ['Pintu hutan ditutup di belakang kalian. Ada dua belas regu, dan hanya enam pasang gulungan.', 'Regu lain berkemah di satu-satunya sumber air. Mereka tertawa terlalu keras untuk orang yang waspada.', 'Gerbang akhir sudah terlihat. Di depannya berdiri regu yang kehilangan semua gulungannya.'], lebih: 'Bawa regu lain yang terluka ikut keluar' },
  ujian3: { n: ['Dewan memberimu peta yang salah. Mereka ingin tahu kapan kamu menyadarinya.', 'Salah satu rekanmu disuruh membangkang di tengah tugas. Kamu tidak tahu yang mana.', 'Semuanya berjalan salah, sesuai rencana mereka. Lima tetua menunggu perintahmu berikutnya.'], lebih: 'Balikkan ujiannya pada para penguji' },
  b_rampok: { n: ['Karavan pajak {musuh} bergerak lambat karena berat. Pengawalnya tidak.', 'Jembatannya sempit. Gerobak pertama sudah di tengah ketika pengawal paling belakang menoleh.', 'Peti-petinya terbuka. Di peti keempat ada seorang anak yang bersembunyi.'], lebih: 'Bawa semua petinya' },
  b_gulungan: { n: ['Perpustakaan {musuh} tutup saat matahari terbenam. Penjaganya baru mulai bekerja setelah itu.', 'Rak terlarang dikunci dengan teka-teki, dan jawabannya sudah diganti sejak informasi terakhirmu.', 'Gulungan itu hangat saat disentuh, seolah baru saja dibaca orang.'], lebih: 'Salin tiga gulungan sekaligus' },
  b_bengkel: { n: ['Gudang senjata {musuh} menempel pada tebing. Satu sisinya batu, tiga sisinya orang.', 'Pintu besinya setebal lengan. Di baliknya terdengar dua orang bertengkar soal jadwal jaga.', 'Senjatanya cukup untuk satu batalion. Gerobakmu cukup untuk sepuluh.'], lebih: 'Ledakkan sisanya' },
  b_bayaran: { n: ['Musuh {musuh} membayarmu separuh di muka. Mereka juga menempatkanmu di barisan paling depan.', 'Garis di sebelah kirimu runtuh. Komandan yang menyewamu sudah tidak terlihat.', 'Panji lawan hanya dua puluh langkah lagi. Tidak ada yang menyuruhmu mengambilnya.'], lebih: 'Rebut panji lawan' },
  b_segel: { n: ['Pemimpin {musuh} tidur dengan empat pengawal dan satu kebiasaan buruk: jendelanya selalu terbuka.', 'Pengawal ketiga tidak ada di tempatnya. Itu bukan keberuntungan.', 'Segel itu tergantung di lehernya, naik turun mengikuti napas.'], lebih: 'Tinggalkan pesan di bantalnya' },
};

export const PERAN = {
  tempur: 'Penyerang', teknik: 'Penyerang', intrik: 'Pengintai', wawasan: 'Pengintai', karisma: 'Penyokong',
};
export const SITUASI = ['Terdesak', 'Terdesak', 'Goyah', 'Seimbang', 'Unggul', 'Menguasai', 'Menguasai'];
