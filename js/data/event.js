// Kartu event, murni data.
// syarat: lihat cekSyarat() di mesin/event.js
// pilihan: { teks, butuh:{atribut:min}, butuhSifat, cek:{atribut,sulit}, dampak, sukses/gagal, sifat:{id:dampak}, hasil }
// Teks boleh memakai {nama} {target} {desa} {musuh} {jurus} {anak} {pasangan} {pemimpin} {sebab}
export const EVENT = [
  // ---------- Akademi & regu ----------
  { id: 'ujian_sifat', kat: 'Akademi', judul: 'Ujian sifat pertama', sekali: true, syarat: { fase: 'akademi', umurMin: 7 },
    narasi: 'Gurumu menaruh satu kue di meja dan meninggalkan ruangan. Lima murid, satu kue. "Aku kembali sebentar lagi," katanya, dan langkahnya berhenti tepat di balik pintu.',
    pilihan: [
      { teks: 'Bagi rata untuk lima orang', dampak: { sifat: 'kasih', karisma: 3 }, hasil: 'Potongannya kecil sekali, tetapi tidak ada yang pulang lapar sendirian.' },
      { teks: 'Duduk diam sampai guru kembali', dampak: { sifat: 'disiplin', wawasan: 3 }, hasil: 'Guru mengangguk pelan. Kuenya ia makan sendiri.' },
      { teks: 'Tukar kue itu dengan janji utang budi', dampak: { sifat: 'pragmatis', intrik: 3 }, hasil: 'Seorang teman kenyang, dan kamu punya satu janji di saku.' },
      { teks: 'Rebut sebelum yang lain bergerak', dampak: { sifat: 'nekat', tempur: 3 }, hasil: 'Kuenya hancur di tanganmu, tetapi tetap kuemu.' },
    ] },
  { id: 'janji_kecil', kat: 'Akademi', judul: 'Janji di atas atap', sekali: true, syarat: { tempat: 'desa', fase: 'akademi', umurMin: 9 },
    narasi: 'Malam festival. Dari atap akademi, seluruh {desa} terlihat seperti kotak lampion. Temanmu bertanya, nanti kamu ingin jadi apa.',
    pilihan: [
      { teks: '"Pelindung desa ini."', dampak: { sifat: 'setia', karisma: 2 }, hasil: 'Ia tidak tertawa. Itu yang paling kamu ingat.' },
      { teks: '"Yang duduk di kursi paling tinggi."', dampak: { sifat: 'ambisius', wawasan: 2 }, hasil: 'Kalian berdua menatap menara {pemimpin} agak terlalu lama.' },
      { teks: '"Orang yang tidak bisa dibohongi."', dampak: { sifat: 'paranoid', intrik: 2 }, hasil: 'Temanmu diam sebentar, lalu bertanya siapa yang pernah membohongimu.' },
      { teks: '"Orang yang membalas semua utang."', dampak: { sifat: 'pendendam', tempur: 2 }, hasil: 'Angin mematikan beberapa lampion. Kamu menghitung sisanya.' },
    ] },
  { id: 'rival', kat: 'Akademi', judul: 'Tantangan si rival', sekali: true, target: 'sebaya', syarat: { fase: 'akademi', umurMin: 8 },
    narasi: '{target} menggambar garis di tanah dengan ujung sandal. "Lewati garis ini kalau berani." Separuh kelas sudah berkumpul.',
    pilihan: [
      { teks: 'Lewati garisnya', cek: { atribut: 'tempur', sulit: 18 }, sukses: { rival: 30, trust: 10, tempur: 3, rep: 2 }, gagal: { rival: 35, vit: -8, stress: 6, tempur: 2 }, hasil: 'Kamu menang tipis. {target} tersenyum dengan bibir berdarah.', hasilGagal: 'Kamu bangun dengan debu di mulut dan satu nama yang tidak akan kamu lupakan.' },
      { teks: 'Hapus garisnya dengan kakimu', dampak: { trust: 25, karisma: 3 }, hasil: '"Garis siapa?" tanyamu. {target} tertawa lebih dulu.' },
      { teks: 'Jebak dia besok pagi', dampak: { rival: 25, trust: -5, intrik: 4 }, hasil: 'Ember air di atas pintu. Klasik, dan tetap berhasil.' },
    ] },
  { id: 'hujan', kat: 'Akademi', judul: 'Berlatih di tengah hujan', syarat: { fase: 'akademi' }, jeda: 12,
    narasi: 'Hujan turun dan semua murid pulang. Lapangan kosong, boneka kayu masih berdiri.',
    pilihan: [
      { teks: 'Terus berlatih', dampak: { tempur: 2, teknik: 2, vit: -5, stress: 4 }, hasil: 'Kamu demam dua hari. Pukulanmu tidak lagi meleset.' },
      { teks: 'Pulang dan membaca', dampak: { wawasan: 3 }, hasil: 'Gulungan tua tentang aliran chakra ternyata tidak semembosankan sampulnya.' },
      { teks: 'Ajak teman berteduh', dampak: { karisma: 3, stress: -5 }, hasil: 'Kalian menukar cerita hantu sampai hujan berhenti.' },
    ] },

  // ---------- Regu & misi ----------
  { id: 'dilema', kat: 'Regu', judul: 'Tujuan atau rekan', target: 'regu', jeda: 24, syarat: { fase: 'aktif', pemicu: 'misi' },
    narasi: 'Jembatan mulai putus. Gulungan yang harus diamankan ada di ujung sana, {target} tergantung di ujung sini.',
    pilihan: [
      { teks: 'Tarik {target}', dampak: { trust: 25, jasa: -2, rep: 3 }, sifat: { ambisius: { stress: 10 } }, hasil: 'Gulungannya jatuh ke sungai. {target} tidak melepaskan tanganmu sampai kalian di tanah.' },
      { teks: 'Ambil gulungannya', dampak: { trust: -30, jasa: 3, ryo: 60, stress: 10 }, sifat: { setia: { stress: 15 }, kasih: { stress: 15 } }, hasil: '{target} selamat dengan kaki patah dan tidak bicara sepanjang jalan pulang.' },
      { teks: 'Coba dua-duanya', butuh: { teknik: 45 }, cek: { atribut: 'teknik', sulit: 50 }, sukses: { trust: 20, jasa: 3, rep: 5 }, gagal: { vit: -20, trust: 10 }, hasil: 'Benang chakra menahan keduanya selama tiga detik. Cukup.', hasilGagal: 'Kamu jatuh bersama gulungannya, tetapi {target} selamat.' },
    ] },
  { id: 'saksi', kat: 'Misi', judul: 'Saksi di kabut perbatasan', syarat: { pemicu: 'saksi' },
    narasi: 'Musuh terakhir dari {musuh} jatuh berlutut. Ia melihat jelas segel tangan jurus {jurus}. Di belakangmu, rekan regumu menatapmu ragu.',
    pilihan: [
      { teks: 'Jangan biarkan ada saksi', dampak: { rep: -8, bara: 3, stress: 5, dendamMusuh: true }, sifat: { kasih: { stress: 20 } }, hasil: 'Kabut menutup semuanya. Di {musuh}, seseorang akan menunggu orang yang tidak pulang.' },
      { teks: 'Biarkan hidup dan mundur', dampak: { eksposur: 25, rep: 6, trustRegu: 5 }, sifat: { paranoid: { stress: 12 } }, hasil: 'Ia lari tanpa menoleh. Ceritanya akan sampai sebelum kamu pulang.' },
      { teks: 'Tipu dengan segel palsu', butuh: { intrik: 45 }, dampak: { eksposur: 5, vit: -5 }, hasil: 'Ia pulang membawa laporan yang salah.' },
    ] },
  { id: 'julukan', kat: 'Misi', judul: 'Lahirnya nama julukan', syarat: { pemicu: 'julukan' },
    narasi: 'Pedagang dari {musuh} membawa kabar: di sana, pemakai jurus {jurus} sudah punya sebutan. Anak-anak memakai nama itu untuk menakuti satu sama lain.',
    pilihan: [
      { teks: 'Biarkan nama itu menyebar', dampak: { rep: 12, ryo: 100 }, hasil: 'Bayaran kontrakmu naik. Jumlah orang yang ingin mengujimu juga.' },
      { teks: 'Buat nama itu ditakuti', dampak: { rep: -15, intrik: 3 }, hasil: 'Cerita yang beredar jadi lebih gelap dari kejadian aslinya. Itu berguna.' },
      { teks: 'Bantah lewat kurir', dampak: { eksposur: -20, stress: 4 }, hasil: 'Separuh percaya. Separuh lagi semakin yakin.' },
    ] },
  { id: 'terbaca', kat: 'Misi', judul: 'Jurus terbaca', syarat: { pemicu: 'terbaca' },
    narasi: 'Lawan dari {musuh} sudah bergerak sebelum segelmu selesai. Mereka tahu cara mematahkan {jurus}.',
    pilihan: [
      { teks: 'Catat cara mereka mematahkannya', dampak: { wawasan: 3, stress: 8 }, hasil: 'Jurus itu kini setengah berguna di {musuh}. Ubah di Balai Gulungan supaya pulih.' },
      { teks: 'Paksa tembus', dampak: { vit: -15, tempur: 2, teknik: 2 }, hasil: 'Kamu menang dengan tenaga, bukan dengan jurus. Ini tidak bisa diulang.' },
    ] },
  { id: 'bakar', kat: 'Misi', judul: 'Godaan membakar umur', jeda: 20, syarat: { fase: 'aktif', umurMin: 14, stressMax: 70 },
    narasi: 'Seorang tetua tanpa nama menunjukkan titik di bawah rusukmu. "Tekan di sini, dan kamu bisa berlari tiga hari. Tubuhmu akan menagih nanti."',
    pilihan: [
      { teks: 'Tekan titik itu', dampak: { vitMax: -5, tempur: 4, teknik: 4 }, hasil: 'Dunia melambat. Untuk pertama kalinya kamu mendengar detak jantungmu sendiri terlalu jelas.' },
      { teks: 'Tolak dengan hormat', dampak: { stress: -5 }, sifat: { ambisius: { stress: 12 } }, hasil: 'Ia tersenyum. "Yang menolak biasanya sempat melihat cucunya."' },
      { teks: 'Pelajari titiknya tanpa memakainya', butuh: { wawasan: 40 }, dampak: { wawasan: 4 }, hasil: 'Kamu menggambar peta tubuh itu di buku catatan dan menyimpannya rapat-rapat.' },
    ] },

  // ---------- Keluarga ----------
  { id: 'jodoh', kat: 'Keluarga', judul: 'Perjodohan klan', target: 'jodoh', jeda: 16, syarat: { tempat: 'desa', fase: 'aktif', umurMin: 19, umurMax: 45, lajang: true, pangkatMin: 1 },
    narasi: 'Dua kepala keluarga minum teh tanpa menyentuh kuenya. Nama {target} disebut, lalu namamu. Semua orang menatapmu seolah jawabannya sudah ada.',
    pilihan: [
      { teks: 'Terima perjodohan', dampak: { nikah: true, ryo: 120, rep: 4 }, hasil: 'Upacaranya sederhana. {target} berbisik, "Setidaknya kita sama-sama gugup."' },
      { teks: 'Minta waktu mengenalnya dulu', dampak: { trust: 30, karisma: 2 }, hasil: '{target} tampak lega. Kalian berjalan pulang lewat jalan yang lebih jauh.' },
      { teks: 'Tolak', dampak: { rep: -6, stress: -4 }, hasil: 'Teh dingin dihabiskan dalam diam.' },
    ] },
  { id: 'lahir', kat: 'Keluarga', judul: 'Kelahiran pewaris', syarat: { pemicu: 'lahir' },
    narasi: 'Tangis pertama terdengar sebelum fajar. {anak} menggenggam jarimu dengan kekuatan yang tidak masuk akal untuk ukuran tubuhnya.',
    pilihan: [
      { teks: 'Cuti semusim untuk keluarga', dampak: { stress: -25, ryo: -30, vit: 10 }, hasil: 'Musim ini rumah berbau susu dan kayu bakar.' },
      { teks: 'Bersumpah memberinya dunia yang lebih aman', dampak: { stress: -10, rep: 4, jasa: 1 }, hasil: 'Kamu kembali ke markas dengan mata kurang tidur dan langkah lebih mantap.' },
    ] },
  { id: 'didik', kat: 'Keluarga', judul: 'Didikan di rumah', target: 'anak', jeda: 8, syarat: { punyaAnakKecil: true },
    narasi: '{target} memungut pisau latihanmu dan menirukan kuda-kudamu dengan salah. Lalu menatapmu, menunggu.',
    pilihan: [
      { teks: 'Betulkan kuda-kudanya', dampak: { anakLatih: 'tempur' }, hasil: 'Seribu kali salah, lalu satu kali benar.' },
      { teks: 'Ajari membaca peta', dampak: { anakLatih: 'wawasan' }, hasil: '{target} menemukan jalan pintas yang tidak pernah kamu lihat.' },
      { teks: 'Ajari membaca orang', dampak: { anakLatih: 'intrik' }, hasil: 'Malam itu {target} berbohong untuk pertama kali dengan sangat baik.' },
      { teks: 'Ambil pisaunya, ajak bermain', dampak: { anakLatih: 'karisma', stress: -12 }, hasil: 'Pisau itu kembali ke rak. Tawa {target} terdengar sampai ke jalan.' },
    ] },
  { id: 'senja', kat: 'Keluarga', judul: 'Tanda usia senja', sekali: true, syarat: { umurMin: 41 },
    narasi: 'Lututmu tahu hujan akan turun sebelum awan datang. Genin di lapangan bergerak dengan kecepatan yang dulu milikmu.',
    pilihan: [
      { teks: 'Mulai mengajar', dampak: { karisma: 4, wawasan: 3, rep: 5 }, hasil: 'Ternyata menjelaskan jauh lebih sulit daripada melakukan.' },
      { teks: 'Berlatih dua kali lebih keras', dampak: { tempur: 3, vitMax: -4, stress: 6 }, hasil: 'Tubuhmu menurut, dengan syarat.' },
      { teks: 'Rapikan gulungan dan utang', dampak: { stress: -15, ryo: 60 }, hasil: 'Beberapa nama di buku catatan itu sudah tidak perlu dibayar lagi.' },
    ] },

  // ---------- Dendam & geopolitik ----------
  { id: 'bayangan', kat: 'Dendam', judul: 'Bayangan masa lalu', target: 'dendam', jeda: 8, syarat: { fase: 'aktif', punyaDendam: true, umurMin: 14 },
    narasi: 'Di persimpangan Lembah Tanpa Nama, kamu mengenali {target}. Orang yang {sebab}. Ia sedang membeli teh, sendirian.',
    pilihan: [
      { teks: 'Tantang sekarang', cek: { atribut: 'tempur', lawan: true }, sukses: { bunuhTarget: true, rep: -5, stress: -15, bara: 2 }, gagal: { vit: -40, stress: 15 }, sifat: { kasih: { stress: 15 } }, hasil: 'Tehnya tumpah. Selesai sudah, dan rasanya tidak seperti yang kamu bayangkan.', hasilGagal: 'Ia lebih cepat. Kamu pulang dengan luka dan utang yang belum lunas.' },
      { teks: 'Duduk dan bicara', butuh: { karisma: 40 }, dampak: { hapusDendam: true, stress: -20, rep: 6 }, sifat: { pendendam: { stress: 25 } }, hasil: 'Ternyata ia juga kehilangan seseorang di hari yang sama.' },
      { teks: 'Pergi tanpa suara', dampak: { stress: 10 }, hasil: 'Belum hari ini.' },
    ] },
  { id: 'diburu', kat: 'Dendam', judul: 'Seseorang menyebut namamu', target: 'pemburu', jeda: 18, syarat: { fase: 'aktif', diburu: true },
    narasi: '{target} berdiri di jalan pulangmu. "Kamu tidak ingat aku. Tapi kamu ingat keluargaku."',
    pilihan: [
      { teks: 'Hadapi', cek: { atribut: 'tempur', lawan: true }, sukses: { rep: -2, stress: 8, vit: -8, hapusPemburu: true }, gagal: { vit: -35, stress: 10 }, hasil: 'Kamu menjatuhkannya dan membiarkannya pergi. Ia tidak berterima kasih.', hasilGagal: 'Pisaunya menemukan celah. Ia pergi sebelum kamu sempat meminta maaf.' },
      { teks: 'Minta maaf dan beri ganti rugi', dampak: { ryo: -150, hapusPemburu: true, rep: 4 }, hasil: 'Ia menerima uangnya dengan tangan gemetar, bukan karena takut.' },
      { teks: 'Menghilang ke kerumunan', cek: { atribut: 'intrik', sulit: 45 }, sukses: { stress: 6 }, gagal: { vit: -20, stress: 8 }, hasil: 'Kamu kehilangan dia di pasar.', hasilGagal: 'Pisau lempar lebih cepat dari kerumunan.' },
    ] },
  { id: 'wajib', kat: 'Perang', judul: 'Panggilan wajib tugas', jeda: 5, syarat: { tempat: 'desa', fase: 'aktif', perang: true, umurMax: 60 },
    narasi: 'Lonceng menara berbunyi tiga kali. Perang dengan {musuh} membutuhkan semua yang bisa memegang senjata, dan namamu ada di daftar.',
    pilihan: [
      { teks: 'Garis depan', cek: { atribut: 'tempur', sulit: 48 }, sukses: { jasa: 5, rep: 8, vit: -15, stress: 10, sifat: 'veteran' }, gagal: { vit: -38, stress: 18, jasa: 2 }, hasil: 'Garis bertahan. Kamu tidak menghitung berapa yang tidak kembali.', hasilGagal: 'Kamu diseret mundur oleh orang yang tidak kamu kenal.' },
      { teks: 'Tenda medis', cek: { atribut: 'wawasan', sulit: 40 }, sukses: { jasa: 3, rep: 6, stress: 10, karisma: 2 }, gagal: { stress: 18, jasa: 1 }, hasil: 'Empat puluh luka dijahit dalam satu malam.', hasilGagal: 'Kamu kehabisan perban sebelum kehabisan pasien.' },
      { teks: 'Bayar pengganti', dampak: { ryo: -200, rep: -10 }, sifat: { setia: { stress: 15 } }, hasil: 'Orang itu lebih muda darimu. Kamu tidak bertanya namanya.' },
    ] },
  { id: 'bisikan', kat: 'Perang', judul: 'Bisikan di kedai', jeda: 14, syarat: { tempat: 'desa', fase: 'aktif' },
    narasi: 'Pria bertopi jerami menggeser gulungan kecil ke arahmu. "{musuh} menarik pasukannya dari utara. Informasi segar, harga teman."',
    pilihan: [
      { teks: 'Beli dan laporkan ke markas', cek: { atribut: 'wawasan', sulit: 42 }, sukses: { ryo: -30, jasa: 2, intelMusuh: true, rep: 3 }, gagal: { ryo: -30, rep: -5, stress: 6 }, hasil: 'Kamu menyaring yang benar dari yang palsu. Markas mencatat namamu.', hasilGagal: 'Laporan itu umpan. Satu regu pulang lebih sedikit dari saat berangkat.' },
      { teks: 'Ikuti pria itu pulang', butuh: { intrik: 40 }, dampak: { intelMusuh: true, intrik: 3, stress: 5 }, hasil: 'Ia masuk ke gudang garam milik {musuh}. Sekarang kamu tahu lebih banyak darinya.' },
      { teks: 'Pura-pura tidak mendengar', dampak: { stress: -3 }, hasil: 'Topi jerami itu pindah ke meja lain.' },
    ] },

  // ---------- Kehidupan ganda ----------
  { id: 'tawaran', kat: 'Kehidupan ganda', judul: 'Tawaran dari Pasar Gelap', sekali: true, syarat: { tempat: 'desa', fase: 'aktif', umurMin: 14 },
    narasi: 'Perempuan bertudung itu tahu namamu, pangkatmu, dan berapa sisa uangmu. "Satu bungkusan, satu malam, dan tidak ada yang perlu tahu."',
    pilihan: [
      { teks: 'Ambil bungkusannya', dampak: { ryo: 80, curiga: 8, intrik: 2 }, sifat: { setia: { stress: 12 } }, hasil: 'Isinya ringan. Uangnya tidak. Sejak malam itu kamu tahu pintu mana yang harus diketuk di Pasar Gelap.' },
      { teks: 'Tolak dan pergi', dampak: { stress: -3 }, hasil: '"Tidak apa-apa," katanya. "Orang biasanya kembali saat butuh."' },
      { teks: 'Laporkan ke markas', dampak: { jasa: 2, rep: 4 }, hasil: 'Regu penjaga datang ke lorong itu dan menemukan secangkir teh yang masih hangat.' },
    ] },
  { id: 'tatapan', kat: 'Kehidupan ganda', judul: 'Tatapan curiga orang dekat', target: 'dekat', syarat: { pemicu: 'curiga' },
    narasi: '{target} meletakkan sepasang sandalmu di meja. Ada lumpur merah di solnya. "Tanah seperti ini hanya ada di luar tembok. Kamu bilang semalam di rumah."',
    pilihan: [
      { teks: 'Ceritakan yang sebenarnya', butuhTrust: 45, dampak: { trust: 12, stress: -10, curiga: -8 }, hasil: '{target} lama diam. "Kalau mereka bertanya padaku, kamu ada di rumah."' },
      { teks: 'Karang alasan', cek: { atribut: 'intrik', sulit: 38 }, sukses: { curiga: -12, stress: 4 }, gagal: { trust: -20, curiga: 8, stress: 8 }, hasil: 'Ceritamu punya cukup banyak detail membosankan untuk dipercaya.', hasilGagal: '{target} mengangguk terlalu pelan. Ia tidak percaya satu kata pun.' },
      { teks: 'Balik marah', dampak: { trust: -25, stress: 5 }, hasil: '{target} membawa lampunya keluar ruangan.' },
    ] },
  { id: 'selidik', kat: 'Kehidupan ganda', judul: 'Penyelidik mengetuk pintu', target: 'sekutu', syarat: { pemicu: 'curiga' },
    narasi: 'Dua penyelidik {desa} duduk di ruang depanmu. Salah satunya bertanya, yang lain hanya menghitung jumlah cangkir. Mereka ingin tahu di mana kamu pada malam tanpa bulan.',
    pilihan: [
      { teks: 'Minta {target} memberi alibi', butuhTrust: 60, dampak: { curiga: -30, trust: -8 }, hasil: '"Ia bersamaku," kata {target} tanpa berkedip. Kamu berutang sesuatu yang tidak bisa dibayar dengan uang.' },
      { teks: 'Arahkan mereka ke orang lain', cek: { atribut: 'intrik', sulit: 50 }, sukses: { curiga: -35, stress: 8 }, gagal: { curiga: 15, rep: -5 }, sifat: { kasih: { stress: 15 } }, hasil: 'Malam itu orang lain yang pintunya diketuk.', hasilGagal: 'Orang yang kamu tunjuk ternyata sudah mati dua tahun lalu.' },
      { teks: 'Jawab seperlunya', dampak: { stress: 12, curiga: -5 }, hasil: 'Mereka pergi. Cangkir mereka tidak disentuh.' },
    ] },
  { id: 'tertangkap', kat: 'Kehidupan ganda', judul: 'Lampu-lampu menyala serentak', syarat: { pemicu: 'curiga' },
    narasi: 'Pasar Gelap tiba-tiba terang. Enam penjaga {desa}, satu gulungan berisi semua malammu, dan atasanmu sendiri yang membacakannya.',
    pilihan: [
      { teks: 'Terima hukuman', maksTertangkap: 2, dampak: { hukum: true }, hasil: 'Lambang pangkatmu dilepas di depan semua orang. Dewan memberimu kesempatan kedua dengan suara terpecah.' },
      { teks: 'Suap sebelum sidang', dampak: { ryo: -300, curigaJadi: 45, rep: -5 }, hasil: 'Satu halaman hilang dari gulungan itu. Orang yang mencabutnya sekarang tahu hargamu.' },
      { teks: 'Bela diri di depan dewan', cek: { atribut: 'karisma', sulit: 58 }, sukses: { curigaJadi: 35, stress: 15 }, gagal: { hukum: true, stress: 10 }, hasil: 'Kamu berbicara selama satu jam. Bukti yang sama mulai terdengar seperti penyamaran tugas.', hasilGagal: 'Dewan mendengarkan dengan sopan, lalu membacakan keputusan yang sudah ditulis sejak pagi.' },
      { teks: 'Kabur malam itu juga', dampak: { kabur: true }, hasil: 'Kamu melempar lampion ke tumpukan jerami dan berlari sebelum nama lengkapmu selesai dibacakan.' },
    ] },
  { id: 'pelarian', kat: 'Buronan', judul: 'Pelarian tengah malam', syarat: { pemicu: 'kabur' },
    narasi: 'Lonceng di belakangmu tidak berhenti berbunyi. Di depan ada tembok terakhir, dan setelahnya hanya peta yang tidak pernah selesai digambar.',
    pilihan: [
      { teks: 'Lewat saluran air', cek: { atribut: 'intrik', sulit: 40 }, sukses: { stress: 8 }, gagal: { vit: -18, stress: 12 }, hasil: 'Kamu keluar di hilir dengan bau yang akan menempel seminggu, dan tanpa satu pun yang mengejar.', hasilGagal: 'Jeruji terakhir ternyata baru dipasang. Kamu mematahkannya, dan dua jarimu.' },
      { teks: 'Terobos gerbang', cek: { atribut: 'tempur', sulit: 46 }, sukses: { stress: 5, rep: -5, buruan: 30 }, gagal: { vit: -28, stress: 12, buruan: 20 }, hasil: 'Tiga penjaga jatuh. Besok namamu akan diucapkan dengan nada lain.', hasilGagal: 'Kamu lolos dengan anak panah masih di punggung.' },
      { teks: 'Tinggalkan semua barangmu dan lari', dampak: { ryo: -80, stress: 10 }, hasil: 'Tas yang kamu jatuhkan memberi waktu satu menit. Satu menit cukup.' },
    ] },
  { id: 'pemburu_bayaran', kat: 'Buronan', judul: 'Pemburu bayaran', syarat: { pemicu: 'pemburu' },
    narasi: 'Api unggunmu belum mati ketika burung-burung berhenti bersuara. Orang itu duduk di seberang api, gulungan bergambar wajahmu di pangkuannya. "Gambarnya kurang mirip," katanya.',
    pilihan: [
      { teks: 'Lawan', cek: { atribut: 'tempur', pemburu: true }, sukses: { rep: -4, buruan: 20, ryo: 60, vit: -6 }, gagal: { vit: -38, stress: 12 }, hasil: 'Ia kalah dengan sopan. Dompetnya cukup tebal untuk orang yang hidup dari kepala orang lain.', hasilGagal: 'Kamu lolos ke dalam kabut, meninggalkan darah yang mudah diikuti.' },
      { teks: 'Menghilang ke celah tebing', cek: { atribut: 'intrik', pemburu: true, geser: -6 }, sukses: { stress: 5, intrik: 1 }, gagal: { vit: -24, stress: 10 }, hasil: 'Ia berdiri lama di tepi celah, lalu menggulung gambarmu.', hasilGagal: 'Celah itu buntu. Ia sudah tahu.' },
      { teks: 'Bayar lebih mahal dari kepalamu', dampak: { ryo: -160, buruan: -15 }, hasil: 'Ia menghitung dua kali. "Aku tidak menemukan siapa-siapa di sini."' },
    ] },
  { id: 'kabar_rumah', kat: 'Buronan', judul: 'Kabar dari rumah', target: 'tertinggal', jeda: 6, syarat: { fase: 'aktif', tempat: 'lembah', keluargaJauh: true },
    narasi: 'Seorang pedagang garam menyelipkan surat di bawah mangkukmu. Tulisan tangan {target}. Orang-orang berhenti menyapa di pasar, tetapi mereka masih makan dan masih menunggu.',
    pilihan: [
      { teks: 'Kirim 80 Ryo lewat pedagang itu', dampak: { ryo: -80, trust: 18, stress: -8 }, hasil: 'Dua minggu kemudian, mangkukmu berisi surat kedua. Lebih pendek, dan lebih hangat.' },
      { teks: 'Menyelinap pulang satu malam', cek: { atribut: 'intrik', sulit: 48 }, sukses: { trust: 30, stress: -22 }, gagal: { vit: -22, buruan: 30, trust: 8 }, hasil: 'Kalian berbicara tanpa menyalakan lampu. Fajar datang terlalu cepat.', hasilGagal: 'Patroli melihat bayanganmu di atap. Kamu hanya sempat melihat jendelanya.' },
      { teks: 'Minta {target} menyusul', butuhTrust: 60, dampak: { jemput: true, stress: -15 }, hasil: 'Tujuh malam kemudian, ada ketukan yang kamu kenal.' },
      { teks: 'Bakar suratnya', dampak: { trust: -12, stress: 10 }, hasil: 'Lebih aman begini. Kamu mengulang kalimat itu sampai apinya habis.' },
    ] },
  { id: 'poster', kat: 'Buronan', judul: 'Wajahmu di papan pengumuman', jeda: 12, syarat: { fase: 'aktif', tempat: 'lembah' },
    narasi: 'Seorang anak menatap poster di dinding, lalu menatapmu, lalu poster lagi. Ibunya belum menoleh.',
    pilihan: [
      { teks: 'Beri isyarat untuk diam', cek: { atribut: 'karisma', sulit: 36 }, sukses: { stress: -6, rep: 2 }, gagal: { buruan: 25, stress: 6 }, hasil: 'Anak itu mengangguk serius, seolah baru diangkat jadi mata-mata.', hasilGagal: 'Ia menunjukmu dengan suara yang sangat lantang.' },
      { teks: 'Cabut posternya', dampak: { buruan: -15, stress: 4 }, hasil: 'Kertasnya masih basah oleh lem. Baru ditempel pagi ini.' },
      { teks: 'Tanda tangani posternya', butuh: { intrik: 35 }, dampak: { rep: -8, buruan: 20, stress: -10 }, hasil: 'Seminggu kemudian, poster bertanda tanganmu dijual tiga kali lipat.' },
    ] },
  { id: 'api_unggun', kat: 'Buronan', judul: 'Cerita di sekitar api', target: 'regu', jeda: 14, syarat: { fase: 'aktif', tempat: 'lembah' },
    narasi: '{target} melempar ranting ke api. "Semua orang di sini punya satu nama yang tidak mereka sebut. Giliranmu."',
    pilihan: [
      { teks: 'Ceritakan yang sebenarnya', dampak: { trust: 22, stress: -12 }, hasil: 'Tidak ada yang menghakimi. Mereka semua pernah berlari dari gerbang yang sama, di desa yang berbeda.' },
      { teks: 'Karang cerita yang lebih hebat', butuh: { karisma: 32 }, dampak: { trust: 10, rep: -5 }, hasil: 'Besok pagi ceritamu sudah punya naga.' },
      { teks: 'Tidur lebih dulu', dampak: { trust: -8, vit: 6 }, hasil: 'Kamu mendengar mereka membicarakanmu sampai larut.' },
    ] },
  { id: 'kenalan_lama', kat: 'Kehidupan ganda', judul: 'Orang yang tahu terlalu banyak', jeda: 32, syarat: { tempat: 'desa', fase: 'aktif', gelapMin: 3 },
    narasi: 'Kurir kontrak pertamamu kini mabuk di kedai dan bercerita keras-keras tentang "si murid sopan yang kerja malam". Belum ada yang bertanya siapa.',
    pilihan: [
      { teks: 'Bayari kamar dan diamnya', dampak: { ryo: -60, curiga: -5 }, hasil: 'Ia tertidur sebelum sempat berterima kasih. Besoknya ia tidak ingat apa-apa.' },
      { teks: 'Ikut tertawa, belokkan ceritanya', butuh: { karisma: 38 }, dampak: { curiga: -8, karisma: 2 }, hasil: 'Di akhir malam, si murid sopan dalam cerita itu sudah jadi perempuan tua dari {musuh}.' },
      { teks: 'Pura-pura tidak kenal', dampak: { curiga: 8 }, hasil: 'Ia melambai ke arahmu saat kamu keluar. Pemilik kedai melihatnya.' },
    ] },

  // ---------- Kejadian kecil ----------
  { id: 'festival', kat: 'Desa', judul: 'Malam lampion', jeda: 14, syarat: { tempat: 'desa', fase: 'aktif', musim: 1 },
    narasi: 'Seluruh {desa} turun ke jalan. Untuk satu malam, tidak ada yang bertanya pangkat.',
    pilihan: [
      { teks: 'Menari sampai pagi', dampak: { stress: -18, karisma: 2 }, hasil: 'Kakimu pegal. Pundakmu ringan.' },
      { teks: 'Ikut lomba memanah berhadiah', cek: { atribut: 'tempur', sulit: 40 }, sukses: { ryo: 70, rep: 3 }, gagal: { ryo: -15, stress: -5 }, hasil: 'Tepat di tengah, tiga kali.', hasilGagal: 'Panahmu mengenai gong. Semua orang tertawa, termasuk kamu.' },
      { teks: 'Berjaga di atap', dampak: { jasa: 1, wawasan: 2, stress: 2 }, hasil: 'Lampion terlihat lebih indah dari atas sini.' },
    ] },
  { id: 'pinjam', kat: 'Regu', judul: 'Pinjaman seorang rekan', target: 'regu', jeda: 20, syarat: { tempat: 'desa', fase: 'aktif' },
    narasi: '{target} tidak menatap matamu saat meminta. Adiknya sakit, dan tabib tidak menerima janji.',
    pilihan: [
      { teks: 'Beri 80 Ryo, tanpa catatan', dampak: { ryo: -80, trust: 25 }, hasil: 'Ia membungkuk terlalu dalam untuk seorang rekan.' },
      { teks: 'Antar sendiri ke klinik', butuh: { wawasan: 35 }, dampak: { trust: 18, wawasan: 2 }, hasil: 'Kamu mengenali gejalanya. Obatnya tumbuh di belakang akademi.' },
      { teks: 'Katakan kamu tidak punya', dampak: { trust: -12 }, sifat: { kasih: { stress: 10 } }, hasil: '"Tidak apa-apa," katanya, dan itu bohong.' },
    ] },
  { id: 'dingin', kat: 'Desa', judul: 'Musim dingin yang panjang', jeda: 16, syarat: { fase: 'aktif', musim: 3 },
    narasi: 'Salju menutup pintu sampai setengahnya. Persediaan kayu tetangga tuamu habis.',
    pilihan: [
      { teks: 'Bagi kayumu', dampak: { rep: 4, vit: -5, karisma: 2 }, hasil: 'Ia memberimu acar lobak yang sangat asin. Kamu menghabiskannya.' },
      { teks: 'Pakai jurus untuk menyalakan apinya', butuh: { teknik: 35 }, dampak: { rep: 5, teknik: 2 }, hasil: 'Atapnya sedikit hangus. Ia tetap berterima kasih.' },
      { teks: 'Tutup pintu', dampak: { stress: 5 }, hasil: 'Malam itu lampu di seberang padam lebih awal.' },
    ] },
  { id: 'runtuh', kat: 'Batin', judul: 'Sesuatu di dalam dirimu patah', syarat: { pemicu: 'runtuh' },
    narasi: 'Tanganmu berhenti menurut. Suara hujan, suara logam, dan suara orang yang sudah tidak ada terdengar sama saja.',
    pilihan: [
      { teks: 'Minta cuti dan bantuan tabib', dampak: { stressJadi: 45, ryo: -60, jasa: -1 }, hasil: 'Butuh semusim penuh untuk kembali tidur nyenyak. Tidak ada yang mengejekmu.' },
      { teks: 'Ceritakan semuanya pada orang terdekat', butuh: { karisma: 30 }, dampak: { stressJadi: 50, trustRegu: 10 }, hasil: 'Ia tidak memberi nasihat. Ia hanya tidak pergi.' },
      { teks: 'Telan sendiri', dampak: { stressJadi: 65, vitMax: -4, rep: -6 }, hasil: 'Kamu kembali bertugas besok paginya. Ada yang tidak ikut kembali.' },
    ] },
];
