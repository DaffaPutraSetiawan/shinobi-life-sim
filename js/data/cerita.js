// Cerita klan: sepuluh kisah, masing-masing tiga bab. Satu keluarga menjalani satu cerita, dan anak melanjutkan bab yang belum selesai.
//
// Tiap pilihan punya:
//   jejak   nama pendek pilihan ini, dipakai bab berikutnya
//   ingat   frasa kerja tanpa pelaku, supaya bisa dibaca "Ibumu ..." atau "Kamu ..." di ringkasan bab dan di profil
//   jika    jejak yang membuka pilihan ini (salah satu cukup), dan `tolak` sebagai alasannya kalau terkunci
//   warisan hanya di bab 3: bekal yang diterima pemain sekarang dan setiap pewaris sesudahnya
// balas: satu kalimat tambahan di narasi menurut pilihan bab sebelumnya.
// Isian: {desa} {musuh} {nama} {pemimpin} {penerus} {Penerus}
export const CERITA = {
  akar: { judul: 'Nama yang Dicoret', bab: [
    { judul: 'Nama yang dicoret',
      narasi: 'Di batang pohon tertua milik Klan Akar Lama terukir nama semua leluhurmu. Satu nama dicoret dalam-dalam dengan pahat. Getahnya masih keluar, seolah itu terjadi kemarin.',
      pilihan: [
        { teks: 'Tanyakan nama itu kepada tetua', jejak: 'tanya', ingat: 'bertanya kepada tetua soal nama yang dicoret di pohon klan', dampak: { wawasan: 1, stress: 3 }, hasil: 'Tetua diam lama. "Ia menikahi orang luar," katanya. "Lalu ia bahagia, dan itu yang tidak bisa kami maafkan."' },
        { teks: 'Ukir ulang namanya diam-diam', jejak: 'ukir', ingat: 'mengukir ulang nama yang dicoret di pohon klan', dampak: { stress: -5, puas: -4 }, hasil: 'Tanganmu lecet sampai pagi. Semua orang melihat ukiran itu, dan tidak ada yang bertanya siapa pelakunya.' },
        { teks: 'Tutup bekasnya dengan lumut', jejak: 'tutup', ingat: 'menutup nama yang dicoret di pohon klan dengan lumut', dampak: { puas: 6, stress: 4 }, hasil: 'Lumutnya tumbuh subur. Di bawahnya, getah itu tetap keluar.' },
      ] },
    { judul: 'Tamu dari luar hutan',
      narasi: 'Seorang perempuan tua datang dari luar hutan membawa ranting pohon klanmu. Neneknya adalah nama yang dicoret itu, dan ia ingin melihat pohonnya sekali saja. Tetua menyuruhmu menutup gerbang.',
      balas: { tanya: 'Ia menyebut kata bahagia persis seperti tetua dulu, hanya tanpa marah.', ukir: 'Ia sudah mendengar bahwa ada orang yang mengukir ulang nama itu, dan ia ingin berterima kasih.', tutup: 'Katanya ia bermimpi neneknya tertutup sesuatu yang basah dan hijau.' },
      pilihan: [
        { teks: 'Antar ia ke pohon saat malam', jejak: 'antar', ingat: 'mengantar cucu dari nama yang dicoret itu ke pohon klan saat malam', cek: { atribut: 'intrik', sulit: 48 }, sukses: { stress: -6, intrik: 1 }, gagal: { stress: 6, puas: -6 }, hasil: 'Ia menempelkan telapak tangannya di kulit kayu dan tidak berkata apa-apa. Rantingnya ia tanam di antara akar.', hasilGagal: 'Penjaga memergoki kalian di tengah jalan. Ia sempat menyentuh pohonnya sekali sebelum diantar keluar.' },
        { teks: 'Bela ia di rapat klan', jejak: 'bela', ingat: 'membela cucu dari nama yang dicoret itu di rapat klan', cek: { atribut: 'karisma', sulit: 50 }, sukses: { rep: 7, dukungan: 4 }, gagal: { stress: 7, puas: -5 }, hasil: 'Suaramu pecah di kalimat ketiga. Justru itu yang membuat separuh ruangan mengangkat tangan.', hasilGagal: 'Rapatnya selesai dalam sepuluh menit. Kursimu dipindah ke baris belakang.' },
        { teks: 'Turuti tetua dan tutup gerbang', jejak: 'gerbang', ingat: 'menutup gerbang untuk cucu dari nama yang dicoret itu', dampak: { puas: 8, stress: 6 }, hasil: 'Ia menunggu sampai sore, lalu meletakkan rantingnya di tanah dan pulang. Besoknya ranting itu sudah disapu.' },
      ] },
    { judul: 'Gugur di musim semi',
      narasi: 'Pohon tertua klan menggugurkan daunnya di musim semi. Akarnya terlalu rapat, kata tabib pohon, dan hanya makan dari tanahnya sendiri. {Penerus} bertanya kepadamu apa yang harus dilakukan, dan seluruh klan ikut mendengarkan.',
      balas: { antar: 'Hanya ranting kecil yang dulu ditanam di antara akar itu yang masih hijau.', bela: 'Ranting dari luar itu masih disimpan di dalam air oleh orang-orang yang dulu mengangkat tangan.', gerbang: 'Di halaman, sapu yang dulu menyingkirkan ranting itu masih bersandar di tempat yang sama.' },
      pilihan: [
        { teks: 'Cangkokkan ranting dari luar', jika: ['antar', 'bela'], tolak: 'Rantingnya sudah disapu sejak gerbang ditutup', jejak: 'cangkok', ingat: 'mencangkokkan ranting dari luar ke pohon klan dan menghapus larangan menikahi orang luar', dampak: { puas: 6, stress: -8 }, hasil: 'Musim berikutnya pohon itu berbunga dengan dua warna. Tetua yang paling keras menentang kini yang paling sering duduk di bawahnya.', warisan: { nama: 'Akar yang Terbuka', bonus: { karisma: 3, wawasan: 3 }, khusus: 'Klan tidak lagi menolak pernikahan dengan orang luar' } },
        { teks: 'Potong cabang yang sakit dan jaga kemurniannya', jejak: 'potong', ingat: 'memotong cabang yang sakit dan menjaga kemurnian pohon klan', dampak: { puas: 10 }, hasil: 'Pohon itu bertahan, lebih kecil dan lebih keras. Pahat yang dulu dipakai mencoret kini tergantung di rumahmu.', warisan: { nama: 'Kayu Tua', bonus: { teknik: 6, karisma: -2 } } },
        { teks: 'Biarkan ia mati dan tanam yang baru', jejak: 'tanam', ingat: 'membiarkan pohon klan mati dan menanam yang baru', dampak: { puas: -6, rep: 4 }, hasil: 'Seluruh klan berdiri melingkari sebatang tunas setinggi lutut. Belum ada nama di sana, dan tidak ada yang buru-buru.', warisan: { nama: 'Tunas Baru', bonus: { vitMax: 6 } } },
      ] },
  ] },

  bayang: { judul: 'Buku Utang', bab: [
    { judul: 'Buku tanpa judul',
      narasi: 'Di bawah lantai rumah klan ada buku tanpa judul. Isinya semua tugas kotor yang pernah dititipkan desa kepada Bayang Sunyi: tanggal, nama, harga. Beberapa halaman ditulis dengan tulisan tangan yang kamu kenal.',
      pilihan: [
        { teks: 'Baca sampai halaman terakhir', jejak: 'baca', ingat: 'membaca buku utang klan sampai halaman terakhir', dampak: { wawasan: 2, stress: 8 }, hasil: 'Kamu selesai menjelang subuh. Anak dari beberapa nama di dalamnya masih menyapamu tiap pagi di pasar.' },
        { teks: 'Salin, lalu kembalikan', jejak: 'salin', ingat: 'menyalin buku utang klan dan menyembunyikan salinannya', dampak: { intrik: 2, stress: 5 }, hasil: 'Salinannya kamu jahit ke dalam bantal. Sejak itu tidurmu tidak pernah benar-benar nyenyak.' },
        { teks: 'Pasang kembali papan lantainya', jejak: 'pasang', ingat: 'menutup lagi lantai tempat buku utang klan disimpan', dampak: { puas: 5, stress: 2 }, hasil: 'Papan itu berderit setiap kali kamu lewat. Dulu tidak.' },
      ] },
    { judul: 'Penagih yang sopan',
      narasi: 'Hakim muda {desa} mengajakmu minum teh. Ayahnya hilang waktu ia kecil, dan ia bertanya dengan sopan siapa pelakunya. Seluruh klanmu tahu jawabannya: Bayang Sunyi, atas perintah dewan.',
      balas: { baca: 'Nama ayahnya ada di halaman empat puluh dua.', salin: 'Salinan halaman tentang ayahnya ada di rumahmu, di dalam bantal.', pasang: 'Buku yang memuat nama ayahnya masih ada di bawah lantai, dan belum pernah dibaca keluargamu.' },
      pilihan: [
        { teks: 'Katakan yang sebenarnya', jejak: 'jujur', ingat: 'mengaku kepada hakim muda bahwa klan sendiri yang membunuh ayahnya', cek: { atribut: 'karisma', sulit: 50 }, sukses: { rep: 9, stress: -8 }, gagal: { rep: -4, stress: 8, puas: -6 }, hasil: 'Ia menghabiskan tehnya pelan-pelan. "Terima kasih," katanya. "Kamu orang kesembilan yang kutanya, dan yang pertama menjawab."', hasilGagal: 'Ia membalik cangkirnya dan pergi. Besoknya tiga rumah klan digeledah.' },
        { teks: 'Tunjukkan perintah dewan', jika: ['baca', 'salin'], tolak: 'Buku utangnya tidak pernah dibaca', jejak: 'dewan', ingat: 'membuka peran dewan dalam hilangnya ayah hakim muda', dampak: { rep: 6, curiga: 10, stress: 4 }, hasil: 'Ia melipat kertas itu menjadi sangat kecil. Minggu berikutnya dua anggota dewan pensiun karena alasan kesehatan.' },
        { teks: 'Bilang tidak tahu', jejak: 'bohong', ingat: 'berbohong kepada hakim muda soal ayahnya yang hilang', dampak: { intrik: 1, stress: 10 }, hasil: 'Ia mengangguk dan membayar teh kalian berdua. Di pintu ia menoleh sekali, cukup lama.' },
      ] },
    { judul: 'Halaman kosong',
      narasi: 'Dewan meminta satu tugas lagi, persis seperti yang dulu. Di buku utang itu tinggal satu halaman kosong. {Penerus} berdiri di ambang pintu dan sudah mendengar semuanya.',
      balas: { jujur: 'Hakim yang dulu diberi tahu kebenaran kini duduk di kursi tertinggi, dan ia menunggu apa yang akan kalian lakukan.', dewan: 'Surat perintahnya kali ini tanpa cap. Mereka belajar.', bohong: 'Nama di surat tugas itu adalah hakim yang dulu dibohongi.' },
      pilihan: [
        { teks: 'Bacakan seluruh isinya di alun-alun', jika: ['jujur', 'dewan'], tolak: 'Tidak ada yang akan percaya setelah kebohongan yang dulu', jejak: 'bacakan', ingat: 'membacakan seluruh isi buku utang di alun-alun', dampak: { stress: -14, puas: -8 }, hasil: 'Butuh waktu sampai matahari terbenam. Tidak ada yang pulang sebelum selesai, dan setelahnya tidak ada yang tahu harus bertepuk tangan atau tidak.', warisan: { nama: 'Nama yang Terang', bonus: { karisma: 5, rep: 8, intrik: -2 } } },
        { teks: 'Bakar bukunya dan tolak tugasnya', jejak: 'bakar', ingat: 'membakar buku utang dan menolak tugas dewan', dampak: { stress: -6 }, hasil: 'Kertasnya terbakar cepat, sampulnya lama. Dewan tidak pernah meminta lagi, dan tidak pernah lupa.', warisan: { nama: 'Tangan Bersih', bonus: { vitMax: 4, wawasan: 3 } } },
        { teks: 'Isi halaman terakhirnya', jejak: 'isi', ingat: 'mengisi halaman terakhir buku utang', dampak: { stress: 12, jasa: 6 }, hasil: 'Tanggal, nama, harga. Tulisan tanganmu ternyata cocok sekali dengan halaman-halaman sebelumnya.', warisan: { nama: 'Bayangan Bayaran', bonus: { intrik: 6, ryo: 150, rep: -4 } } },
      ] },
  ] },

  daun: { judul: 'Botol Tanpa Asal', bab: [
    { judul: 'Rak paling belakang',
      narasi: 'Klan Daun Putih dihormati karena satu penawar yang menyelamatkan ribuan orang. Saat membersihkan rak paling belakang, kamu menemukan botol racunnya. Capnya cap klanmu sendiri, dan tanggalnya lebih tua dari racun itu pertama kali muncul.',
      pilihan: [
        { teks: 'Uji isinya diam-diam', jejak: 'uji', ingat: 'menguji racun bercap klan yang ditemukan di rak belakang', dampak: { wawasan: 2, vit: -6 }, hasil: 'Racunnya bekerja persis seperti di buku pelajaran, di bab yang menulis bahwa asalnya tidak diketahui.' },
        { teks: 'Tunjukkan kepada kepala tabib', jejak: 'tunjuk', ingat: 'menunjukkan racun bercap klan itu kepada kepala tabib', dampak: { jasa: 2, stress: 5 }, hasil: 'Ia mencuci tangannya lama sekali. "Kami menyembuhkan mereka semua," katanya. "Hampir semua."' },
        { teks: 'Buang ke sungai malam itu juga', jejak: 'buang', ingat: 'membuang racun bercap klan itu ke sungai', dampak: { stress: 9, rep: 3 }, hasil: 'Besoknya ikan mengambang sampai ke jembatan. Klanmu dipanggil untuk menolong, dan semua orang berterima kasih.' },
      ] },
    { judul: 'Pasien yang ingat', musuh: 'tetsugake',
      narasi: 'Seorang pasien tua dari {musuh} menolak disentuh tabib Daun Putih. Ia satu-satunya yang selamat dari dusunnya, dan ia ingat bau racun itu. "Baunya seperti bajumu," katanya.',
      balas: { uji: 'Keluargamu tahu persis gejala yang ia ceritakan.', tunjuk: 'Kepala tabib berdiri di pintu, mencuci tangannya lagi.', buang: 'Ia juga bertanya kenapa ikan di sungai kalian dulu mati.' },
      pilihan: [
        { teks: 'Minta maaf atas nama klan', jejak: 'maaf', ingat: 'meminta maaf kepada satu-satunya orang yang selamat dari racun klan', dampak: { hubMusuh: 6, stress: -8, puas: -4 }, hasil: 'Ia menangis sebentar, lalu mengulurkan lengannya untuk diperiksa. Tangannya ringan sekali.' },
        { teks: 'Rawat sampai sembuh, tanpa penjelasan', jejak: 'rawat', ingat: 'merawat orang yang selamat dari racun klan tanpa menjelaskan apa-apa', cek: { atribut: 'wawasan', sulit: 50 }, sukses: { rep: 7, wawasan: 1 }, gagal: { stress: 9 }, hasil: 'Ia pulang di hari ketiga puluh. Di bantalnya ada secarik kertas: "Aku tahu kamu tahu."', hasilGagal: 'Ia memuntahkan semua obatnya dengan sengaja, lalu pulang sebelum sembuh.' },
        { teks: 'Pindahkan ke tabib lain', jejak: 'pindah', ingat: 'memindahkan orang yang selamat dari racun klan ke tabib lain', dampak: { stress: 5, puas: 3 }, hasil: 'Tabib lain itu juga belajar dari klanmu. Semua tabib di {desa} belajar dari klanmu.' },
      ] },
    { judul: 'Resep kedua',
      narasi: 'Dewan {desa} menemukan catatan lama dan meminta Daun Putih membuat racun itu lagi, kali ini untuk perang. Bayarannya cukup untuk membangun rumah sakit. {Penerus} sudah hafal resep penawarnya. Tentang racunnya, belum ada yang bercerita.',
      balas: { maaf: 'Orang yang dulu menerima permintaan maaf itu mengirim surat. Ia bersedia bersaksi, di pihak kalian.', rawat: 'Secarik kertas dari pasien yang dulu itu masih tersimpan di laci.', pindah: 'Pasien yang dulu dipindahkan sudah lama meninggal, dan bersamanya satu-satunya saksi.' },
      pilihan: [
        { teks: 'Umumkan asal racunnya kepada tiga desa', jika: ['maaf', 'rawat'], tolak: 'Tidak ada lagi saksi yang bisa membenarkannya', jejak: 'umum', ingat: 'mengumumkan kepada tiga desa dari mana racun itu berasal', dampak: { hubSemua: 6, puas: -10, stress: -8 }, hasil: 'Selama setahun tidak ada yang datang berobat. Lalu satu orang datang, lalu antreannya sampai ke jembatan.', warisan: { nama: 'Tabib Tiga Desa', bonus: { wawasan: 5, karisma: 4 } } },
        { teks: 'Buat racunnya, bangun rumah sakitnya', jejak: 'buat', ingat: 'membuat racun itu lagi untuk membiayai rumah sakit', dampak: { stress: 14, jasa: 6 }, hasil: 'Rumah sakitnya indah. Kamarnya empat puluh, dan kamu tahu persis berapa botol yang membayar tiap kamar.', warisan: { nama: 'Dua Botol', bonus: { teknik: 4, intrik: 3, ryo: 150 } } },
        { teks: 'Wariskan penawarnya saja', jejak: 'penawar', ingat: 'mewariskan penawarnya saja dan membiarkan resep racunnya hilang', dampak: { puas: 4 }, hasil: 'Kamu merobek satu halaman dan menelannya. Rasanya pahit, seperti semua obat yang berhasil.', warisan: { nama: 'Tangan Penyembuh', bonus: { vitMax: 7 } } },
      ] },
  ] },

  bara: { judul: 'Tungku Ketujuh', bab: [
    { judul: 'Tungku yang dingin',
      narasi: 'Bengkel Klan Tempa Bara punya tujuh tungku. Enam menyala siang malam. Yang ketujuh sudah dingin sejak kakek semua orang masih muda, dan di dalamnya ada pedang yang belum selesai.',
      pilihan: [
        { teks: 'Nyalakan tungkunya', jejak: 'nyala', ingat: 'menyalakan tungku ketujuh yang sudah puluhan tahun dingin', dampak: { teknik: 2, puas: -4 }, hasil: 'Sepuluh detik pertama apinya biru. Semua palu di bengkel berhenti bersamaan.' },
        { teks: 'Cari tahu siapa pemesannya', jejak: 'cari', ingat: 'mencari tahu siapa yang memesan pedang di tungku ketujuh', dampak: { wawasan: 2, stress: 4 }, hasil: 'Pemesannya {pemimpin} {desa} tiga generasi lalu. Penempa yang menolak menyelesaikannya tidak pernah terlihat lagi.' },
        { teks: 'Jual logamnya', jejak: 'jual', ingat: 'menjual pedang setengah jadi dari tungku ketujuh', dampak: { ryo: 160, stress: 4 }, hasil: 'Pembelinya membungkusnya dengan tiga lapis kain dan tidak mau menyentuhnya langsung.' },
      ] },
    { judul: 'Pesanan lama',
      narasi: 'Utusan dewan datang membawa surat pesanan yang sudah menguning. Pedang dari tungku ketujuh itu sudah dibayar, katanya, dan pajak klan naik dua kali lipat sampai selesai.',
      balas: { nyala: 'Mereka tahu tungkunya pernah menyala lagi. Asapnya terlihat sampai balai.', cari: 'Cap di surat itu cap {pemimpin} yang dulu, yang membuat penempa pertamanya menghilang.', jual: 'Pedang yang dulu dijual itu mereka bawa kembali, masih terbungkus tiga lapis kain.' },
      pilihan: [
        { teks: 'Selesaikan pedangnya', jejak: 'selesai', ingat: 'menyelesaikan pedang pesanan dewan dari tungku ketujuh', cek: { atribut: 'teknik', sulit: 54 }, sukses: { ryo: 220, teknik: 1, jasa: 4 }, gagal: { vit: -12, stress: 6, ryo: 80 }, hasil: 'Pedang itu berdengung pelan saat didinginkan. Utusannya tersenyum. Penempa tertua tidak.', hasilGagal: 'Bilahnya retak dan serpihannya mengenai lenganmu. Dewan tetap menerimanya, dan itu yang paling mengkhawatirkan.' },
        { teks: 'Serahkan pedang tiruan', jejak: 'tiruan', ingat: 'menyerahkan pedang tiruan kepada dewan', cek: { atribut: 'intrik', sulit: 52 }, sukses: { ryo: 120, intrik: 1 }, gagal: { ryo: -120, rep: -5 }, hasil: 'Utusannya memuji keseimbangannya. Itu pedang latihan yang kamu poles semalaman.', hasilGagal: 'Ia menekuk bilahnya dengan satu tangan dan menunggu penjelasanmu. Dendanya kamu bayar, tetapi pedang yang asli tidak kamu serahkan.' },
        { teks: 'Bayar pajaknya, biarkan tungkunya dingin', jejak: 'pajak', ingat: 'membayar pajak ganda supaya pedang itu tidak pernah selesai', dampak: { ryo: -150, rep: 5 }, hasil: 'Klan mengencangkan ikat pinggang selama setahun. Tidak ada yang mengeluh langsung kepadamu.' },
      ] },
    { judul: 'Api terakhir',
      narasi: 'Tungku ketujuh menyala sendiri malam ini. Penempa tertua bilang apinya hanya cukup untuk satu karya, lalu padam selamanya. {Penerus} sudah memegang palunya.',
      balas: { selesai: 'Pedang yang dulu diselesaikan itu tergantung di balai, dan orang yang lewat di bawahnya selalu mempercepat langkah.', tiruan: 'Pedang yang asli masih tersembunyi di bawah landasan.', pajak: 'Pedang itu masih di sana, setengah jadi, dan sudah dibayar berkali-kali lipat dengan pajak.' },
      pilihan: [
        { teks: 'Lebur pedangnya jadi lonceng untuk tiga desa', jika: ['tiruan', 'pajak'], tolak: 'Pedangnya sudah menjadi milik dewan', jejak: 'lonceng', ingat: 'melebur pedang itu menjadi lonceng untuk tiga desa', dampak: { hubSemua: 7, puas: 5 }, hasil: 'Lonceng itu digantung di perbatasan. Bunyinya terdengar di tiga desa, dan tidak ada yang bisa mengaku memilikinya.', warisan: { nama: 'Lonceng Bara', bonus: { karisma: 6, rep: 5 } } },
        { teks: 'Tempa senjata terbaik klan', jejak: 'senjata', ingat: 'menempa senjata terbaik klan dengan api terakhir', dampak: { puas: 8 }, hasil: 'Ia tidak punya nama. Semua yang memegangnya langsung tahu di mana harus berdiri.', warisan: { nama: 'Palu Ketujuh', bonus: { tempur: 4, teknik: 4 } } },
        { teks: 'Tempa seratus cangkul', jejak: 'cangkul', ingat: 'menempa seratus cangkul dengan api terakhir', dampak: { rep: 8, puas: -4 }, hasil: 'Penempa tertua tertawa sampai batuk. Musim panen berikutnya, seratus keluarga menyebut nama kalian sebelum makan.', warisan: { nama: 'Besi untuk Sawah', bonus: { vitMax: 4, ryo: 200 } } },
      ] },
  ] },

  batu: { judul: 'Tubuh Gunung', bab: [
    { judul: 'Tulang yang tepat',
      narasi: 'Ajaran tertinggi Klan Kulit Batu disebut Tubuh Gunung. Pemakainya hampir tidak bisa dilukai, dan tidak ada yang hidup sampai rambutnya putih. Gurunya memandangimu lama, lalu berkata kamu punya tulang yang tepat.',
      pilihan: [
        { teks: 'Pelajari', jejak: 'belajar', ingat: 'mempelajari Tubuh Gunung', dampak: { tempur: 4, vitMax: -6 }, hasil: 'Batunya pecah di pukulan pertama. Malamnya kamu tidak bisa merasakan ujung jarimu.' },
        { teks: 'Minta catatan umur para pemakainya', jejak: 'catat', ingat: 'mengumpulkan catatan umur semua pemakai Tubuh Gunung', dampak: { wawasan: 2, stress: 3 }, hasil: 'Empat puluh satu. Tiga puluh delapan. Empat puluh empat. Gurunya bilang itu kebetulan. Ia sendiri empat puluh tiga.' },
        { teks: 'Tolak dengan hormat', jejak: 'tolak', ingat: 'menolak mempelajari Tubuh Gunung', dampak: { stress: -4, puas: -3 }, hasil: 'Ia mengangguk, lebih lega daripada kecewa, lalu memanggil nama berikutnya.' },
      ] },
    { judul: 'Sendok yang terlalu berat',
      narasi: 'Guru Tubuh Gunung yang baru sudah tidak bisa mengangkat sendok. Klan memintamu menggantikannya mengajar. Di halaman menunggu dua belas anak, dan yang paling kecil belum ganti gigi.',
      balas: { belajar: 'Mereka memilih keluargamu karena batu yang dulu pecah di pukulan pertama itu masih dipajang.', catat: 'Di rumahmu masih ada daftar umur itu. Guru yang baru ini akan jadi angka berikutnya.', tolak: 'Nama yang dulu dipanggil sesudah penolakan itu adalah nama guru yang kini terbaring ini.' },
      pilihan: [
        { teks: 'Ajarkan seperti dulu', jejak: 'ajar', ingat: 'mengajarkan Tubuh Gunung kepada dua belas anak, persis seperti dulu', dampak: { jasa: 5, puas: 8, stress: 9 }, hasil: 'Di akhir musim, sebelas anak bisa memecahkan batu. Yang kedua belas kini merawat gurunya.' },
        { teks: 'Cari cara latihan yang tidak memakan umur', jejak: 'ubah', ingat: 'mencari cara melatih Tubuh Gunung yang tidak memakan umur', cek: { atribut: 'wawasan', sulit: 52 }, sukses: { wawasan: 2, rep: 6 }, gagal: { vit: -12, stress: 6 }, hasil: 'Rahasianya ternyata napas. Selama ratusan tahun semua murid menahannya, hanya karena guru yang pertama sedang pilek.', hasilGagal: 'Hampir semua percobaanmu berakhir di tandu. Tetapi catatannya makin tebal, dan halaman terakhirnya menjanjikan.' },
        { teks: 'Pulangkan anak-anak, rawat gurunya', jejak: 'pulang', ingat: 'memulangkan dua belas calon murid dan merawat guru Tubuh Gunung', dampak: { stress: -7, puas: -6 }, hasil: 'Ia menghabiskan buburnya sambil menatap halaman yang kosong. "Akhirnya sepi," katanya.' },
      ] },
    { judul: 'Giliran berikutnya',
      narasi: 'Tetua klan meletakkan gulungan Tubuh Gunung di depan {penerus}. Semua orang di ruangan itu menatap gulungannya. Hanya kamu yang menatap tangannya.',
      balas: { ajar: 'Dari dua belas anak yang dulu diajar, empat masih hidup. Mereka duduk di baris depan.', ubah: 'Catatan latihan yang baru sudah kamu selipkan di dalam lengan baju.', pulang: 'Dua belas anak yang dulu dipulangkan kini dewasa semua. Dua belas-duanya datang.' },
      pilihan: [
        { teks: 'Ajarkan dengan cara yang baru', jika: ['ubah'], tolak: 'Cara yang aman belum pernah dicari', jejak: 'napas', ingat: 'mewariskan Tubuh Gunung dengan cara yang tidak memakan umur', dampak: { puas: 6, stress: -8 }, hasil: '"Tarik napas," katamu. Batunya pecah. Lalu, untuk pertama kali dalam sejarah klan, muridnya tertawa.', warisan: { nama: 'Gunung yang Bernapas', bonus: { tempur: 5, vitMax: 4 } } },
        { teks: 'Wariskan apa adanya', jejak: 'waris', ingat: 'mewariskan Tubuh Gunung apa adanya', dampak: { puas: 10, stress: 10 }, hasil: 'Kulitnya mengeras seperti kulitmu, seperti kulit orang tuamu. Tidak ada yang menyebut angka malam itu.', warisan: { nama: 'Tubuh Gunung', bonus: { tempur: 9, vitMax: -8 } } },
        { teks: 'Bakar gulungannya', jejak: 'bakar', ingat: 'membakar gulungan Tubuh Gunung', dampak: { puas: -10 }, hasil: 'Tetua tertua, umurnya tiga puluh sembilan, menatap abunya. Lalu ia bertanya, pelan sekali, kira-kira bagaimana rasanya punya rambut putih.', warisan: { nama: 'Rambut Putih', bonus: { vitMax: 7, karisma: 2 } } },
      ] },
  ] },

  bumi: { judul: 'Desa di Bawah Sawah', bab: [
    { judul: 'Cangkul dan atap',
      narasi: 'Seorang petani menggali sawah di perbatasan, dan cangkulnya membentur atap rumah. Di bawah tanah itu ada satu desa utuh. Di peta lama, Klan Patah Bumi menandainya dengan satu kata: selesai.',
      pilihan: [
        { teks: 'Bantu menggali', jejak: 'gali', ingat: 'ikut menggali desa yang dulu dikubur klan', dampak: { rep: 5, stress: 9, vit: -4 }, hasil: 'Mejanya masih tertata. Kamu berhenti menghitung mangkuknya di angka empat puluh.' },
        { teks: 'Cari semua tanda serupa di peta', jejak: 'peta', ingat: 'mencari semua desa yang pernah dikubur klan', dampak: { wawasan: 2, stress: 6 }, hasil: 'Ada tujuh tanda. Yang ketujuh tepat di bawah pasar tempat kamu biasa membeli sayur.' },
        { teks: 'Timbun lagi', jejak: 'timbun', ingat: 'menimbun lagi desa yang dulu dikubur klan', dampak: { puas: 6, stress: 5 }, hasil: 'Padinya tumbuh paling tinggi di sana. Petani itu tidak mau memakannya.' },
      ] },
    { judul: 'Pengukir dari desa yang hilang',
      narasi: 'Seorang pengukir batu mengaku lahir di desa yang terkubur itu. Ia sedang mengambil air di sungai waktu tanahnya turun. Ia minta izin mengukir nama tetangganya di dinding rumah klanmu, satu per satu.',
      balas: { gali: 'Ia membawa satu mangkuk dari penggalian dulu, dan sudah menambalnya.', peta: 'Ia juga membawa peta dengan tujuh tanda, dan bertanya apakah punyamu sama.', timbun: 'Ia bertanya siapa yang menimbun desanya untuk kedua kali.' },
      pilihan: [
        { teks: 'Beri ia seluruh dindingnya', jejak: 'dinding', ingat: 'memberikan dinding rumah klan untuk nama-nama korban', dampak: { rep: 5, stress: -6, puas: -5 }, hasil: 'Butuh dua musim. Anak-anak klan mulai hafal nama-nama itu sebelum hafal nama leluhurnya sendiri.' },
        { teks: 'Bangun desa baru di atas tanah itu', jejak: 'bangun', ingat: 'membangun desa baru di atas desa yang dikubur klan', dampak: { ryo: -140, rep: 10 }, hasil: 'Ia memilih rumah yang paling dekat sungai. Klan yang merobohkan gunung ternyata pandai menggali pondasi.' },
        { teks: 'Suruh ia pergi', jejak: 'usir', ingat: 'mengusir orang terakhir dari desa yang dikubur klan', dampak: { rep: -5, stress: 8, puas: 4 }, hasil: 'Ia pergi tanpa marah. Besoknya satu nama sudah terukir kecil di ambang pintumu, dan tidak ada yang berani menghapusnya.' },
      ] },
    { judul: 'Gunung berikutnya', musuh: 'kirimori',
      narasi: 'Dewan memerintahkan Patah Bumi menurunkan gunung di atas sebuah dusun {musuh}. Penduduknya belum diberi tahu. {Penerus} sudah menghitung titik runtuhnya, dan hitungannya benar.',
      balas: { dinding: 'Di dinding rumah klan, di bawah nama terakhir, pengukir itu dulu menyisakan ruang kosong.', bangun: 'Dari jendela terlihat atap desa yang dulu dibangun klanmu. Ada jemuran di sana.', usir: 'Nama yang dulu diukir orang itu di ambang pintumu masih ada.' },
      pilihan: [
        { teks: 'Runtuhkan jadi bendungan, bukan kuburan', jika: ['bangun', 'dinding'], tolak: 'Tidak ada yang percaya Patah Bumi bisa membangun', jejak: 'bendungan', ingat: 'meruntuhkan gunung itu menjadi bendungan, bukan kuburan', dampak: { hubMusuh: 14, puas: -4, stress: -8 }, hasil: 'Gunungnya turun tepat di tikungan sungai. Untuk pertama kalinya, orang bersorak saat Patah Bumi selesai bekerja.', warisan: { nama: 'Tangan Pembangun', bonus: { teknik: 4, karisma: 5 } } },
        { teks: 'Jalankan perintahnya', jejak: 'jalan', ingat: 'menurunkan gunung itu di atas dusun musuh', dampak: { hubMusuh: -25, jasa: 8, puas: 8, stress: 14 }, hasil: 'Debunya turun selama tiga hari. Di peta yang baru, {penerus} menulis satu kata, lalu meminta izin keluar sebentar.', warisan: { nama: 'Suara Gempa', bonus: { tempur: 8, rep: -6 } } },
        { teks: 'Peringatkan penduduknya dulu', jejak: 'ingatkan', ingat: 'memperingatkan penduduk dusun itu sebelum gunungnya turun', dampak: { curiga: 8, hubMusuh: 6 }, hasil: 'Dusun itu hancur dan tidak ada seorang pun di dalamnya. Laporanmu menulis yang pertama dan lupa menulis yang kedua.', warisan: { nama: 'Getaran Pertama', bonus: { wawasan: 5, vitMax: 2 } } },
      ] },
  ] },

  cermin: { judul: 'Satu Hari yang Hilang', bab: [
    { judul: 'Tulisan tangan sendiri',
      narasi: 'Di buku harianmu ada satu halaman yang tidak kamu ingat pernah ditulis. Isinya satu baris, dengan tulisan tanganmu: "Jangan biarkan mereka mengembalikannya." Klan Cermin Kabut memang bisa menghapus ingatan. Biasanya ingatan orang lain.',
      pilihan: [
        { teks: 'Minta ingatan itu dikembalikan', jejak: 'minta', ingat: 'meminta kembali satu hari yang dihapus klan', dampak: { wawasan: 1, stress: 8 }, hasil: 'Tetua menolak dengan lembut. "Kamu sendiri yang memintanya dihapus," katanya. "Dua kali."' },
        { teks: 'Turuti tulisan itu', jejak: 'turut', ingat: 'membiarkan satu hari yang hilang tetap terhapus', dampak: { stress: -4, intrik: 1 }, hasil: 'Kamu merobek halamannya. Di baliknya ada satu kata lagi: "Bagus."' },
        { teks: 'Selidiki diam-diam', jejak: 'selidik', ingat: 'menyelidiki satu hari yang dihapus klan', cek: { atribut: 'intrik', sulit: 48 }, sukses: { intrik: 2, wawasan: 1 }, gagal: { stress: 9 }, hasil: 'Di hari itu kamu tercatat masuk ke rumah seorang tetua. Tidak ada catatan kamu keluar.', hasilGagal: 'Semua orang yang kamu tanyai menjawab dengan kalimat yang persis sama.' },
      ] },
    { judul: 'Orang yang mengenalmu', musuh: 'kirimori',
      narasi: 'Seorang penjaga perbatasan {musuh} menyapamu seperti keluarga. Ia hafal lagu yang hanya dinyanyikan di rumahmu saat ada yang gugup. Kamu yakin belum pernah melihatnya, dan di klan ini keyakinan tidak ada artinya.',
      balas: { minta: '"Jadi mereka tidak mau mengembalikannya," katanya, padahal kamu belum bercerita apa-apa.', turut: 'Ia tampak lega, lalu sedih, saat kamu tidak mengenalinya.', selidik: 'Di lengan bajunya ada bordir yang sama dengan bordir di rumah tetua yang dulu diselidiki.' },
      pilihan: [
        { teks: 'Duduk dan dengarkan', jejak: 'dengar', ingat: 'mendengarkan cerita penjaga perbatasan tentang hari yang hilang', dampak: { hubMusuh: 6, stress: 4, wawasan: 1 }, hasil: 'Menurutnya, di hari yang hilang itu ada perjanjian damai, ditandatangani dengan tangan gemetar. Lalu dewanmu memutuskan bahwa hari itu tidak pernah terjadi.' },
        { teks: 'Hapus ingatannya tentang keluargamu', jejak: 'hapus', ingat: 'menghapus ingatan penjaga perbatasan yang mengaku kenal', cek: { atribut: 'teknik', sulit: 52 }, sukses: { teknik: 1, stress: 6 }, gagal: { hubMusuh: -8, vit: -8 }, hasil: 'Matanya kosong sesaat, lalu ia bertanya dengan ramah apakah kamu tersesat.', hasilGagal: 'Ia menepis tanganmu. "Keluargamu sudah pernah mencobanya," katanya sedih.' },
        { teks: 'Laporkan kepada dewan', jejak: 'lapor', ingat: 'melaporkan penjaga perbatasan yang tahu terlalu banyak', dampak: { jasa: 4, stress: 6 }, hasil: 'Dewan berterima kasih, lalu bertanya apa lagi yang ia ceritakan. Mereka menunggu jawabanmu dengan sangat sabar.' },
      ] },
    { judul: 'Cermin yang retak', musuh: 'kirimori',
      narasi: 'Di ruang terdalam rumah klan ada cermin yang menyimpan semua ingatan yang pernah diambil. Malam ini cermin itu retak. Isinya bisa dikembalikan, disimpan, atau hilang selamanya. {Penerus} memegang lampunya.',
      balas: { dengar: 'Di antara retakannya terlihat tangan gemetar yang memegang kuas. Persis seperti yang diceritakan penjaga itu.', hapus: 'Di salah satu pecahannya, penjaga perbatasan itu masih menyanyikan lagu keluargamu.', lapor: 'Tidak ada kabar lagi tentang penjaga perbatasan itu sejak ia dilaporkan. Di cermin, ia masih tersenyum.' },
      pilihan: [
        { teks: 'Kembalikan semuanya, termasuk perjanjian itu', jika: ['dengar'], tolak: 'Tidak ada yang tahu ingatan mana yang penting', jejak: 'kembali', ingat: 'mengembalikan semua ingatan di cermin, termasuk perjanjian damai yang dihapus', dampak: { hubMusuh: 20, stress: -10, puas: -6 }, hasil: 'Di seluruh {desa}, orang berhenti di tengah kalimat. Sebagian menangis. Sebagian pergi mencari sahabat yang lupa mereka punya.', warisan: { nama: 'Cermin yang Jujur', bonus: { karisma: 6, wawasan: 3 } } },
        { teks: 'Simpan cerminnya untuk keluargamu', jejak: 'simpan', ingat: 'menyimpan cermin ingatan itu untuk keluarga sendiri', dampak: { stress: 8 }, hasil: 'Kamu menambalnya dengan emas dan menggantungnya di kamar. Kadang ada wajah yang menoleh lebih dulu darimu.', warisan: { nama: 'Seribu Wajah', bonus: { intrik: 7, rep: -3 } } },
        { teks: 'Pecahkan', jejak: 'pecah', ingat: 'memecahkan cermin ingatan milik klan', dampak: { puas: -8, stress: -6 }, hasil: 'Suaranya kecil sekali, seperti gelas. Paginya, untuk pertama kali, isi kepalamu terasa milikmu sendiri.', warisan: { nama: 'Kepala yang Sunyi', bonus: { vitMax: 4, teknik: 4 } } },
      ] },
  ] },

  arus: { judul: 'Air Hitam', bab: [
    { judul: 'Tujuh yang muncul',
      narasi: 'Setiap anak Klan Arus Dingin menyelam di Air Hitam pada malam tanpa bulan. Malam ini kamu yang menjaga lampu di tepi. Delapan anak turun. Tujuh muncul.',
      pilihan: [
        { teks: 'Terjun mencarinya', jejak: 'terjun', ingat: 'terjun ke Air Hitam mencari anak kedelapan', cek: { atribut: 'tempur', sulit: 44 }, sukses: { rep: 6, vit: -8, stress: -4 }, gagal: { vit: -14, stress: 9 }, hasil: 'Kamu menemukannya di celah karang, hidup dan sangat marah karena ujiannya terganggu. Seminggu kemudian ia pergi dari desa tanpa pamit.', hasilGagal: 'Kamu naik sendirian. Tiga hari kemudian ada yang melihat anak itu di jalan ke lembah, berjalan cepat.' },
        { teks: 'Tunggu sampai fajar, sesuai aturan', jejak: 'tunggu', ingat: 'menunggu di tepi Air Hitam sampai fajar', dampak: { stress: 11, jasa: 2, puas: 4 }, hasil: 'Fajar datang. Anak itu tidak. Di pasir seberang ada jejak kaki basah yang menjauh dari desa.' },
        { teks: 'Angkat lampunya tinggi-tinggi', jejak: 'lampu', ingat: 'mengangkat lampu untuk anak kedelapan, meski dilarang', dampak: { stress: -2, puas: -4, karisma: 1 }, hasil: 'Jauh di seberang, sesuatu berhenti dan menoleh ke cahaya. Lalu ia pergi, dengan arah yang lebih pasti.' },
      ] },
    { judul: 'Undangan makan malam',
      narasi: 'Anak kedelapan dari Air Hitam kini dewasa, dan jadi pembelot yang paling dicari di {desa}. Ia mengirim undangan makan malam kepadamu, lengkap dengan peta menuju persembunyiannya.',
      balas: { terjun: '"Untuk keluarga yang ikut basah," tulisnya.', tunggu: '"Untuk keluarga yang sabar menunggu," tulisnya. Kamu tidak yakin itu pujian.', lampu: '"Untuk keluarga yang mengangkat lampu," tulisnya.' },
      pilihan: [
        { teks: 'Datang sendirian', jejak: 'datang', ingat: 'makan malam bersama anak kedelapan yang membelot', dampak: { stress: -4, intrik: 1, curiga: 7 }, hasil: 'Ia memasak sup ikan yang terlalu asin. "Aku tidak lari dari airnya," katanya. "Aku lari dari orang-orang yang menonton di tepi."' },
        { teks: 'Datang bersama regu', jejak: 'buru', ingat: 'menyergap anak kedelapan yang membelot', cek: { atribut: 'tempur', sulit: 54 }, sukses: { jasa: 6, rep: 4, ryo: 120 }, gagal: { vit: -13, stress: 5 }, hasil: 'Ia tidak melawan. Mejanya sudah ditata untuk dua orang.', hasilGagal: 'Rumahnya kosong dan supnya masih hangat. Yang menunggumu di sana hanya perangkap.' },
        { teks: 'Bakar petanya', jejak: 'bakar', ingat: 'membakar undangan dari anak kedelapan', dampak: { stress: 4 }, hasil: 'Kamu sudah hafal petanya sebelum terbakar. Itu masalahnya dengan ingatan yang terlatih.' },
      ] },
    { judul: 'Malam tanpa bulan',
      narasi: 'Malam tanpa bulan datang lagi, dan barisan anak berdiri di tepi Air Hitam dengan kaki telanjang. {Penerus} ada di sana bersama mereka. Tetua menyerahkan lampunya kepadamu.',
      balas: { datang: 'Di seberang air ada satu titik cahaya kecil. Anak kedelapan ikut berjaga malam ini.', buru: 'Tidak ada yang menyebut anak kedelapan sejak penyergapan itu. Barisannya juga delapan orang.', bakar: 'Kamu masih hafal peta yang dulu dibakar itu, setiap belokannya.' },
      pilihan: [
        { teks: 'Serahkan lampunya, dan turun bersama mereka', jika: ['datang'], tolak: 'Tidak ada yang pernah bertanya kepada anak yang lari', jejak: 'turun', ingat: 'turun ke Air Hitam bersama anak-anak, dan mengubah ujiannya selamanya', dampak: { stress: -10, vit: -4, puas: 4 }, hasil: 'Airnya sama gelapnya, tetapi kali ini ada tangan di kiri dan kanan. Delapan turun, sembilan muncul: kamu yang terakhir, dan paling banyak menelan air.', warisan: { nama: 'Arus Hangat', bonus: { tempur: 4, karisma: 5 } } },
        { teks: 'Pegang lampunya seperti biasa', jejak: 'biasa', ingat: 'menjalankan ujian Air Hitam seperti biasa', dampak: { puas: 9, stress: 8 }, hasil: 'Semua muncul malam itu. Tidak ada yang menangis, dan itu yang diajarkan airnya.', warisan: { nama: 'Darah Dingin', bonus: { intrik: 5, tempur: 4, karisma: -3 } } },
        { teks: 'Tutup ujiannya', jejak: 'tutup', ingat: 'menutup ujian Air Hitam', dampak: { puas: -9, rep: 4 }, hasil: 'Kamu meniup lampunya. Anak-anak itu saling pandang, lalu yang paling kecil berlari pulang sebelum kamu berubah pikiran.', warisan: { nama: 'Air yang Tenang', bonus: { vitMax: 6, rep: 3 } } },
      ] },
  ] },

  elang: { judul: 'Surat Nomor Nol', bab: [
    { judul: 'Di balik rak paling bawah',
      narasi: 'Arsip Klan Mata Elang menyimpan rahasia tiga desa, diberi nomor satu sampai sembilan ribu. Di balik rak paling bawah kamu menemukan surat bernomor nol. Segelnya utuh.',
      pilihan: [
        { teks: 'Buka segelnya', jejak: 'buka', ingat: 'membuka surat nomor nol', dampak: { intrik: 1, wawasan: 1, stress: 5 }, hasil: 'Isinya satu kalimat sandi dan satu nama: pendiri klanmu. Ia ternyata mata-mata juga. Untuk siapa, kalimatnya tidak bilang.' },
        { teks: 'Ingat letaknya, jangan disentuh', jejak: 'biar', ingat: 'membiarkan surat nomor nol tetap bersegel', dampak: { intrik: 2 }, hasil: 'Besoknya surat itu sudah pindah satu rak. Ada orang lain yang juga tidak menyentuhnya.' },
        { teks: 'Serahkan kepada kepala arsip', jejak: 'serah', ingat: 'menyerahkan surat nomor nol kepada kepala arsip', dampak: { jasa: 3, puas: 5 }, hasil: 'Ia menerimanya dengan dua tangan, dan wajahnya menua di depan matamu.' },
      ] },
    { judul: 'Tiga pembeli',
      narasi: 'Dalam seminggu, tiga orang menawar surat nomor nol, satu dari tiap desa. Harganya naik setiap kali kamu berkedip. Kepala arsip hilang sejak kemarin, dan kunci arsipnya ada di saku mantelmu.',
      balas: { buka: 'Segel yang dulu dibuka itu kini jadi alasan mereka menuduh keluargamu sudah tahu isinya.', biar: 'Segelnya masih utuh, dan itu membuat harganya tiga kali lipat.', serah: 'Kepala arsip menaruh suratnya bersama kuncinya. Ia rupanya memilih keluarga yang dulu mengembalikannya.' },
      pilihan: [
        { teks: 'Jual tiga surat palsu yang berbeda', jejak: 'palsu', ingat: 'menjual tiga surat palsu kepada tiga desa', cek: { atribut: 'intrik', sulit: 54 }, sukses: { ryo: 260, intrik: 1 }, gagal: { ryo: 60, rep: -5, curiga: 8 }, hasil: 'Tiga orang pulang dengan puas, masing-masing membawa kebohongan yang paling ingin mereka percayai.', hasilGagal: 'Dua dari mereka ternyata saling kenal. Surat yang asli masih aman, namamu tidak.' },
        { teks: 'Sembunyikan suratnya, cari kepala arsip', jejak: 'jaga', ingat: 'menyembunyikan surat nomor nol dan mencari kepala arsip yang hilang', cek: { atribut: 'wawasan', sulit: 50 }, sukses: { rep: 6, wawasan: 1 }, gagal: { vit: -9, stress: 5 }, hasil: 'Ia ada di gudang garam, lapar dan tidak terluka. "Mereka tidak bertanya isinya," katanya. "Mereka bertanya siapa yang sudah membacanya."', hasilGagal: 'Kamu hanya menemukan mantelnya, dan dua orang yang tidak suka ditemukan. Seminggu kemudian ia pulang sendiri dan tidak mau bercerita.' },
        { teks: 'Jual yang asli kepada penawar tertinggi', jejak: 'jual', ingat: 'menjual surat nomor nol yang asli', dampak: { ryo: 340, rep: -5, stress: 6 }, hasil: 'Uangnya datang dalam peti ikan. Baunya tidak pernah hilang, dan kamu menganggap itu wajar.' },
      ] },
    { judul: 'Untuk siapa',
      narasi: 'Sandi surat nomor nol akhirnya terpecahkan. Pendiri Mata Elang bekerja untuk tiga desa sekaligus, supaya tidak ada yang bisa memenangkan perang. {Penerus} menatapmu. "Jadi selama ini kita menjaga apa?"',
      balas: { palsu: 'Tiga desa masih percaya pada tiga surat palsu yang berbeda, dan sejauh ini itu membuat mereka berhati-hati.', jaga: 'Kepala arsip yang tua itu mengangguk. Ia sudah tahu sejak lama, dan menunggu ada yang bertanya.', jual: 'Pembeli yang dulu juga sudah memecahkannya. Mulai hari ini semua orang tahu.' },
      pilihan: [
        { teks: 'Lanjutkan pekerjaan pendirinya', jika: ['palsu', 'jaga'], tolak: 'Suratnya sudah dijual, dan semua orang tahu', jejak: 'timbang', ingat: 'meneruskan pekerjaan pendiri klan supaya tidak ada desa yang menang', dampak: { hubSemua: 6, stress: 4 }, hasil: 'Kalian mulai menulis surat nomor sembilan ribu satu. Isinya benar, alamatnya salah dengan sengaja, dan perang tertunda satu musim.', warisan: { nama: 'Penjaga Timbangan', bonus: { intrik: 5, wawasan: 4 } } },
        { teks: 'Serahkan seluruh arsip kepada desa', jejak: 'arsip', ingat: 'menyerahkan seluruh arsip klan kepada desa', dampak: { jasa: 8, puas: -8 }, hasil: 'Butuh sebelas gerobak. Dewan membaca siang malam, dan sejak itu mereka tidak lagi saling memandang saat rapat.', warisan: { nama: 'Seribu Mata', bonus: { wawasan: 4, rep: 8 } } },
        { teks: 'Bakar sembilan ribu surat itu', jejak: 'bakar', ingat: 'membakar sembilan ribu surat di arsip klan', dampak: { puas: -6, stress: -12 }, hasil: 'Apinya terlihat dari laut. Malam itu, untuk pertama kali, orang Mata Elang tidur tanpa mengunci pintu.', warisan: { nama: 'Lidah yang Ringan', bonus: { vitMax: 5, karisma: 3 } } },
      ] },
  ] },

  warga: { judul: 'Tempat Kosong', bab: [
    { judul: 'Papan yang sudah penuh',
      narasi: 'Di balai {desa} ada papan kayu berisi nama semua keluarga yang berjasa. Semuanya nama klan. Penjaganya bilang papan itu sudah penuh. Kamu menghitung tiga tempat kosong.',
      pilihan: [
        { teks: 'Tulis nama keluargamu sendiri', jejak: 'tulis', ingat: 'menulis sendiri nama keluarga di papan jasa', dampak: { karisma: 1, stress: -6, rep: -2 }, hasil: 'Besoknya papan itu diserut bersih. Bekasnya masih bisa dibaca kalau cahayanya miring.' },
        { teks: 'Ajukan permohonan resmi', jejak: 'mohon', ingat: 'mengajukan permohonan supaya nama warga biasa masuk papan jasa', dampak: { jasa: 3, stress: 3 }, hasil: 'Permohonanmu diterima, dicap, lalu disimpan di laci khusus untuk permohonan seperti itu.' },
        { teks: 'Tidak usah. Kerja saja', jejak: 'kerja', ingat: 'mengabaikan papan jasa dan terus bekerja', dampak: { stress: -4, ryo: 60 }, hasil: 'Kamu pulang. Tetangga sebelah sudah memperbaiki pagarmu tanpa bilang apa-apa.' },
      ] },
    { judul: 'Tawaran sebuah nama',
      narasi: 'Kepala keluarga bangsawan yang hampir punah menawarkan namanya kepadamu. Kamu akan mendapat lambang, tanah, dan leluhur yang bukan leluhurmu. Syaratnya satu: nama keluargamu yang lama tidak boleh disebut lagi.',
      balas: { tulis: '"Aku melihat bekas serutan di papan itu," katanya. "Hurufnya bagus."', mohon: 'Ia menemukan permohonan keluargamu di laci balai, di bawah empat puluh permohonan lain.', kerja: '"Orang-orang bilang keluargamu tidak pernah meminta apa-apa," katanya. "Itu langka."' },
      pilihan: [
        { teks: 'Tolak', jejak: 'tolak', ingat: 'menolak nama bangsawan yang ditawarkan', dampak: { rep: 5, stress: -4 }, hasil: 'Ia tersenyum seperti orang yang kalah taruhan dengan senang hati. "Bagus," katanya. "Aku juga akan menolak."' },
        { teks: 'Ambil tanahnya, bukan namanya', jejak: 'tanah', ingat: 'menerima tanah bangsawan itu tanpa memakai namanya', cek: { atribut: 'karisma', sulit: 50 }, sukses: { ryo: 200, rep: 3 }, gagal: { ryo: 40, rep: -3 }, hasil: 'Kalian sepakat setelah tiga teko teh. Tanahnya jadi lapangan tempat semua anak boleh berlatih.', hasilGagal: 'Ia tersinggung, lalu tetap menyisakan untukmu sebuah gudang tua dan seekor kambing.' },
        { teks: 'Dirikan serikat warga biasa', jejak: 'serikat', ingat: 'mendirikan serikat warga biasa', dampak: { ryo: -80, rep: 8 }, hasil: 'Rapat pertamanya di dapurmu. Dua puluh orang, enam kursi, dan satu panci yang tidak pernah kosong.' },
      ] },
    { judul: 'Papan yang baru',
      narasi: 'Papan jasa di balai akhirnya diganti dengan yang lebih besar. Dewan mengirim tukang ukir ke rumahmu untuk bertanya, dengan sangat resmi, apa yang harus ia tulis. {Penerus} menjawab lebih dulu, "Boleh berapa nama?"',
      balas: { tolak: 'Orang-orang masih menceritakan bagaimana keluargamu dulu menolak nama yang lebih besar.', tanah: 'Dari luar terdengar anak-anak berlatih di lapangan yang dulu tanah bangsawan.', serikat: 'Di belakang tukang ukir itu berdiri seluruh anggota serikat, pura-pura kebetulan lewat.' },
      pilihan: [
        { teks: 'Semua nama warga biasa', jika: ['serikat', 'tanah'], tolak: 'Belum pernah ada yang mengumpulkan mereka', jejak: 'semua', ingat: 'meminta nama semua warga biasa diukir di papan jasa', dampak: { stress: -10, dukungan: 5 }, hasil: 'Tukang ukir itu pindah ke rumahmu selama dua musim. Hurufnya kecil-kecil, dan tidak ada satu pun tempat yang tersisa.', warisan: { nama: 'Rumah Tanpa Pagar', bonus: { karisma: 6, wawasan: 3 } } },
        { teks: 'Nama keluargamu', jejak: 'sendiri', ingat: 'mengukir nama keluarga di papan jasa', dampak: { stress: -6 }, hasil: 'Hurufnya sedikit lebih besar dari yang lain. Tukang ukir itu bersumpah tidak sengaja.', warisan: { nama: 'Nama Sendiri', bonus: { rep: 8, teknik: 4 } } },
        { teks: 'Biarkan kosong', jejak: 'kosong', ingat: 'membiarkan satu tempat di papan jasa tetap kosong', dampak: { stress: -4 }, hasil: 'Sejak hari itu, setiap anak yang lewat berhenti di depan tempat kosong itu dan membayangkan namanya sendiri.', warisan: { nama: 'Tempat Kosong', bonus: { vitMax: 4, wawasan: 4 } } },
      ] },
  ] },
};
