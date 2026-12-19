// Kontrak Bursa di Lembah Tanpa Nama. Bentuknya sama dengan misi, ditambah:
// bayar (tanpa potongan desa), buruan (kenaikan nilai buruan), minimal (nilai buruan untuk membukanya), akibat
export const BURON = [
  { id: 'b_tagih', rank: 'C', nama: 'Tagih utang penjudi', utama: 'karisma', kedua: 'tempur', fungsi: 'tunggal', bayar: 70, buruan: 10, minimal: 0, teks: 'Ia bilang uangnya di bawah lantai. Semua orang di lembah ini bilang begitu.' },
  { id: 'b_kawal', rank: 'C', nama: 'Kawal penyelundup', utama: 'tempur', kedua: 'intrik', fungsi: 'jebakan', bayar: 80, buruan: 15, minimal: 0, teks: 'Enam keledai, tanpa lampu, lewat celah yang tidak punya nama.' },
  { id: 'b_jejak', rank: 'C', nama: 'Cari orang yang tidak ingin dicari', utama: 'wawasan', kedua: 'intrik', fungsi: 'jebakan', bayar: 75, buruan: 10, minimal: 0, teks: 'Ia mengganti nama tiga kali. Cara jalannya tidak.' },
  { id: 'b_rampok', rank: 'B', nama: 'Rampok karavan pajak', utama: 'tempur', kedua: 'teknik', fungsi: 'area', musuh: true, bayar: 170, buruan: 35, minimal: 120, akibat: 'kas', teks: 'Dua belas pengawal, empat peti, satu jembatan sempit.' },
  { id: 'b_gulungan', rank: 'B', nama: 'Curi gulungan terlarang', utama: 'intrik', kedua: 'teknik', fungsi: 'kabur', musuh: true, bayar: 150, buruan: 40, minimal: 120, akibat: 'gulungan', teks: 'Pembelinya hanya mau salinan. Aslinya boleh kamu simpan.' },
  { id: 'b_bengkel', rank: 'A', nama: 'Bobol gudang senjata', utama: 'teknik', kedua: 'intrik', fungsi: 'jebakan', musuh: true, bayar: 300, buruan: 60, minimal: 280, akibat: 'kas', teks: 'Pintunya setebal lengan. Dindingnya tidak.' },
  { id: 'b_bayaran', rank: 'A', nama: 'Tentara bayaran', utama: 'tempur', kedua: 'karisma', fungsi: 'area', musuh: true, perang: true, bayar: 340, buruan: 50, minimal: 120, teks: 'Perang ini bukan milikmu. Bayarannya iya.' },
  { id: 'b_segel', rank: 'S', nama: 'Curi segel pemimpin desa', utama: 'intrik', kedua: 'karisma', fungsi: 'kabur', musuh: true, bayar: 620, buruan: 120, minimal: 500, akibat: 'kas', teks: 'Segel itu tidak pernah lepas dari lehernya, bahkan saat tidur.' },
];
