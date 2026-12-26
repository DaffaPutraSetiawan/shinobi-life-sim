// Ketua Sindikat: puncak jalur buronan di Lembah Tanpa Nama.
import { DESA, DESA_UTAMA, ISTILAH } from '../data/dunia.js';
import { era } from '../data/era.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { ATR, orang, pemain, hidup, punya, catat, hub, kuasa, buatOrang, kenang } from './keadaan.js';
import { militer, matikan } from './dunia.js';
import { sisaAksi } from './aksi.js';
import { tambahBuruan } from './buron.js';

export const syaratKetua = G => era(G).ketua;
export const TUNJANGAN_KETUA = 60, JEDA_KETUA = 8;
const habis = { galat: 'Aksi musim ini sudah habis.' };
export const geng = G => (G.geng ??= { ketua: null, kas: 150, setia: 50 });
export const isKetua = G => { const p = pemain(G); return !!p.buron && geng(G).ketua === p.id; };
export const anggota = G => { const p = pemain(G); return hidup(G).filter(o => o.desa === 'lembah' && o.umur >= 18 && o.id !== p.id && o.id !== p.pasangan && !p.anak.includes(o.id) && !p.ortu.includes(o.id)); };
const urut = a => a.sort((x, y) => kuasa(y) - kuasa(x));

// Selalu ada yang paling ditakuti di lembah, walau belum ada yang menyebutnya ketua.
export function ketuaLembah(G) {
  const g = geng(G), k = orang(G, g.ketua);
  if (isKetua(G)) return pemain(G);
  if (!k?.hidup || k.desa !== 'lembah' || !anggota(G).includes(k)) { const a = anggota(G); g.ketua = (urut(a.filter(o => !G.regu.includes(o.id)))[0] || urut(a)[0])?.id ?? null; }
  return orang(G, g.ketua);
}
export const penantangKetua = G => urut(anggota(G).filter(o => o.pangkat >= 1)).slice(0, 2);
export const kuatGeng = G => Math.round(anggota(G).reduce((s, o) => s + kuasa(o), 0) / 6 + kuasa(pemain(G)) / 3 + (geng(G).bonus || 0));

export function tambahSetia(G, n) {
  const g = geng(G), lama = g.setia;
  g.setia = Math.round(jepit(lama + (n > 0 ? n * (1.15 - lama / 130) : n), 0, 100));
  return g.setia === lama ? [] : [`Kesetiaan ${g.setia > lama ? '+' : ''}${g.setia - lama}`];
}
export const tungguKetua = G => Math.max(0, JEDA_KETUA - (G.hitung - (pemain(G).tantangKetua ?? -99)));
export function tantangKetua(G) {
  const p = pemain(G), k = ketuaLembah(G);
  if (sisaAksi(G) < 1) return habis;
  if (!p.buron || isKetua(G) || p.buron.nilai < syaratKetua(G) || tungguKetua(G) || !k) return { galat: 'Syaratnya belum terpenuhi.' };
  G.aksi++; p.tantangKetua = G.hitung;
  G.antre.unshift({ id: 'tantang_ketua', ctx: { target: k.id, musuh: p.buron.asal } });
  return { mulai: true };
}
function naikKetua(G) {
  const p = pemain(G), g = geng(G), lama = orang(G, g.ketua);
  g.ketua = p.id; g.setia = 50; g.kas = Math.max(g.kas, 150); p.keputusan = null; G.sindikat = true;
  catat(G, `${lama && lama.id !== p.id ? `${lama.nama} tunduk. ` : ''}Kamu sekarang Ketua Sindikat Lembah Tanpa Nama.`, 'pribadi');
  kenang(G, 9, 'Menjadi Ketua Sindikat di Lembah Tanpa Nama.', { gelar: 'Ketua Sindikat' });
  return ['Jabatan baru: Ketua Sindikat', ...tambahBuruan(G, 80)];
}
export function turunKetua(G, kabar) {
  const p = pemain(G), g = geng(G);
  if (g.ketua !== p.id) return [];
  g.ketua = null; p.tantangKetua = G.hitung; if (G.bara < 75) G.sindikat = false;
  const ganti = ketuaLembah(G);
  catat(G, kabar || `Kamu bukan lagi Ketua Sindikat.${ganti && ganti.id !== p.id ? ` ${ganti.nama} mengambil kursimu.` : ''}`, 'duka');
  return ['Jabatan Ketua Sindikat dilepas'];
}

