# Shinobi Life Sim

Game web simulasi kehidupan shinobi. Kamu menjalani satu hidup dari akademi sampai senja, sementara tiga desa, sembilan klan, dan sekitar 100 shinobi lain terus menua, menikah, berperang, dan saling mendendam.

HTML, CSS, dan JavaScript biasa. Tidak ada framework dan tidak ada proses build, jadi repo ini bisa langsung disajikan GitHub Pages.

## Menjalankan

```
npm start     # buka alamat yang muncul di terminal
npm test      # memeriksa pemuatan modul dan gambar, lalu memainkan 300 dinasti otomatis
```

Membuka `index.html` dengan klik dua kali tidak akan jalan, karena browser memblokir modul JavaScript dari `file://`.

**GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root.

## Struktur

| Folder | Isi |
| --- | --- |
| `js/data/` | Desa, klan, trait, misi, kartu event, istilah. Menambah konten cukup di sini |
| `js/mesin/` | Aturan game dan simulasi dunia, tanpa tampilan |
| `js/ui/` | Potret dan peta yang digambar lewat kode |
| `js/utama.js` | Layar, jendela, dan tombol |
| `css/`, `assets/` | Gaya, ikon, font (lisensi OFL) |
| `tes/` | Simulasi otomatis |

### Menambah kartu event

Tambahkan satu objek di `js/data/event.js`:

```js
{ id: 'contoh', kat: 'Desa', judul: 'Judul kartu', jeda: 12, syarat: { fase: 'aktif', umurMin: 16 },
  narasi: 'Dua sampai empat kalimat. {desa} dan {target} terisi otomatis.',
  pilihan: [
    { teks: 'Pilihan biasa', dampak: { rep: 3, stress: -5 }, hasil: 'Yang terjadi.' },
    { teks: 'Pilihan bersyarat', butuh: { intrik: 45 }, dampak: { ryo: 80 }, hasil: 'Yang terjadi.' },
    { teks: 'Pilihan berisiko', cek: { atribut: 'tempur', sulit: 50 }, sukses: { jasa: 2 }, gagal: { vit: -15 }, hasil: 'Berhasil.', hasilGagal: 'Gagal.' },
  ] }
```

### Mengganti istilah

`ISTILAH` di `js/data/dunia.js` mengatur sebutan pemimpin desa dan daftar buronan di seluruh game.

## Status

**Sudah ada (v0.1):** pembuatan karakter, masa akademi, 3 aksi per musim + bakar umur, 5 atribut, 15 trait, regu 3 orang, 19 misi Rank D sampai S, ujian Chunin dan Jonin, racik jurus + eksposur + julukan, pernikahan dan anak, pewarisan dinasti, game over tanpa anak kandung, diplomasi dan perang antar-desa, kudeta, sindikat, Benang Dendam lintas generasi, info desa lawan yang tertutup dan bisa usang, simpan otomatis, ekspor/impor simpanan.

**Baru di v0.2:**

- **Pasar Gelap** (usia 14): 4 jenis kontrak gelap, meter kecurigaan, penyelidikan, dan sidang.
- **Jalur buronan:** kabur ke Lembah Tanpa Nama, 8 kontrak bursa, nilai buruan dan pemburu bayaran, komplotan, keluarga yang ikut atau tertinggal, pengampunan. Status buronan tidak diwariskan.
- **44 kartu event.** Kartu yang jarang muncul diutamakan, dan beberapa kartu punya beberapa versi cerita (`narasi` boleh berupa daftar).
- **Keseimbangan:** atribut tumbuh lebih lambat setelah usia 20 dan 25.

Simpanan v0.1 tetap bisa dimuat.

**Baru di v0.3:**

