// Era menentukan keadaan awal dunia dan arah geraknya. Dipilih sekali, saat keluarga dimulai.
import { UJIAN } from './misi.js';
export const ERA = {
  damai:    { nama: 'Zaman Damai', singkat: 'Damai', ket: 'Dunia yang seimbang. Cocok untuk keluarga pertama.', dorong: 0, bara: 1, jasa: 1, umur: 0, ujian: 0, bayar: 1, gelap: 1, ketua: 500 },
  perang:   { nama: 'Perang Besar', singkat: 'Perang Besar', ket: 'Perang sudah pecah sebelum kamu lahir dan jarang berhenti. Ujian pangkat lebih mudah dan dibuka lebih awal, bayaran misi lebih besar, dan lebih banyak orang yang tidak pulang.', dorong: -1.4, bara: 0.35, jasa: 0.6, umur: 1, ujian: 8, bayar: 1.15, gelap: 1, ketua: 500 },
  sindikat: { nama: 'Zaman Sindikat', singkat: 'Zaman Sindikat', ket: 'Desa-desa miskin, dan Lembah Tanpa Nama lebih ramai dari ibu kota. Misi desa dibayar murah, kontrak gelap dibayar mahal, dan kursi Ketua Sindikat lebih mudah direbut.', dorong: 0.4, bara: 1, jasa: 1, umur: 0, ujian: 0, bayar: 0.85, gelap: 1.25, ketua: 350 },
};
export const era = G => ERA[G.era] || ERA.damai;
export const syaratUjian = (G, pangkat) => { const u = UJIAN[pangkat], e = era(G); return u && { umur: u.umur - e.umur, jasa: Math.ceil(u.jasa * e.jasa) }; };