// ---------- Keputusan: satu per musim ----------
const perang = G => DESA_UTAMA.filter(d => DESA_UTAMA.some(x => x !== d && hub(G, x, d).status === 'perang'));
export const KEPUTUSAN_GENG = [
  { id: 'setoran', nama: 'Naikkan setoran', ket: 'Kas sindikat +140, kesetiaan turun', lakukan: G => { geng(G).kas += 140; return ['Kas sindikat +140', ...tambahSetia(G, -9)]; }, teks: 'Mereka membayar sambil menghitung. Bukan uangnya yang mereka hitung, tetapi harinya.' },
  { id: 'bagi', nama: 'Bagi hasil', ket: 'Kesetiaan naik banyak', kas: 110, lakukan: G => tambahSetia(G, 17), teks: 'Malam itu tidak ada yang tidur, dan tidak ada yang berkelahi. Keduanya jarang terjadi di sini.' },
  { id: 'rekrut', nama: 'Rekrut pelarian baru', ket: 'Satu anggota baru, kekuatan naik', kas: 90, bisa: G => anggota(G).length < 14, tolak: 'Lembah sudah penuh', lakukan: G => { const o = buatOrang(G, { desa: 'lembah', klan: null, umur: bulat(G, 19, 32) }); for (const a of ATR) o.atr[a] = bulat(G, 28, 62); o.pangkat = 2; o.sifat = [pilih(G, ['nekat', 'pragmatis', 'setia', 'paranoid'])]; return [`${o.nama} bergabung`, ...tambahSetia(G, 2)]; }, teks: 'Ia datang dengan satu tas dan dua nama. Kalian sepakat memakai yang kedua.' },
  { id: 'lindung', nama: 'Suap para pemburu', ket: 'Nilai buruan -70', kas: 130, bisa: G => pemain(G).buron.nilai > 120, tolak: 'Nilai buruanmu sudah rendah', lakukan: G => tambahBuruan(G, -70), teks: 'Beberapa gulungan bergambar wajahmu dipakai membungkus ikan.' },
  { id: 'pribadi', nama: 'Ambil bagianmu', ket: `${ISTILAH.uang} +160, kesetiaan turun`, kas: 160, lakukan: G => { pemain(G).ryo += 160; return [`${ISTILAH.uang} +160`, 'Kas sindikat -160', ...tambahSetia(G, -12)]; }, teks: 'Tidak ada yang protes. Di sini, diam adalah bentuk protes yang paling keras.' },
];
export const peluangRampok = (G, d) => Math.round(jepit(0.38 + (kuatGeng(G) * 1.7 - militer(G, d)) / 260 + (pemain(G).atr.intrik - 50) / 250, 0.08, 0.9) * 100);
export const KEPUTUSAN_DESA = [
  { id: 'rampok', nama: 'Rampok gudang desa', ket: 'Hasil besar, nilai buruan +45. Gagal bisa menewaskan anggota', cek: peluangRampok, lakukan: (G, d, ok) => {
    const p = pemain(G), n = Math.min(260, Math.round(G.desa[d].kas * 0.35));
    if (ok) { G.desa[d].kas -= n; geng(G).kas += n; G.bara = jepit(G.bara + 3, 0, 100); catat(G, `Sindikatmu merampok gudang ${DESA[d].nama}.`, 'perang'); return [`Kas sindikat +${n}`, `Gudang ${DESA[d].nama} kehilangan ${n}`, ...tambahBuruan(G, 45), ...tambahSetia(G, 7)]; }
    const u = [...tambahBuruan(G, 25), ...tambahSetia(G, -9)], korban = peluang(G, 0.55) && pilih(G, anggota(G));
    if (korban) { matikan(G, korban, `gugur saat merampok gudang ${DESA[d].nama}`); u.push(`${korban.nama} gugur`); }
    return u;
  }, teks: 'Empat gerobak masuk, sembilan gerobak keluar. Penjaganya masih tertidur.', gagal: 'Lonceng berbunyi sebelum pintunya terbuka. Mereka sudah menunggu.' },
  { id: 'sewa', nama: 'Jual jasa perang', ket: 'Kas +230, pihak ini jadi lebih kuat', bisa: (G, d) => perang(G).includes(d), tolak: 'Tidak sedang berperang', lakukan: (G, d) => { geng(G).kas += 230; G.desa[d].bonus = (G.desa[d].bonus || 0) + 30; return ['Kas sindikat +230', `Militer ${DESA[d].nama} menguat`, ...tambahBuruan(G, 20), ...tambahSetia(G, 3)]; }, teks: 'Anak buahmu memakai seragam desa yang dulu mengusir mereka. Beberapa masih pas.' },
];
export const bisaMemimpin = G => isKetua(G) && pemain(G).keputusan !== G.hitung;
export const kunciGeng = (G, k, d) => (k.kas && geng(G).kas < k.kas ? `Kas sindikat butuh ${k.kas}` : k.bisa && !k.bisa(G, d) ? k.tolak : null);
export function pimpin(G, id, d) {
  const p = pemain(G), k = [...KEPUTUSAN_GENG, ...KEPUTUSAN_DESA].find(x => x.id === id), luar = KEPUTUSAN_DESA.includes(k);
  if (!bisaMemimpin(G)) return { galat: 'Keputusan musim ini sudah diambil.' };
  if (!k || (luar && !DESA_UTAMA.includes(d))) return { galat: 'Keputusan tidak dikenal.' };
  const kunci = kunciGeng(G, k, d);
  if (kunci) return { galat: kunci };
  p.keputusan = G.hitung; p.beraksi = true;
  const ok = !k.cek || acak(G) * 100 < k.cek(G, d);
  if (k.kas) geng(G).kas -= k.kas;
  return { judul: `${k.nama}${d ? `: ${DESA[d].nama}` : ''}`, teks: ok ? k.teks : k.gagal, ubah: luar ? k.lakukan(G, d, ok) : k.lakukan(G) };
}