- **Misi bertahap:** misi Rank B ke atas dan ujian berjalan dalam tiga babak dengan meter Situasi, tujuan tambahan, jurus sekali per misi, dan pilihan mundur. Rekan regu punya peran dan bisa diserahi satu babak. Ceritanya ada di `js/data/babak.js`.
- **Duel** sampai 5 ronde (Serang, Bertahan, Tipu, satu kali Jurus) untuk latihan akademi, pertandingan antar-desa, musuh dendam, pemburu bayaran, dan misi "Duel melawan jenderal". Pilihan event bisa memicu duel dengan `duel: 'latih' | 'turnamen' | 'dendam' | 'pemburu'` sebagai pengganti `cek`.

**Baru di v0.4 tahap 1:** Balai Dewan (mulai Chunin), meter dukungan, jabatan Kepala Klan lewat pemungutan suara, duel kehormatan, atau kursi kosong, satu keputusan gratis per musim, penantang, dan 6 kartu event politik. Jabatan tidak diwariskan. Logikanya ada di `js/mesin/politik.js`.

**Baru di v0.4 tahap 2:** jabatan Okashira lewat pemilihan empat blok suara, mosi tidak percaya, atau kudeta. Pajak misi yang memengaruhi bayaran semua orang, anggaran, utusan damai, aliansi, dan perang. Klan yang kesal bisa mengkudeta. 5 kartu event. Logikanya ada di `js/mesin/okashira.js`.

**Baru di v0.4 tahap 3:** jabatan Ketua Sindikat untuk buronan dengan nilai buruan 500 ke atas, direbut lewat duel mematikan. Kas, kesetiaan anak buah, dan tujuh keputusan (`js/mesin/sindikat.js`). Semua pemegang jabatan bisa menanam mata-mata yang laporannya tidak selalu benar, menguji kesetiaannya, dan mengadu domba dua desa dengan kabar palsu (`js/mesin/mata.js`). 8 kartu event, total 64.

**Baru di v0.5 tahap 1:** pusaka keluarga. Delapan jenis benda dengan satu bonus kecil, ditemukan di misi Rank A dan S, direbut lewat duel mematikan, atau ditempa sekali seumur hidup. Tiap pusaka mencatat riwayatnya, turun ke pewaris, dan jadi legenda setelah tiga generasi. Bisa dicuri, disita, dan direbut kembali. 9 kartu event, total 73. Datanya di `js/data/pusaka.js`, logikanya di `js/mesin/pusaka.js`.

**Baru di v0.5 tahap 2:** murid. Seorang Jonin membimbing satu anak desa sampai usia 18 dengan tiga cara mendidik, lalu mewariskan satu jurus dan satu sifat. Murid bisa jadi teman setia yang menolong di misi dan membimbing pewaris, melampaui gurunya, atau berkhianat. Murid tidak bisa meneruskan permainan. 9 kartu event, total 82. Datanya di `js/data/murid.js`, logikanya di `js/mesin/murid.js`.

**Baru di v0.5 tahap 3:** tiga era yang dipilih saat keluarga dimulai (Damai, Perang Besar, Zaman Sindikat), diatur di `js/data/era.js`. Halaman Kisah Keluarga merangkum momen terpenting tiap generasi, memberi julukan keluarga, dan bisa disimpan sebagai gambar PNG (`js/mesin/kisah.js`, `js/ui/kisah.js`). 7 kartu event, total 89.

**Baru di v0.6 tahap 1:** tutorial akademi, satu pelajaran tiap tahun (`js/data/panduan.js`), petunjuk sekali tampil di tempat baru, istilah yang bisa diketuk (`js/data/kamus.js`), dan target hidup (`js/data/target.js`). Menambah istilah atau target cukup di berkas datanya. Target yang tercapai dicatat di Kisah Keluarga dan memberi pewaris reputasi +10. Total 90 kartu event.

**Baru di v0.6 tahap 2:** musik dan efek suara yang disusun lewat kode (`js/ui/suara.js`), tanpa berkas lagu. Enam tema: empat musim, perang, dan Lembah Tanpa Nama. Mengubah lagu cukup lewat `LAGU` di berkas itu. Ada juga animasi duel, pergantian musim, dan cap jabatan, yang tidak ditampilkan kalau perangkat disetel untuk mengurangi gerak. Musik dan efek bisa dimatikan terpisah di Menu.

