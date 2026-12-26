// Tutorial akademi: satu hal baru tiap tahun. aksi: tombol yang menyelesaikan tugasnya. tuju: tempat yang disorot di layar.
export const PELAJARAN = {
  6: { judul: 'Tiga aksi, satu tahun', teks: 'Tiap tahun kamu punya 3 aksi. Ketuk <b>Akademi</b> di peta dan pilih satu pelajaran.', tugas: 'Latihan satu kali', aksi: ['latih'], tuju: 'akademi', beres: 'Pakai sisa aksimu untuk apa saja, lalu tekan <b>Tahun berikutnya</b>.' },
  7: { judul: 'Cari teman', teks: 'Buka <b>Kedai</b> dan ajak seorang anak bermain. Trust menunjukkan seberapa ia percaya padamu, dan sahabat kecil bisa jadi rekan regumu nanti.', tugas: 'Ajak seorang anak bermain', aksi: ['main'], tuju: 'kedai', beres: 'Teman yang percaya padamu akan menolongmu saat misi berubah gawat.' },
  8: { judul: 'Jaga kepala tetap dingin', teks: 'Latihan menaikkan Stress, dan di angka 100 kamu ambruk. Buka <b>Rumah</b> untuk menurunkannya.', tugas: 'Istirahat satu kali', aksi: ['istirahat'], tuju: 'rumah', beres: 'Perhatikan bilah Stress. Kalau berubah merah, sudah waktunya istirahat.' },
  9: { judul: 'Duel pertama', teks: 'Serang mengalahkan Tipu. Tipu mengalahkan Bertahan. Bertahan mengalahkan Serang. Gerak tubuh lawan memberi petunjuk, tetapi tidak selalu benar.', tugas: 'Coba latihan berpasangan', aksi: [], tombol: ['latihanduel', 'Masuk ke lingkaran'], beres: 'Duel sungguhan memakai aturan yang sama, hanya taruhannya lebih besar. Aturannya selalu tertulis di tombol.' },
  10: { judul: 'Dunia di luar gerbang', teks: 'Ketuk <b>Dunia</b> di atas peta, lalu ketuk salah satu desa. Hubungan antardesa berubah sendiri, dan perang ikut memengaruhi misi serta keluargamu.', tugas: 'Lihat satu desa', aksi: ['info'], tuju: 'dunia', beres: 'Kekuatan desa lain masih rahasia. Nanti kamu bisa mencari kabarnya di Kedai.' },
  11: { judul: 'Siapa kamu nanti', teks: 'Tahun depan kamu lulus. Atribut terkuatmu <b>{kuat}</b>, jadi misi yang mengandalkannya akan lebih mudah. Buka <b>Profil dan keluarga</b> untuk melihat sifatmu.', tugas: 'Buka profilmu', aksi: ['profil'], tuju: 'profil', beres: 'Ingat satu aturan keras: hanya anak kandung yang bisa meneruskan permainan setelah kamu wafat.' },
  12: { judul: 'Misi pertama', teks: 'Kamu sekarang Genin dan punya regu. Mulai sekarang satu giliran berarti satu musim. Buka <b>Markas Misi</b> dan ambil misi yang peluang suksesnya tinggi.', tugas: 'Jalankan satu misi', aksi: ['misi'], tuju: 'markas', beres: 'Itu dasar-dasarnya. Petunjuk singkat akan muncul saat kamu pertama kali membuka tempat baru.' },
};
// Petunjuk yang hanya muncul sekali, saat sebuah layar pertama kali dibuka.
export const PETUNJUK = {
  lapangan: 'Fokus ke satu atau dua atribut. Berlatih bersama rekan regu lebih cepat dan menaikkan Trust.',
  markas: 'Bilah warna menunjukkan peluang: hijau berhasil, kuning gagal tetapi selamat, merah bencana. Misi Rank B ke atas dimainkan dalam tiga babak.',
  balai: 'Di sini kamu meracik jurus sendiri. Pilih fungsi yang cocok dengan misi yang sering kamu ambil. Kamu bisa menguasai lima jurus.',
  kedai: 'Tempat menjaga Trust regu, mencari kabar desa lain, dan mulai usia 18, mencari pasangan. Tanpa anak, permainan berakhir saat kamu wafat.',
  klinik: 'Vitalitas di bawah 30 membuat misi jauh lebih berbahaya. Berobat sebelum itu.',
  gang: 'Kontrak di sini membayar mahal, tetapi tiap kontrak menaikkan Kecurigaan. Di 100 kamu ditangkap dan disidang. Beri jeda beberapa musim di antara kontrak.',
  dewan: 'Dukungan adalah kunci semua jabatan. Kumpulkan pelan-pelan sejak Chunin, karena syarat jabatan butuh waktu bertahun-tahun.',
  sindikat: 'Ketua Sindikat memimpin seluruh lembah. Kursinya direbut lewat duel yang bisa mematikan.',
  gerbang: 'Jalan pulang bagi buronan. Peluang diampuni naik seiring waktu, atau saat pemimpin desa berganti.',
  rumah: 'Istirahat, waktu bersama keluarga, dan pusaka ada di sini. Mulai usia 3, anakmu bisa kamu temani dan didik.',
  anak: 'Cara mendidik menentukan atribut dan sifat anak. Sifat pertama tumbuh di usia 10, yang kedua di usia 16. Anak yang dekat denganmu jadi pewaris yang lebih siap.',
  pusaka: 'Pusaka turun ke pewaris. Yang dipakai tiga generasi menjadi legenda dengan bonus dua kali lipat.',
  murid: 'Latihan keras memberi hasil cepat tetapi mengikis kesetiaan. Murid yang tidak setia bisa berkhianat setelah dewasa.',
  babak: 'Babak pertama dan kedua menggeser Situasi. Babak ketiga menentukan berhasil atau tidak. Kalau Situasi buruk, mundur selalu boleh.',
  duel: 'Serang mengalahkan Tipu, Tipu mengalahkan Bertahan, Bertahan mengalahkan Serang. Jangan ulangi gerakan yang sama tiga kali, lawan akan membacanya.',
};
