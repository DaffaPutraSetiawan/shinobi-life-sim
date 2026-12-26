// Pilihan yang berbuntut panjang. Kartu awalnya kejadian biasa; akibatnya datang bertahun-tahun kemudian, kadang baru sampai ke anak.
//
// Tiap pilihan di kartu awal punya:
//   jejak  nama pendek pilihan ini
//   ingat  frasa kerja tanpa pelaku, supaya bisa dibaca "Ibumu ..." atau "Kamu ..."
//   balas  kartu akibatnya. `mana: true` berarti bisa datang di mana saja, selain itu menunggu pemain ada di desa.
//          `kisah` dicatat di Kisah Keluarga. `tanam: true` pada pilihannya berarti akibat yang sama akan datang lagi.
// lama: jarak dalam tahun [paling cepat, paling lama].
// Isian: {tokoh} (nama yang sama di kartu awal dan akibatnya) {desa} {musuh}
export const GEMA = [
  { id: 'pencuri', judul: 'Tangan kecil di kantongmu', lama: [12, 18], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 14 },
    narasi: 'Di pasar, sebuah tangan kecil masuk ke kantongmu. Pemiliknya anak berumur sekitar tujuh tahun, kurus, dan tidak berusaha lari. Namanya {tokoh}.',
    pilihan: [
      { teks: 'Lepaskan, dan biarkan uangnya', jejak: 'lepas', ingat: 'melepaskan {tokoh}, anak yang mencopet di pasar', dampak: { ryo: -30 }, hasil: 'Ia menghitung uangnya, mengembalikan separuh, lalu lari secepat yang ia bisa.',
        balas: { judul: 'Hakim yang berutang separuh', kisah: 'Bertemu lagi dengan {tokoh}, pencopet kecil yang kini jadi hakim.',
          narasi: '{tokoh} kini hakim termuda di {desa}. Di mejanya ada berkas tentang keluargamu, cukup tebal untuk merusak satu nama. Ia mendorongnya ke arahmu. "Waktu itu aku cuma mengembalikan separuh," katanya.',
          pilihan: [
            { teks: 'Bakar berkasnya bersama-sama', dampak: { curiga: -30, stress: -12, rep: 3 }, hasil: 'Kalian memandangi apinya seperti dua anak yang sedang membolos.' },
            { teks: 'Minta ia menghakimi seperti biasa', dampak: { ryo: -30, rep: 13 }, hasil: 'Dendanya tiga puluh Ryo. Ia menghitungnya dua kali, lalu bilang utang kalian berdua lunas.' },
          ] } },
      { teks: 'Serahkan kepada penjaga', jejak: 'serah', ingat: 'menyerahkan {tokoh}, anak yang mencopet di pasar, kepada penjaga', dampak: { jasa: 1, stress: 2 }, hasil: 'Ia tidak menangis. Ia hanya melihat wajahmu lama sekali, seperti sedang menghafal.',
        balas: { judul: 'Perampok yang sabar', mana: true, kisah: 'Dihadang {tokoh}, pencopet kecil yang tumbuh jadi perampok.',
          narasi: 'Perampok bertopeng menghentikanmu di jalan hutan. Pemimpinnya membuka topeng supaya kamu bisa melihat wajahnya baik-baik. {tokoh} sudah lama menunggu hari ini.',
          pilihan: [
            { teks: 'Cabut senjata', cek: { atribut: 'tempur', sulit: 56 }, sukses: { rep: 8, ryo: 130 }, gagal: { vit: -17, ryo: -120 }, hasil: 'Kamu menang, dan ia tidak terlihat heran. "Dulu juga begitu," katanya.', hasilGagal: 'Mereka mengambil semuanya, lalu mengembalikan sepatumu. "Penjara mengajariku berhitung," katanya.' },
            { teks: 'Minta maaf', cek: { atribut: 'karisma', sulit: 50 }, sukses: { stress: -12, rep: 6 }, gagal: { ryo: -170, stress: 4 }, hasil: 'Ia menunggu kalimat berikutnya, yang biasanya berisi alasan. Kalimat itu tidak datang, dan ia menyuruh anak buahnya minggir.', hasilGagal: '"Terima kasih," katanya sungguh-sungguh, sambil tetap mengambil kantongmu.' },
          ] } },
      { teks: 'Ajak makan, lalu carikan ia pekerjaan', jejak: 'ajak', ingat: 'memberi makan {tokoh}, anak yang mencopet di pasar, lalu mencarikannya pekerjaan', dampak: { ryo: -50, stress: -4 }, hasil: 'Ia makan empat mangkuk. Pemilik kedai menyuruhnya mencuci semuanya, dan besoknya ia datang lagi untuk mencuci.',
        balas: { judul: 'Mangkuk yang tidak dijual', kisah: 'Makan di kedai milik {tokoh}, yang dulu mencopet karena lapar.',
          narasi: 'Kedai terbesar di {desa} kini milik {tokoh}. Di dinding paling depan tergantung satu mangkuk retak yang tidak dijual. Hari ini ia menolak uangmu, lagi.',
          pilihan: [
            { teks: 'Terima, dan makan di sana seumur hidup', dampak: { vitMax: 4, stress: -14 }, hasil: 'Ada meja dengan namamu di bawahnya, ditulis dengan ukiran anak umur tujuh tahun.' },
            { teks: 'Minta ia memberi makan anak jalanan', dampak: { rep: 15, stress: -6 }, hasil: '"Sudah," katanya, dan menunjuk dapur belakang. Ada sebelas anak di sana, semuanya sedang mencuci mangkuk.' },
          ] } },
    ] },

  { id: 'surat', judul: 'Surat untuk nanti', lama: [18, 22], syarat: { fase: 'akademi', umurMin: 7, umurMax: 11 },
    narasi: 'Guru membagikan kertas dan menyuruh setiap murid menulis surat untuk diri sendiri. Semua surat akan dikubur di bawah pohon akademi dan dibuka dua puluh tahun lagi.',
    pilihan: [
      { teks: 'Tulis janji jadi orang hebat', jejak: 'janji', ingat: 'menulis janji jadi orang hebat di surat yang dikubur di akademi', dampak: { karisma: 1 }, hasil: 'Kamu menulisnya besar-besar sampai kertasnya tidak cukup untuk nama.',
        balas: { judul: 'Kotak di bawah pohon', kisah: 'Membaca lagi janji masa kecil yang dikubur di akademi.',
          narasi: 'Pohon akademi ditebang, dan kotak surat itu ikut terangkat. Salah satu suratnya untuk keluargamu, dengan huruf miring-miring: "Waktu kamu baca ini, kamu pasti sudah jadi orang hebat."',
          pilihan: [
            { teks: 'Tertawa, lalu gantung di dinding', dampak: { stress: -16, karisma: 2 }, hasil: 'Setiap tamu membacanya. Setiap tamu tersenyum. Tidak ada yang bertanya apakah janjinya ditepati.' },
            { teks: 'Anggap serius, dan mulai hari ini', dampak: { tempur: 2, teknik: 2, stress: 5 }, hasil: 'Kamu bangun sebelum matahari selama sebulan. Anak kecil itu ternyata atasan yang galak.' },
          ] } },
      { teks: 'Tulis satu pertanyaan: "Kamu bahagia?"', jejak: 'tanya', ingat: 'menulis satu pertanyaan di surat yang dikubur di akademi: "Kamu bahagia?"', dampak: { wawasan: 1 }, hasil: 'Guru membacanya, lalu lama sekali tidak membalik kertas berikutnya.',
        balas: { judul: 'Kotak untuk dicentang', kisah: 'Menjawab pertanyaan masa kecil: apakah kamu bahagia.',
          narasi: 'Kotak surat akademi digali. Surat untuk keluargamu hanya berisi satu baris: "Kamu bahagia?" Di bawahnya ada kotak kecil untuk dicentang.',
          pilihan: [
            { teks: 'Centang', dampak: { stress: -22 }, hasil: 'Garisnya agak bergetar, tetapi centangnya jelas.' },
            { teks: 'Tulis "belum", lalu pulang lebih awal', dampak: { stress: -8, wawasan: 3 }, hasil: 'Di rumah, semua orang heran kamu datang sebelum gelap. Minggu depannya mereka sudah tidak heran.' },
          ] } },
      { teks: 'Selipkan uang jajanmu', jejak: 'uang', ingat: 'menyelipkan uang jajan di surat yang dikubur di akademi', dampak: { ryo: -10 }, hasil: 'Sepuluh keping, dibungkus kertas. Siang itu kamu menonton orang lain makan kue beras.',
        balas: { judul: 'Burung bersayap tiga', kisah: 'Menemukan uang jajan masa kecil yang ternyata salah cetak.',
          narasi: 'Kotak surat akademi digali. Surat untuk keluargamu berisi sepuluh keping uang cetakan lama. Capnya salah: burungnya punya tiga sayap. Di kerumunan, seorang kolektor berhenti bernapas.',
          pilihan: [
            { teks: 'Jual kepada kolektor', dampak: { ryo: 380 }, hasil: 'Ia membayar tanpa menawar, dan berjalan pulang sambil memegang kantongnya dengan dua tangan.' },
            { teks: 'Simpan satu, bagikan sisanya kepada murid', dampak: { rep: 10, stress: -10 }, hasil: 'Sembilan anak membelanjakannya untuk kue beras sore itu juga. Pedagangnya baru sadar seminggu kemudian.' },
          ] } },
    ] },

  { id: 'terjepit', judul: 'Di bawah pohon tumbang', lama: [8, 15], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 16 },
    narasi: 'Di hutan perbatasan, seorang ninja {musuh} terjepit pohon tumbang. Kakinya patah dan senjatanya jauh. "Namaku {tokoh}," katanya, walaupun kamu tidak bertanya.',
    pilihan: [
      { teks: 'Tolong ia sampai ke batas', jejak: 'tolong', ingat: 'menolong {tokoh}, ninja {musuh} yang terjepit pohon di perbatasan', dampak: { vit: -5, stress: -3 }, hasil: 'Kalian berjalan tanpa bicara. Di batas, ia membungkuk, kamu juga, lalu kalian pura-pura tidak pernah bertemu.',
        balas: { judul: 'Busur yang diturunkan', mana: true, kisah: 'Diselamatkan {tokoh} dari {musuh}, yang dulu ditolong di perbatasan.',
          narasi: 'Pasukan {musuh} mengepungmu di celah gunung. Komandannya menatapmu, lalu menurunkan tangan, dan semua busur ikut turun. Itu {tokoh}, dengan langkah yang sedikit pincang.',
          pilihan: [
            { teks: 'Membungkuk, lalu lewat', dampak: { hubMusuh: 10, stress: -10 }, hasil: 'Tidak ada yang bicara. Prajurit paling muda di barisan belakang ikut membungkuk tanpa tahu kenapa.' },
            { teks: 'Ajak ia bicara soal damai', cek: { atribut: 'karisma', sulit: 52 }, sukses: { hubMusuh: 24, rep: 11 }, gagal: { hubMusuh: 4, stress: 6 }, hasil: 'Kalian duduk di atas batang pohon tumbang, dan ia yang lebih dulu tertawa melihatnya.', hasilGagal: '"Aku cuma komandan," katanya sedih. "Tapi hari ini aku komandan."' },
          ] } },
      { teks: 'Tinggalkan', jejak: 'tinggal', ingat: 'meninggalkan {tokoh}, ninja {musuh} yang terjepit pohon di perbatasan', dampak: { stress: 7 }, hasil: 'Ia tidak memanggilmu. Itu yang terus kamu dengar sepanjang jalan pulang.',
        balas: { judul: 'Pengukir berkaki kayu', kisah: 'Bertemu {tokoh}, yang dulu ditinggalkan di bawah pohon tumbang.',
          narasi: 'Pengukir mainan berkaki kayu membuka kios di {desa}, dan semua anak menyukainya. Ia memberimu satu boneka kecil: seorang ninja yang berjalan menjauh. "Namaku {tokoh}," katanya, seperti orang yang pernah mengucapkannya.',
          pilihan: [
            { teks: 'Minta maaf', dampak: { stress: -14, rep: 3 }, hasil: 'Ia berpikir lama, lalu mengambil bonekanya kembali dan memutar kepalanya. Sekarang ninja itu menoleh.' },
            { teks: 'Beli semua mainannya untuk anak-anak desa', dampak: { ryo: -120, rep: 12 }, hasil: 'Ia menghitung uangnya, menutup kios, dan ikut membagikan. Tidak ada yang membahas apa-apa.' },
          ] } },
      { teks: 'Bawa sebagai tawanan', jejak: 'tawan', ingat: 'menawan {tokoh}, ninja {musuh} yang terjepit pohon di perbatasan', dampak: { jasa: 5, rep: 2 }, hasil: 'Dewan menukarnya dengan dua gerobak garam. Ia sempat bertanya apakah menurutmu harganya pantas.',
        balas: { judul: 'Dua gerobak garam', mana: true, kisah: 'Menerima tantangan {tokoh}, yang dulu ditukar dengan dua gerobak garam.',
          narasi: 'Dua gerobak garam berhenti di depan rumahmu, tanpa surat. Di bawah garamnya ada pedang yang patah jadi dua dan sebuah undangan duel dari {tokoh}.',
          pilihan: [
            { teks: 'Datangi duelnya', cek: { atribut: 'tempur', sulit: 58 }, sukses: { rep: 10, tempur: 2 }, gagal: { vit: -16, rep: 2 }, hasil: 'Kamu menang tipis. Ia tertawa sampai batuk, lalu menuntut garamnya dikembalikan.', hasilGagal: 'Kamu kalah. Ia menaruh sejumput garam di lukamu, pelan-pelan, dan bilang sekarang harganya pantas.' },
            { teks: 'Kirim balik, ditambah gerobak ketiga', dampak: { ryo: -90, hubMusuh: 13, stress: -4 }, hasil: 'Sebulan kemudian datang balasannya: satu gerobak ikan. Sepertinya kalian sekarang berteman.' },
          ] } },
    ] },

  { id: 'biji', judul: 'Biji sebesar kacang', lama: [14, 20], syarat: { tempat: 'desa', umurMin: 9 },
    narasi: 'Pengembara tua membayar makan siangnya kepadamu dengan sebutir biji sebesar kacang. "Tumbuhnya lama," katanya, "jadi jangan ditunggu."',
    pilihan: [
      { teks: 'Tanam di halaman rumah', jejak: 'rumah', ingat: 'menanam biji dari pengembara tua di halaman rumah', dampak: { stress: -2 }, hasil: 'Minggu pertama kamu menyiraminya tiap hari. Minggu kedua, hujan yang melakukannya.',
        balas: { judul: 'Pohon yang tidak ada di buku', kisah: 'Memetik buah perak dari biji pemberian pengembara tua.',
          narasi: 'Biji itu kini pohon yang lebih tinggi dari rumahmu. Buahnya cuma satu, berwarna perak. Tabib tertua {desa} berdiri di bawahnya tanpa berkedip.',
          pilihan: [
            { teks: 'Makan sendiri', dampak: { vitMax: 8 }, hasil: 'Rasanya seperti air di pagi yang dingin. Lututmu berhenti berbunyi sejak hari itu.' },
            { teks: 'Berikan kepada tabib', dampak: { rep: 16, jasa: 4 }, hasil: 'Dari satu buah, ia membuat obat untuk tiga puluh orang. Bijinya ia tanam lagi, dan ia tidak menunggunya.' },
          ] } },
      { teks: 'Tanam di makam pahlawan', jejak: 'makam', ingat: 'menanam biji dari pengembara tua di makam pahlawan', dampak: { rep: 2 }, hasil: 'Penjaga makam melihatmu dan tidak melarang. Ia meminjamkan cangkulnya.',
        balas: { judul: 'Bunga di antara nisan', kisah: 'Melihat makam pahlawan tertutup bunga perak yang dulu ditanam sebagai sebutir biji.',
          narasi: 'Seluruh makam pahlawan {desa} tertutup bunga perak dalam satu malam. Keluarga dari tiga desa datang untuk melihat, dan untuk sekali ini mereka berdiri berdampingan.',
          pilihan: [
            { teks: 'Bacakan semua nama di nisan', dampak: { karisma: 3, hubSemua: 7 }, hasil: 'Butuh waktu sampai malam. Orang mulai menambahkan nama yang tidak ada di sana, dan kamu membacakannya juga.' },
            { teks: 'Berdiri diam bersama mereka', dampak: { stress: -22, hubSemua: 4 }, hasil: 'Tidak ada pidato. Beberapa orang bertukar bekal, dan seorang anak tertidur di pundak orang asing.' },
          ] } },
      { teks: 'Jual kepada pedagang', jejak: 'jual', ingat: 'menjual biji dari pengembara tua kepada pedagang', dampak: { ryo: 60 }, hasil: 'Pedagang itu menimbangnya, menggigitnya, lalu membelinya karena giginya sakit.',
        balas: { judul: 'Harga sebutir biji', mana: true, kisah: 'Bertemu pedagang yang jadi kaya dari sebutir biji.',
          narasi: 'Pedagang yang dulu membeli biji itu kini tinggal di rumah tiga lantai, semuanya dari hasil satu pohon. Ia mencari keluargamu untuk berterima kasih. Atau untuk mengejek. Kamu belum yakin.',
          pilihan: [
            { teks: 'Terima hadiahnya', dampak: { ryo: 260, stress: 3 }, hasil: 'Kantongnya berat. Senyumnya juga.' },
            { teks: 'Minta satu biji saja', dampak: { vitMax: 3, wawasan: 2 }, hasil: 'Ia memberimu dua. "Yang satu ditanam," katanya. "Yang satu untuk diceritakan."' },
          ] } },
    ] },

  { id: 'patroli', judul: 'Percakapan di balik dinding', lama: [8, 14], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 18 },
    narasi: 'Di balik dinding kedai, kamu mendengar anggota dewan bernama {tokoh} menjual jadwal patroli kepada orang {musuh}. Ia keluar, melihatmu, dan tersenyum seolah kalian berteman.',
    pilihan: [
      { teks: 'Laporkan', jejak: 'lapor', ingat: 'melaporkan {tokoh}, anggota dewan yang menjual jadwal patroli', dampak: { rep: 4, jasa: 3 }, hasil: 'Ia diusir dari {desa} tanpa keributan. Di gerbang ia membungkuk ke arah jendelamu.',
        balas: { judul: 'Surat dari orang terusir', kisah: 'Mendapat peringatan serangan dari {tokoh}, orang yang dulu dilaporkan.',
          narasi: '{tokoh}, yang dulu diusir dari dewan, kini penasihat {musuh}. Suratnya pendek: pasukan akan menyerang lewat jalur lama, besok malam. Ia tidak menjelaskan kenapa ia memberitahumu.',
          pilihan: [
            { teks: 'Percaya, dan pindahkan penjagaan', cek: { atribut: 'wawasan', sulit: 52 }, sukses: { rep: 15, jasa: 8 }, gagal: { rep: -6, stress: 8 }, hasil: 'Mereka datang lewat jalur lama dan menemukan semua lampu menyala.', hasilGagal: 'Malam itu sepi. Surat berikutnya berisi dua kata: "Sekarang impas."' },
            { teks: 'Bakar suratnya', dampak: { vit: -9, rep: 3, stress: 5 }, hasil: 'Serangannya kecil, dan memang lewat jalur lama. Kamu menghabiskan malam memadamkan api.' },
          ] } },
      { teks: 'Minta bayaran untuk diam', jejak: 'peras', ingat: 'menerima uang tutup mulut dari {tokoh}, anggota dewan yang menjual jadwal patroli', dampak: { ryo: 180, stress: 4 }, hasil: 'Ia membayar tanpa menawar. Orang yang tidak menawar biasanya sedang mencatat.',
        balas: { judul: 'Halaman yang tepat', kisah: 'Ditagih oleh catatan {tokoh} soal uang tutup mulut.',
          narasi: '{tokoh} akhirnya tertangkap. Di rumahnya ada buku kecil berisi semua keluarga yang pernah menerima uangnya. Penyelidik meletakkannya di depanmu, terbuka di halaman yang tepat.',
          pilihan: [
            { teks: 'Kembalikan dua kali lipat', dampak: { ryo: -360, stress: -8, rep: 3 }, hasil: 'Penyelidik menulis kuitansi dengan tulisan yang sangat rapi. Ia tampak kecewa karena semuanya jadi mudah.' },
            { teks: 'Robek halamannya saat ia menoleh', cek: { atribut: 'intrik', sulit: 54 }, sukses: { intrik: 3, stress: 4 }, gagal: { curiga: 28, rep: -9 }, hasil: 'Kertasnya kamu telan bersama teh. Penyelidik bertanya apakah tehnya enak.', hasilGagal: 'Ternyata ada dua salinan. Tentu saja ada dua salinan.' },
            { teks: 'Akui semuanya', dampak: { rep: -8, stress: -14, curiga: 6 }, hasil: 'Ia menutup bukunya. "Dari tiga puluh keluarga," katanya, "baru satu yang begini."' },
          ] } },
      { teks: 'Temui ia, minta berhenti', jejak: 'tegur', ingat: 'meminta {tokoh}, anggota dewan yang menjual jadwal patroli, untuk berhenti', dampak: { stress: 4, karisma: 1 }, hasil: '"Anakku sakit," katanya pelan. "Tabibnya hanya ada di {musuh}." Besoknya jadwal patroli diganti tanpa alasan yang jelas.',
        balas: { judul: 'Anak yang sembuh', kisah: 'Didatangi anak {tokoh}, yang sembuh dan jadi tabib.',
          narasi: 'Seorang tabib muda dari {musuh} mengetuk pintumu. Ia anak {tokoh}, dan ia sembuh. "Di rumah kami sering diceritakan," katanya, "ada satu keluarga yang memilih mengetuk pintu dulu."',
          pilihan: [
            { teks: 'Minta ia membuka klinik di {desa}', dampak: { rep: 11, vitMax: 4 }, hasil: 'Pasien pertamanya kamu, karena punggungmu sakit membantu memindahkan mejanya.' },
            { teks: 'Minta ia mengajarimu', dampak: { wawasan: 4, teknik: 2 }, hasil: 'Ia guru yang sabar. Kamu belajar bahwa sebagian besar pengobatan adalah menunggu dengan benar.' },
          ] } },
    ] },

  { id: 'lukisan', judul: 'Pelukis di tepi jalan', lama: [13, 20], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 13 },
    narasi: 'Pelukis jalanan bernama {tokoh} menawarkan melukis wajahmu. Gratis, katanya, asal kamu yang menentukan apa yang kamu pegang di lukisan itu.',
    pilihan: [
      { teks: 'Pedang', jejak: 'pedang', ingat: 'dilukis {tokoh} sambil memegang pedang', dampak: { tempur: 1 }, hasil: 'Di lukisan itu kamu terlihat lebih berani daripada yang kamu rasakan.',
        balas: { judul: 'Wajah di selebaran', kisah: 'Melihat lukisan {tokoh} dipakai untuk mengajak anak muda berperang.',
          narasi: 'Lukisan {tokoh} kini digantung di balai dan dicetak di selebaran perekrutan. Anak-anak muda {desa} berbaris mendaftar perang sambil meniru posenya.',
          pilihan: [
            { teks: 'Minta lukisannya diturunkan', dampak: { stress: -10, hubSemua: 5, rep: -2 }, hasil: 'Di dinding tersisa bekas persegi yang lebih terang. Anehnya, orang lebih lama memandangi bekas itu.' },
            { teks: 'Bicara kepada barisan itu', cek: { atribut: 'karisma', sulit: 50 }, sukses: { karisma: 3, rep: 10, jasa: 4 }, gagal: { rep: -3, stress: 7 }, hasil: 'Kamu menceritakan beratnya pedang itu, bukan kilaunya. Separuh barisan pulang, dan separuhnya lagi berlatih lebih sungguh-sungguh.', hasilGagal: 'Mereka bersorak di bagian yang salah.' },
          ] } },
      { teks: 'Setangkai bunga', jejak: 'bunga', ingat: 'dilukis {tokoh} sambil memegang bunga', dampak: { stress: -4 }, hasil: 'Bunganya layu sebelum lukisannya selesai. Ia melukisnya segar.',
        balas: { judul: 'Lukisan yang dicuri tiga kali', kisah: 'Menemukan bahwa lukisan {tokoh} sudah dicuri tiga kali.',
          narasi: 'Lukisan bunga karya {tokoh} itu sudah dicuri tiga kali. Kali ini pencurinya ninja {musuh}, dan ia sengaja tertangkap. Ia hanya ingin tahu apakah orang di lukisan itu benar-benar pernah ada.',
          pilihan: [
            { teks: 'Berikan lukisannya', dampak: { hubMusuh: 15, stress: -8 }, hasil: 'Ia menggulungnya seperti menggulung selimut bayi. Tidak ada yang mencurinya lagi.' },
            { teks: 'Lelang lukisannya', dampak: { ryo: 420, stress: 3 }, hasil: 'Harganya naik setiap kali kata "dicuri" disebut. Pencurinya ikut menawar, dan kalah.' },
          ] } },
      { teks: 'Tidak memegang apa-apa', jejak: 'kosong', ingat: 'dilukis {tokoh} dengan tangan kosong', dampak: { wawasan: 1 }, hasil: '"Akhirnya," gumamnya, "ada yang jujur."',
        balas: { judul: 'Lukisan yang diselesaikan', kisah: 'Mewarisi lukisan terakhir {tokoh}.',
          narasi: '{tokoh} sudah wafat dan mewariskan satu lukisan kepada keluargamu. Di tangan yang dulu kosong itu, ia menambahkan tangan lain yang menggenggamnya. Wajah pemilik tangan itu tidak ia lukis.',
          pilihan: [
            { teks: 'Gantung di kamar', dampak: { stress: -20, vitMax: 2 }, hasil: 'Setiap orang di rumah yakin itu tangannya sendiri, dan tidak ada yang mau mengalah.' },
            { teks: 'Sumbangkan ke akademi', dampak: { rep: 11, wawasan: 2 }, hasil: 'Murid baru sekarang menyentuh bingkainya sebelum ujian. Guru pura-pura tidak tahu.' },
          ] } },
    ] },

  { id: 'jembatan', judul: 'Simpul yang salah', lama: [9, 16], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 14 },
    narasi: 'Laporan misi menyebut jembatan itu putus karena kelalaian {tokoh}, rekrut baru dari regu lain. Kamu tahu siapa yang salah mengikat talinya. Kamu.',
    pilihan: [
      { teks: 'Akui di depan dewan', jejak: 'akui', ingat: 'mengakui simpul yang salah di jembatan, supaya {tokoh} tidak dihukum', dampak: { rep: -3, jasa: -3, stress: -4 }, hasil: 'Dewan mencatat kesalahanmu dan kejujuranmu di halaman yang sama.',
        balas: { judul: 'Tangan yang terangkat', kisah: 'Dicalonkan oleh {tokoh}, yang dulu diselamatkan dari hukuman.',
          narasi: 'Dewan mencari nama untuk memimpin pengawalan paling bergengsi tahun ini. {tokoh}, kini kapten paling disegani di {desa}, mengangkat tangan dan menyebut namamu.',
          pilihan: [
            { teks: 'Terima', dampak: { ryo: 260, jasa: 8, stress: 4 }, hasil: 'Sepanjang jalan kamu memeriksa setiap simpul dua kali. {tokoh} memeriksanya tiga kali, sambil tersenyum.' },
            { teks: 'Serahkan kepada rekrut paling baru', dampak: { rep: 15, stress: -6 }, hasil: 'Rekrut itu pucat selama seminggu. {tokoh} menepuk pundaknya dan menceritakan sebuah jembatan.' },
          ] } },
      { teks: 'Diam', jejak: 'diam', ingat: 'membiarkan {tokoh} dihukum karena simpul yang bukan salahnya', dampak: { stress: 9 }, hasil: 'Ia dipindah ke gudang. Setiap kali kamu mengambil perban, ia yang mencatat namamu.',
        balas: { judul: 'Potongan tali di laci', kisah: 'Berhadapan dengan {tokoh} soal simpul di jembatan.',
          narasi: '{tokoh} kini memegang kunci seluruh gudang {desa}. Di laci mejanya ada potongan tali dari jembatan itu, dengan simpul khas keluargamu. Ia meletakkannya di meja, lalu menunggu.',
          pilihan: [
            { teks: 'Akui di depan dewan, sekarang juga', dampak: { rep: -5, stress: -24 }, hasil: 'Terlambat bertahun-tahun, tetapi namanya dibersihkan. Ia menyimpan lagi talinya. "Untuk mengikat yang lain," katanya.' },
            { teks: 'Tawarkan uang', dampak: { ryo: -200, stress: 6 }, hasil: 'Ia menerimanya, lalu menyerahkannya ke gudang sebagai sumbangan atas namamu. Di kuitansinya tertulis satu kata: tali.' },
          ] } },
      { teks: 'Diam, tetapi bantu ia diam-diam', jejak: 'bantu', ingat: 'diam-diam membantu {tokoh}, yang dihukum karena simpul yang bukan salahnya', dampak: { ryo: -60, stress: 4 }, hasil: 'Ia menemukan upah tambahan di kantongnya tiap bulan, dan mengira {desa} ini desa yang murah hati.',
        balas: { judul: 'Desa yang tidak pernah lupa', kisah: 'Mendengar pidato {tokoh} tentang bantuan yang tidak pernah ia tahu asalnya.',
          narasi: '{tokoh} mendirikan rumah singgah untuk ninja muda. Dalam pidatonya, ia berterima kasih kepada desa yang tidak pernah melupakan satu orang pun. Lalu matanya berhenti di kamu.',
          pilihan: [
            { teks: 'Ceritakan yang sebenarnya', cek: { atribut: 'karisma', sulit: 46 }, sukses: { stress: -20, rep: 9 }, gagal: { stress: -8, rep: -5 }, hasil: 'Ia mendengarkan sampai selesai. "Simpulnya," katanya akhirnya, "memang jelek sekali."', hasilGagal: 'Ia berjalan pergi di tengah kalimatmu. Tetapi rumah singgah itu tetap buka, dan namamu tetap ada di daftar tamu.' },
            { teks: 'Bertepuk tangan paling keras', dampak: { rep: 4, stress: 5, ryo: 60 }, hasil: 'Rumah singgah itu punya satu kamar yang selalu kosong, atas nama keluargamu. Ia tidak pernah menjelaskan kenapa.' },
          ] } },
    ] },

  { id: 'keranjang', judul: 'Keranjang di depan pondok', lama: [15, 20], syarat: { tempat: 'lembah', umurMin: 16 },
    narasi: 'Di depan pondokmu ada bayi dalam keranjang, dan secarik kertas: "Kamu satu-satunya yang tidak akan bertanya." Nama bayi itu {tokoh}.',
    pilihan: [
      { teks: 'Carikan ia keluarga di kota dagang', jejak: 'keluarga', ingat: 'mencarikan keluarga untuk {tokoh}, bayi yang ditinggalkan di depan pondok', dampak: { ryo: -60, stress: -4 }, hasil: 'Penjual lampion dan istrinya sudah lama menyiapkan satu kamar kosong. Mereka tidak bertanya apa-apa.',
        balas: { judul: 'Pertanyaan dari tiga desa jauhnya', mana: true, kisah: 'Bertemu {tokoh}, bayi yang dulu ditinggalkan dalam keranjang.',
          narasi: 'Anak muda bernama {tokoh} berjalan melewati tiga desa untuk menemuimu. Ia membawa keranjang tua, satu lampion, dan satu pertanyaan: siapa yang menulis surat itu.',
          pilihan: [
            { teks: 'Ceritakan semua yang kamu tahu', dampak: { stress: -14, wawasan: 2, rep: 4 }, hasil: 'Ceritanya pendek sekali. Ia mengangguk seperti orang yang akhirnya boleh meletakkan barang berat, lalu memberimu lampionnya.' },
            { teks: 'Bilang ibunya menangis waktu pergi', dampak: { karisma: 2, stress: 4 }, hasil: 'Kamu tidak pernah melihat ibunya. Ia tahu itu. Ia tetap berterima kasih.' },
          ] } },
      { teks: 'Antar ke kuil pegunungan', jejak: 'kuil', ingat: 'mengantar {tokoh}, bayi yang ditinggalkan di depan pondok, ke kuil pegunungan', dampak: { vit: -5, stress: -4 }, hasil: 'Dua hari mendaki, dan ia tidak menangis sekali pun. Ia menangis waktu kamu pulang.',
        balas: { judul: 'Pintu yang selalu terbuka', mana: true, kisah: 'Disambut {tokoh}, bayi dalam keranjang yang kini memimpin kuil.',
          narasi: 'Kepala kuil pegunungan yang sekarang adalah yang termuda sepanjang sejarah. Namanya {tokoh}. Kuilnya menolak tentara dan pemburu dari desa mana pun, tetapi pintunya terbuka untuk keluargamu.',
          pilihan: [
            { teks: 'Beristirahat di sana semusim', dampak: { vit: 35, stress: -25 }, hasil: 'Tidak ada yang memanggilmu selama tiga bulan. Butuh satu bulan untuk berhenti menunggunya.' },
            { teks: 'Belajar dari para biksu', dampak: { wawasan: 4, teknik: 2 }, hasil: 'Pelajaran pertama adalah menyapu. Pelajaran terakhir juga, tetapi waktu itu kamu sudah mengerti.' },
          ] } },
      { teks: 'Serahkan kepada sindikat', jejak: 'sindikat', ingat: 'menyerahkan {tokoh}, bayi yang ditinggalkan di depan pondok, kepada sindikat', dampak: { ryo: 80, stress: 9 }, hasil: 'Mereka menimbangnya seperti menimbang beras, lalu mengangguk.',
        balas: { judul: 'Tamu di dapur', mana: true, kisah: 'Didatangi {tokoh}, bayi yang dulu diserahkan kepada sindikat.',
          narasi: 'Pembunuh sindikat yang paling ditakuti sudah duduk di dapurmu waktu kamu pulang. Ia memutar-mutar sebuah keranjang bayi di tangannya. "{tokoh}," katanya, memperkenalkan diri.',
          pilihan: [
            { teks: 'Tawarkan makan, lalu minta maaf', cek: { atribut: 'karisma', sulit: 54 }, sukses: { stress: -8, karisma: 2 }, gagal: { vit: -18 }, hasil: 'Ia makan pelan-pelan, mencuci mangkuknya, dan meninggalkan keranjang itu di meja. Ia tidak pernah kembali.', hasilGagal: 'Ia menghabiskan makanannya dulu. Itu yang paling sopan dari malam itu.' },
            { teks: 'Serang lebih dulu', cek: { atribut: 'tempur', sulit: 60 }, sukses: { ryo: 200, stress: 12, tempur: 1 }, gagal: { vit: -20 }, hasil: 'Kamu lebih cepat setengah detik. Keranjangnya menggelinding sampai ke pintu.', hasilGagal: '"Kupikir juga begitu," katanya, hampir kecewa, dan membiarkanmu hidup.' },
          ] } },
    ] },

  { id: 'ramalan', judul: 'Peramal di festival', lama: [7, 16], syarat: { tempat: 'desa', umurMin: 9 },
    narasi: 'Peramal tua di festival memegang tanganmu dan langsung berhenti tersenyum. "Air," katanya. "Hati-hati dengan air." Lalu ia meminta bayaran.',
    pilihan: [
      { teks: 'Percaya, dan belajar berenang', jejak: 'percaya', ingat: 'percaya ramalan soal air, lalu belajar berenang', dampak: { tempur: 1, vit: 3 }, hasil: 'Seluruh musim panas itu telingamu kemasukan air. Teman-temanmu menertawakanmu dari tepi.',
        balas: { judul: 'Malam bendungan jebol', kisah: 'Menolong orang saat bendungan jebol, berkat sebuah ramalan.',
          narasi: 'Bendungan di atas {desa} jebol tengah malam. Air datang dengan suara seperti pasar, dan dari atap seberang terdengar anak-anak berteriak. Di keluargamu semua orang bisa berenang.',
          pilihan: [
            { teks: 'Berenang ke atap itu', dampak: { rep: 18, vit: -6 }, hasil: 'Empat kali bolak-balik, empat anak. Yang terakhir bertanya apakah boleh sekali lagi.' },
            { teks: 'Ikat perahu dan jemput sebanyak mungkin', cek: { atribut: 'wawasan', sulit: 44 }, sukses: { rep: 13, jasa: 5, wawasan: 1 }, gagal: { rep: 5, vit: -8 }, hasil: 'Dua puluh tiga orang, seekor kambing, dan satu lemari yang pemiliknya menolak pergi tanpanya.', hasilGagal: 'Perahunya terbalik di belokan kedua. Kalian semua selamat, basah, dan saling menyalahkan.' },
          ] } },
      { teks: 'Tertawa, lalu pergi tanpa membayar', jejak: 'tawa', ingat: 'menertawakan ramalan soal air', dampak: { stress: -4 }, hasil: 'Di belakangmu ia tidak marah. Ia hanya bertanya kepada orang berikutnya apakah bisa berenang.',
        balas: { judul: 'Air setinggi lutut', kisah: 'Selamat dari banjir besar yang pernah diramalkan.',
          narasi: 'Bendungan di atas {desa} jebol tengah malam. Air sudah setinggi lutut waktu kamu bangun, dan ramalan lama itu tidak lucu lagi.',
          pilihan: [
            { teks: 'Berpegangan pada pintu, tolong siapa pun yang lewat', dampak: { vit: -14, rep: 11 }, hasil: 'Enam orang muat di satu pintu kalau tidak ada yang bernapas terlalu dalam.' },
            { teks: 'Naik ke atap dan tunggu pagi', dampak: { stress: 11, rep: -2 }, hasil: 'Dari atas, semuanya terdengar jelas. Itu bagian yang tidak diramalkan.' },
          ] } },
      { teks: 'Tanya kepada siapa lagi ia bilang begitu', jejak: 'tanya', ingat: 'bertanya kenapa peramal itu menyebut air kepada semua orang', dampak: { wawasan: 1, rep: 1 }, hasil: '"Kepada semua orang," katanya. "Aku dulu tukang bendungan." Kamu mengantarnya ke balai malam itu juga.',
        balas: { judul: 'Hujan seratus tahun', kisah: 'Melihat bendungan bertahan karena satu pertanyaan kepada peramal.',
          narasi: 'Gara-gara satu pertanyaan kepada peramal, bendungan di atas {desa} dulu diperiksa dan diperkuat. Malam ini turun hujan terbesar dalam seratus tahun, dan bendungannya hanya mengeluh sedikit.',
          pilihan: [
            { teks: 'Cari peramal itu untuk berterima kasih', dampak: { ryo: -40, stress: -16, rep: 6 }, hasil: 'Ia sudah pindah ke desa lain dan sekarang meramal soal angin. Kamu titipkan uang untuk atap-atap di sana.' },
            { teks: 'Ceritakan kisahnya kepada dewan', dampak: { rep: 14, jasa: 5 }, hasil: 'Dewan membuat jabatan baru: Peramal Bangunan. Pelamarnya sudah dua belas.' },
          ] } },
    ] },

  { id: 'tangga', judul: 'Tangga belakang akademi', lama: [13, 22], syarat: { fase: 'akademi', umurMin: 7, umurMax: 11 },
    narasi: 'Anak paling lemah di kelas, {tokoh}, selalu makan siang sendirian di tangga belakang. Hari ini kotak makannya kosong, dan ia tetap membukanya supaya terlihat makan.',
    pilihan: [
      { teks: 'Bagi makan siangmu', jejak: 'bagi', ingat: 'membagi makan siang dengan {tokoh}, anak yang selalu sendirian di akademi', dampak: { karisma: 1, stress: -4 }, hasil: 'Ia mengunyah pelan sekali, supaya jam istirahatnya terasa lebih panjang.',
        balas: { judul: 'Tokoh utama', kisah: 'Jadi tokoh dalam buku {tokoh}, teman makan siang di akademi.',
          narasi: '{tokoh} kini penulis cerita paling terkenal di tiga desa. Buku barunya tentang dua anak di sebuah tangga dan satu kotak makan. Semua orang ingin tahu siapa anak yang satunya.',
          pilihan: [
            { teks: 'Akui bahwa itu keluargamu', dampak: { rep: 16, ryo: 90 }, hasil: 'Selama sebulan orang asing mengajakmu makan siang. Kamu tidak bisa menolak satu pun tanpa merusak ceritanya.' },
            { teks: 'Simpan jadi rahasia kalian', dampak: { stress: -20, wawasan: 2 }, hasil: 'Di cetakan kedua ada halaman persembahan baru. Isinya gambar kotak makan, tanpa nama.' },
          ] } },
      { teks: 'Ajak berlatih bersama', jejak: 'latih', ingat: 'mengajak {tokoh}, anak terlemah di kelas, berlatih bersama', dampak: { tempur: 1 }, hasil: 'Ia jatuh empat belas kali. Kamu menghitungnya. Ia juga.',
        balas: { judul: 'Jatuh kelima belas', kisah: 'Dilatih {tokoh}, yang dulu anak terlemah di kelas.',
          narasi: 'Pelatih pasukan inti {desa} memanggilmu ke lapangan. Itu {tokoh}, dan bahunya kini dua kali lebar bahumu. "Empat belas," katanya, sambil melempar pedang kayu kepadamu. "Sekarang giliran kalian."',
          pilihan: [
            { teks: 'Berlatih sampai malam', dampak: { tempur: 4, vit: -6 }, hasil: 'Di jatuh yang kelima belas, ia mengulurkan tangan. Itu ternyata yang ia tunggu selama ini.' },
            { teks: 'Minta ia melatih seluruh regumu', dampak: { trustRegu: 14, teknik: 1, tempur: 1 }, hasil: 'Regumu pulang merangkak dan sangat akrab. Penderitaan bersama memang cepat.' },
          ] } },
      { teks: 'Ikut tertawa bersama yang lain', jejak: 'tertawa', ingat: 'ikut menertawakan {tokoh}, anak yang selalu sendirian di akademi', dampak: { stress: 4 }, hasil: 'Ia menutup kotaknya dengan rapi. Besoknya ia makan di tempat lain, dan kamu tidak pernah tahu di mana.',
        balas: { judul: 'Petugas pajak yang teliti', kisah: 'Diperiksa tiga kali oleh {tokoh}, teman sekelas yang dulu ditertawakan.',
          narasi: 'Petugas pajak yang baru sangat teliti. Dalam sebulan ia memeriksa rumahmu tiga kali, dan selalu makan siang sendirian di tanggamu. Namanya {tokoh}.',
          pilihan: [
            { teks: 'Duduk di sebelahnya, bagi makananmu', dampak: { stress: -14, karisma: 2 }, hasil: 'Ia mengunyah lama tanpa bicara. "Terlambat," katanya, lalu mengambil potongan kedua.' },
            { teks: 'Bayar saja pajaknya', dampak: { ryo: -210 }, hasil: 'Jumlahnya tepat sampai keping terakhir. Ia tidak curang satu Ryo pun, dan entah kenapa itu lebih buruk.' },
          ] } },
    ] },

  { id: 'kotak', judul: 'Kotak besi di bawah lantai', lama: [14, 24], syarat: { tempat: 'desa', fase: 'aktif', umurMin: 42 },
    narasi: 'Kamu sudah tidak muda lagi. Hari ini kamu membuka papan lantai, menyiapkan sebuah kotak besi, dan memikirkan apa yang pantas ditemukan di dalamnya suatu hari nanti.',
    pilihan: [
      { teks: 'Uang', jejak: 'uang', ingat: 'mengubur kotak besi berisi uang di bawah lantai rumah', dampak: { ryo: -150 }, hasil: 'Kamu memaku papannya kembali. Hanya paku keempat yang agak miring.',
        balas: { judul: 'Paku yang miring', kisah: 'Menemukan kotak besi berisi uang di bawah lantai rumah.',
          narasi: 'Papan lantai rumahmu lapuk di sekitar satu paku yang miring. Di bawahnya ada kotak besi berisi uang, dibungkus kain yang masih berbau kayu.',
          pilihan: [
            { teks: 'Pakai untuk keluarga', dampak: { ryo: 320, stress: -5 }, hasil: 'Atap baru, sumur baru, dan satu makan malam yang tidak ada yang mau menyelesaikannya.' },
            { teks: 'Tambahi, lalu kubur lagi', tanam: true, dampak: { ryo: -150, stress: -6 }, hasil: 'Kamu sengaja memaku paku keempat agak miring.' },
          ] } },
      { teks: 'Surat', jejak: 'surat', ingat: 'mengubur kotak besi berisi surat di bawah lantai rumah', dampak: { stress: -6 }, hasil: 'Suratnya kamu tulis ulang enam kali. Yang akhirnya masuk adalah yang pertama.',
        balas: { judul: 'Surat di bawah lantai', kisah: 'Menemukan surat lama di bawah lantai rumah.',
          narasi: 'Di bawah lantai rumah ada kotak besi berisi surat untuk siapa pun yang menemukannya. Separuhnya nasihat. Separuhnya lagi permintaan maaf atas nasihat itu.',
          pilihan: [
            { teks: 'Bacakan di meja makan', dampak: { stress: -20, karisma: 2 }, hasil: 'Di paragraf ketiga semua orang tertawa. Di paragraf keempat tidak ada yang tertawa, dan tidak ada yang pergi.' },
            { teks: 'Tulis balasannya, lalu kubur lagi', tanam: true, dampak: { wawasan: 3, stress: -6 }, hasil: 'Kotaknya sekarang berisi dua surat yang saling bicara tanpa pernah bertemu.' },
          ] } },
      { teks: 'Senjata', jejak: 'senjata', ingat: 'mengubur kotak besi berisi senjata di bawah lantai rumah', dampak: { stress: 3, tempur: 1 }, hasil: 'Kamu berharap tidak ada yang perlu membukanya. Kamu tetap mengasahnya dulu.',
        balas: { judul: 'Papan yang salah', kisah: 'Menemukan senjata yang dikubur di bawah lantai, tepat pada malam yang tepat.',
          narasi: 'Pencuri masuk ke rumahmu tengah malam. Ia menginjak papan yang salah, jatuh sampai pinggang, dan di sebelahnya terbuka kotak besi berisi senjata keluargamu.',
          pilihan: [
            { teks: 'Ambil senjatanya dan hadapi', cek: { atribut: 'tempur', sulit: 44 }, sukses: { tempur: 3, rep: 5 }, gagal: { vit: -11, stress: 4 }, hasil: 'Bilahnya masih setajam hari ia dikubur. Pencurinya minta tolong ditarik keluar dulu.', hasilGagal: 'Ia lebih dulu meraih gagangnya. Lantainya yang menyelamatkanmu, untuk kedua kali.' },
            { teks: 'Buatkan ia teh', cek: { atribut: 'karisma', sulit: 48 }, sukses: { stress: -10, rep: 7 }, gagal: { ryo: -110 }, hasil: 'Ia memperbaiki lantainya sebelum pulang. Pekerjaannya rapi sekali.', hasilGagal: 'Tehnya ia habiskan, dan tekonya ia bawa.' },
          ] } },
    ] },
];