**Baru di v0.6 tahap 3:** bisa dipasang di layar utama HP dan dimainkan tanpa internet (`manifest.webmanifest`, `sw.js`, `js/ui/pasang.js`). `sw.js` menelusuri semua berkas mulai dari `index.html`, jadi tidak ada daftar berkas atau nomor versi yang perlu dirawat: ubah berkas apa saja, dan pemain mendapat kabar versi baru saat membuka game. Di `localhost` fitur ini mati, tambahkan `?luring` di alamat untuk mencobanya. Ada juga tiga ukuran teks, simpanan dalam bentuk berkas, dan pengingat membuat cadangan.

**Baru di v0.7 tahap 1:** kejadian besar dunia (`js/mesin/bencana.js`). Wabah menyebar antardesa, paceklik terjadi di semua desa, dan Turnamen Lima Tahunan digelar tiap musim panas pada tahun kelipatan lima, bergiliran di tiga desa. Peta, musik, harga, dan pilihan Okashira ikut berubah selama kejadian berlangsung. Jumlah kartu event sekarang 103.

**Baru di v0.7 tahap 2:** cerita klan (`js/data/cerita.js`, `js/mesin/cerita.js`). Sembilan klan dan warga biasa masing-masing punya satu kisah tiga bab. Pilihan di tiap bab dibalas di bab berikutnya, bab yang belum selesai diteruskan anak, dan akhirnya jadi warisan untuk setiap pewaris. Tes menjalankan semua gabungan pilihan.

**Baru di v0.7 tahap 3:** pilihan yang berbuntut panjang (`js/data/gema.js`, `js/mesin/gema.js`). Sebelas kejadian dengan 33 akibat yang baru datang 7 sampai 24 tahun kemudian, dan diteruskan ke pewaris kalau pemain wafat lebih dulu. Pilihannya diberi tanda "Ini akan diingat", dan daftarnya ada di Profil. Total kartu event sekarang 177.

**Baru di v0.8 tahap 1:** membesarkan anak (`js/data/anak.js`, `js/mesin/anak.js`). Empat cara mendidik (hangat, tegas, bebas, waspada) menguatkan atribut yang berbeda dan menumbuhkan sifat yang berbeda di usia 10 dan 16. Kedekatan dengan anak menentukan bekalnya saat jadi pewaris. Ada 14 kejadian masa kecil, dan total kartu event 191.

**Baru di v0.8 tahap 2:** 43 misi baru (39 di desa, 4 di bursa Lembah Tanpa Nama), jadi totalnya 70. Sebagian hanya muncul di musim, desa, atau keadaan dunia tertentu (`jika` di `js/data/misi.js`). Setiap misi punya kalimat penutup sendiri, dan papan mengutamakan misi yang sudah lama tidak muncul.

**Baru di v0.9:** semua gambar digambar ulang dengan gaya cetak balok kayu Jepang, seluruhnya lewat kode SVG.

- `js/ui/adegan.js` menyusun adegan dari latar, tokoh, dan benda. `js/data/adegan.js` berisi 300 adegan untuk kejadian, misi, duel, dan tempat, satu baris pendek per adegan. Kartu baru wajib punya baris di sini, dan `tes/gambar.mjs` memeriksanya.
- `js/ui/potret.js` memberi wajah garis tinta, corak kain klan, dan pakaian menurut pangkat dan jabatan. Orang yang sama tetap punya ciri wajah yang sama seperti di versi lama.
- `js/ui/peta.js` menyusun peta berlapis. Benda bergerak (warga, asap, kabut, kapal, daun) punya lapisan sendiri supaya tetap ringan di HP, dan berhenti kalau pemain memilih mengurangi gerakan.

**Berikutnya:**

1. v1.0: rilis di itch.io

Simpanan sengaja tetap di perangkat pemain. Game ini tidak memakai server atau akun, dan simpanan dipindahkan lewat **Menu → Salin simpanan**.
