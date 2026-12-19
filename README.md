# Shinobi Life Sim

Game web simulasi kehidupan shinobi. Kamu menjalani satu hidup dari akademi sampai senja, sementara tiga desa, sembilan klan, dan sekitar 100 shinobi lain terus menua, menikah, berperang, dan saling mendendam.

HTML, CSS, dan JavaScript biasa. Tidak ada framework dan tidak ada proses build, jadi repo ini bisa langsung disajikan GitHub Pages.

## Menjalankan

```
npm start     # buka alamat yang muncul di terminal
npm test      # memainkan 300 dinasti otomatis dan memeriksa aturan game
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

**Sudah ada (v0.1):** pembuatan karakter, masa akademi, 3 aksi per musim + bakar umur, 5 atribut, 15 trait, regu 3 orang, 19 misi Rank D sampai S, ujian Chunin dan Jonin, racik jurus + eksposur + julukan, pernikahan dan anak, pewarisan dinasti, game over tanpa anak kandung, diplomasi dan perang antar-desa, kudeta, sindikat, Benang Dendam lintas generasi, info desa lawan yang tertutup dan bisa usang, 21 kartu event, simpan otomatis, ekspor/impor simpanan.

**Berikutnya:**

1. Kehidupan ganda: meter kecurigaan, kontrak gelap, jalur buronan, dan 3 event terkait
2. Panel politik: Kepala Klan dan pemimpin desa yang bisa dimainkan, dan 2 event terkait
3. Spesialis divisi (medis, intelijen, operasi khusus) dan disinformasi
4. Event sampai 100+, suara, dan pilihan era awal
5. Opsional: simpanan online lewat Supabase (cukup mengganti `js/mesin/simpan.js`)
