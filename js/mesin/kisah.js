// Kisah keluarga: momen terpenting tiap generasi, dirangkum saat hidup berakhir dan ditampilkan di satu halaman.
import { DESA, PANGKAT, ISTILAH } from '../data/dunia.js';
import { orang, pemain, umurBulat } from './keadaan.js';
import { legenda } from './pusaka.js';

const urutGelar = [ISTILAH.pemimpin, 'Ketua Sindikat', 'Kepala Klan'];
// Data yang disimpan di silsilah. Nama ditulis langsung, karena orangnya bisa saja sudah tidak ada di dunia.
export function ringkasHidup(G, o) {
  const x = G.pusaka?.[o.pusaka?.id];
  return {
    lahir: G.tahun - Math.floor(o.umur), desa: o.buron?.asal || o.desa, gelar: [...(o.gelar || [])], buron: !!o.buron,
    capaian: (o.capaian || []).map(c => c.nama),
    kisah: (o.kisah || []).slice().sort((a, b) => b.b - a.b).slice(0, 8).sort((a, b) => a.n - b.n),
    pasangan: o.namaPasangan || orang(G, o.pasangan)?.nama || null, anak: o.anak.map(i => orang(G, i)?.nama).filter(Boolean),
    benda: x ? { nama: x.nama, jenis: x.jenis, legenda: legenda(x) } : null,
  };
}
export function barisKisah(G) {
  const a = G.silsilah.map((s, i) => ({ ...s, o: orang(G, s.id), gen: i + 1, kini: false }));
  const p = pemain(G);
  if (!G.tamat && !G.silsilah.some(s => s.id === p.id)) a.push({ id: p.id, nama: p.nama, umur: umurBulat(p), pangkat: p.buron ? 'Buronan' : PANGKAT[p.pangkat], rep: Math.round(p.rep), murid: (p.lulusan || []).filter(r => r.status !== 'putus').map(r => ({ nama: r.nama, status: r.status })), ...ringkasHidup(G, p), o: p, gen: a.length + 1, kini: true });
  return a.map(s => ({ ...s, kisah: s.kisah || [], sebutan: urutGelar.find(g => s.gelar?.includes(g)) || s.pangkat }));
}
// Julukan keluarga diambil dari apa yang paling sering mereka lakukan.
export function julukanKeluarga(G, a = barisKisah(G)) {
  const n = f => a.filter(f).length, gelar = g => n(s => s.gelar?.includes(g));
  const nilai = [
    ['Darah Pemimpin', gelar(ISTILAH.pemimpin) * 3], ['Bayangan Lembah', gelar('Ketua Sindikat') * 3 + n(s => s.buron) * 1.6], ['Tiang Klan', gelar('Kepala Klan') * 2],
    ['Rumah Para Guru', a.reduce((s, x) => s + (x.murid || []).filter(m => m.status === 'lulus').length, 0) * 1.1], ['Penjaga Pusaka', Object.values(G.pusaka || {}).filter(legenda).length * 2.8],
    ['Mereka yang Gugur Berdiri', n(s => /gugur|tewas/.test(s.sebab || '')) * 1.3], ['Pewaris Dendam', a.reduce((s, x) => s + x.kisah.filter(k => k.j === 'dendam').length, 0) * 1.2],
  ].sort((x, y) => y[1] - x[1])[0];
  return nilai[1] >= 2.5 ? nilai[0] : a.length >= 4 ? 'Nama yang Bertahan' : a.length > 1 ? 'Api yang Diteruskan' : 'Api yang Baru Menyala';
}
export function angkaKisah(G, a = barisKisah(G)) {
  const awal = Math.min(...a.map(s => s.lahir ?? G.tahun)), jabatan = a.reduce((s, x) => s + (x.gelar?.length || 0), 0);
  return [[a.length, 'generasi'], [Math.max(1, G.tahun - awal), 'tahun'], [jabatan, 'jabatan'], [Object.keys(G.pusaka || {}).length, 'pusaka']];
}
export const akhirHidup = s => (s.kini ? `${s.umur} tahun, kisahnya masih berjalan` : `${s.sebab[0].toUpperCase()}${s.sebab.slice(1).replace(/ karena usia$/, '')} di usia ${s.umur}`);
export const namaDesa = s => DESA[s.desa]?.nama || '';