// ---------- Tiap musim ----------
export function sindikatMusiman(G) {
  const p = pemain(G), g = geng(G);
  if (g.ketua === p.id && !p.buron) g.ketua = null;
  if (!isKetua(G)) { ketuaLembah(G); return; }
  G.sindikat = true;
  g.kas = Math.min(3000, Math.round(g.kas + 18 + anggota(G).length * 5)); g.bonus = (g.bonus || 0) * 0.9;
  p.ryo += TUNJANGAN_KETUA;
  g.setia = Math.round(jepit(g.setia - 3 + (p.keputusan === G.hitung - 1 ? 1 : -1) + (p.rep < -20 ? 1 : 0), 0, 100));
  const jeda = id => G.hitung - (G.terakhir[id] ?? -99);
  if (penantangKetua(G).length && (g.setia < 15 || (g.setia < 50 && jeda('pengkhianat') >= 8 && peluang(G, (50 - g.setia) / 200)))) G.antre.push({ id: 'pengkhianat', ctx: {} });
  else if (p.buron.nilai >= 600 && jeda('serbuan') >= 14 && peluang(G, 0.12)) G.antre.push({ id: 'serbuan', ctx: { musuh: p.buron.asal } });
}

export function terapkanSindikat(G, k, n) {
  const g = geng(G);
  if (k === 'ketua') return naikKetua(G);
  if (k === 'lepasKetua') return turunKetua(G);
  if (k === 'setia') return tambahSetia(G, n);
  if (k === 'kasGeng') { g.kas = Math.max(0, g.kas + n); return [`Kas sindikat ${n > 0 ? '+' : ''}${n}`]; }
  if (k === 'anggotaGugur') { const u = []; for (let i = 0; i < n; i++) { const o = pilih(G, anggota(G)); if (o) { matikan(G, o, 'gugur saat lembah diserbu'); u.push(`${o.nama} gugur`); } } return u; }
  return null;
}
terapkanSindikat.kunci = new Set(['ketua', 'lepasKetua', 'setia', 'kasGeng', 'anggotaGugur']);
