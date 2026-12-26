// Pusaka keluarga: didapat, dipakai, diwariskan, hilang, dan direbut kembali.
// G.pusaka menyimpan semua milik keluarga, termasuk yang hilang. p.pusaka = { id, a, n } adalah yang sedang dipakai.
import { PUSAKA, MAKS_PUSAKA, GENERASI_LEGENDA, UMUR_PAKAI, UMUR_TEMPA, BIAYA_TEMPA, BIAYA_LACAK } from '../data/pusaka.js';
import { DESA, ATRIBUT, ISTILAH } from '../data/dunia.js';
import { acak, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, hidup, catat, kenang } from './keadaan.js';
import { sisaAksi } from './aksi.js';
import { jabatan } from './mata.js';

const habis = { galat: 'Aksi musim ini sudah habis.' };
export const semua = G => Object.values(G.pusaka ??= {});
export const milik = G => semua(G).filter(x => !x.hilang);
export const hilang = G => semua(G).filter(x => x.hilang);
export const dipakai = G => { const q = pemain(G).pusaka; return q ? G.pusaka[q.id] : null; };
export const penuh = G => semua(G).length >= MAKS_PUSAKA;
export const generasi = x => x.pemakai.filter(o => o.musim >= 4).length;
export const legenda = x => generasi(x) >= GENERASI_LEGENDA;
const besar = x => PUSAKA[x.jenis].n[legenda(x) ? 1 : 0];
export function ketBonus(x, n = besar(x)) {
  const b = PUSAKA[x.jenis].bonus;
  return b.jenis === 'atr' ? `${ATRIBUT[b.a].nama} +${n}` : b.jenis === 'luka' ? `Luka di misi berkurang ${n}%` : b.jenis === 'tenang' ? `Stress -${n} tiap musim` : `Vitalitas +${n} tiap musim`;
}
export const bonusPusaka = (G, jenis) => { const x = dipakai(G); return x && PUSAKA[x.jenis].bonus.jenis === jenis ? besar(x) : 0; };

function tulis(G, x, teks) {
  x.riwayat.push({ t: G.tahun, teks });
  if (x.riwayat.length > 14) x.riwayat.splice(1, x.riwayat.length - 14); // asal-usulnya selalu diingat
}
export const catatPusaka = (G, teks) => { const x = dipakai(G); if (x && x.riwayat.at(-1)?.teks !== teks) tulis(G, x, teks); };

// Bonus atribut ditambahkan langsung ke atribut pemain, dan jumlah yang masuk dicatat supaya bisa dicabut lagi.
function lepas(G) {
  const p = pemain(G), q = p.pusaka;
  if (q?.a) p.atr[q.a] = Math.max(1, Math.round((p.atr[q.a] - q.n) * 10) / 10);
  p.pusaka = null;
}
function pasang(G, id) {
  lepas(G);
  const p = pemain(G), x = G.pusaka[id], b = PUSAKA[x.jenis].bonus, q = { id, a: null, n: 0 };
  if (b.jenis === 'atr') { q.a = b.a; q.n = Math.min(besar(x), Math.round((100 - p.atr[b.a]) * 10) / 10); p.atr[b.a] = Math.round((p.atr[b.a] + q.n) * 10) / 10; }
  p.pusaka = q;
  if (!x.pemakai.some(o => o.id === p.id)) { x.pemakai.push({ id: p.id, nama: p.nama, musim: 0 }); tulis(G, x, `Mulai dipakai ${p.nama}.`); }
}
export function pakai(G, id) {
  const p = pemain(G), x = G.pusaka[id];
  if (!x || x.hilang) return { galat: 'Pusaka itu tidak ada di rumah.' };
  if (p.umur < UMUR_PAKAI) return { galat: `Pusaka baru boleh dipakai di usia ${UMUR_PAKAI} tahun.` };
  pasang(G, id);
  return { ok: true };
}
export function simpanPusaka(G) { lepas(G); return { ok: true }; }

// ---------- Mendapat ----------
export const namaAcak = (G, jenis) => { const ada = semua(G).map(x => x.nama), c = PUSAKA[jenis].ciri.map(s => `${PUSAKA[jenis].nama} ${s}`); return pilih(G, c.filter(n => !ada.includes(n)).length ? c.filter(n => !ada.includes(n)) : c); };
function tambah(G, { jenis, nama, asal, temuan = false }) {
  const id = 'k' + G.nid++, x = { id, jenis, nama, temuan, riwayat: [], pemakai: [], hilang: null };
  G.pusaka[id] = x; tulis(G, x, asal);
  catat(G, `${nama} menjadi pusaka keluargamu.`, 'pribadi'); kenang(G, 5, `${temuan ? 'Membawa pulang' : 'Menempa'} ${nama}.`);
  if (!pemain(G).pusaka && pemain(G).umur >= UMUR_PAKAI) pasang(G, id);
  return x;
}
export function tempa(G, jenis, nama) {
  const p = pemain(G);
  nama = String(nama || '').trim().slice(0, 28);
  if (sisaAksi(G) < 1) return habis;
  if (p.umur < UMUR_TEMPA) return { galat: `Pandai besi hanya menerima pesanan dari orang berusia ${UMUR_TEMPA} tahun ke atas.` };
  if (p.tempa) return { galat: 'Seumur hidup kamu hanya bisa menempa satu pusaka.' };
  if (!PUSAKA[jenis]) return { galat: 'Pilih jenis pusakanya dulu.' };
  if (penuh(G)) return { galat: `Keluarga hanya bisa menjaga ${MAKS_PUSAKA} pusaka.` };
  if (p.ryo < BIAYA_TEMPA) return { galat: `Menempa pusaka butuh ${BIAYA_TEMPA} ${ISTILAH.uang}.` };
  G.aksi++; p.ryo -= BIAYA_TEMPA; p.tempa = true;
  const x = tambah(G, { jenis, nama: nama || namaAcak(G, jenis), asal: `Dibuat atas pesanan ${p.nama}, ${p.desa === 'lembah' ? 'di Lembah Tanpa Nama' : `di ${DESA[p.desa].nama}`}.` });
  return { judul: x.nama, teks: 'Pembuatnya bekerja tujuh malam dan menolak menjelaskan malam kelima. "Benda ini belum punya cerita," katanya. "Itu tugasmu."', ubah: [`${ISTILAH.uang} -${BIAYA_TEMPA}`, `Pusaka baru: ${x.nama}`, ...(p.pusaka?.id === x.id ? [`Langsung dipakai: ${ketBonus(x)}`] : [])] };
}
// Temuan misi dan rampasan duel datang sebagai kartu event supaya pemain bisa memilih.
export function mungkinTemuan(G, rank, bagus) {
  if (penuh(G) || !peluang(G, ({ A: 0.07, S: 0.22 }[rank] || 0) * (bagus ? 1 : 0.4)) || G.antre.some(a => a.ctx.temu)) return;
  const jenis = pilih(G, Object.keys(PUSAKA));
  G.antre.push({ id: 'pusaka_temuan', ctx: { temu: { jenis, nama: namaAcak(G, jenis), dari: null } } });
}
const RAMPAS = { jenderal: 0.4, sindikat: 0.5, kudeta: 0.35, dendam: 0.2, pemburu: 0.07 };
export const DUEL_BESAR = Object.keys(RAMPAS);
export function mungkinRampasan(G, jenisDuel, lawan) {
  if (penuh(G) || !peluang(G, RAMPAS[jenisDuel] || 0) || G.antre.some(a => a.ctx.temu)) return;
  const jenis = pilih(G, Object.keys(PUSAKA));
  G.antre.push({ id: 'pusaka_rampasan', ctx: { temu: { jenis, nama: namaAcak(G, jenis), dari: lawan.nama } } });
}

// ---------- Hilang ----------
function hilangkan(G, x, cara, d) {
  if (pemain(G).pusaka?.id === x.id) lepas(G);
  x.hilang = { cara, sejak: G.hitung, ...d };
}
export function sita(G) {
  const x = dipakai(G) || milik(G)[0], p = pemain(G);
  if (!x) return [];
  hilangkan(G, x, 'sita', { desa: p.desa }); tulis(G, x, `Disita dewan ${DESA[p.desa].nama} dari ${p.nama}.`);
  return [`${x.nama} disita desa`];
}
// Saat kabur, hanya yang sedang dipakai yang terbawa.
export function tinggalkan(G, asal) {
  const p = pemain(G), a = milik(G).filter(x => x.id !== p.pusaka?.id);
  for (const x of a) { hilangkan(G, x, 'sita', { desa: asal, kabur: true }); tulis(G, x, `Tertinggal di ${DESA[asal].nama} saat ${p.nama} melarikan diri.`); }
  return a.length ? [`${a.map(x => x.nama).join(', ')} tertinggal dan disita desa`] : [];
}
export function pulangkan(G) {
  const a = hilang(G).filter(x => x.hilang.kabur);
  for (const x of a) { x.hilang = null; tulis(G, x, 'Dikembalikan desa kepada keluarganya.'); }
  return a.map(x => `${x.nama} kembali ke rumahmu`);
}

// ---------- Merebut kembali ----------
export const peluangLacak = G => Math.round(jepit(40 + pemain(G).atr.wawasan * 0.5, 40, 90));
export function lacak(G, id) {
  const p = pemain(G), x = G.pusaka[id];
  if (sisaAksi(G) < 1) return habis;
  if (!x?.hilang) return { galat: 'Pusaka itu tidak hilang.' };
  if (p.umur < 14) return { galat: 'Kamu masih terlalu muda untuk mencarinya. Tunggu sampai usia 14.' };
  if (x.hilang.cara === 'sita') { G.aksi++; G.antre.unshift({ id: 'pusaka_gudang', ctx: { pusaka: id, musuh: x.hilang.desa } }); return { mulai: true }; }
  if (p.ryo < BIAYA_LACAK) return { galat: `Informan minta ${BIAYA_LACAK} ${ISTILAH.uang}.` };
  G.aksi++; p.ryo -= BIAYA_LACAK;
  if (acak(G) * 100 >= peluangLacak(G)) return { judul: 'Jejak yang dingin', teks: `Tiga orang bersumpah pernah melihat ${x.nama}. Ketiganya menggambarkan benda yang berbeda.`, ubah: [`${ISTILAH.uang} -${BIAYA_LACAK}`, 'Belum ditemukan'] };
  let o = orang(G, x.hilang.oleh);
  if (!o?.hidup || o.id === p.id || G.regu.includes(o.id)) o = calonPencuri(G, x.hilang.desa) || calonPencuri(G);
  if (!o) return { judul: 'Jejak yang dingin', teks: 'Jejaknya berhenti di tepi sungai.', ubah: [`${ISTILAH.uang} -${BIAYA_LACAK}`] };
  x.hilang.oleh = o.id;
  G.antre.unshift({ id: 'pusaka_rebut', ctx: { pusaka: id, target: o.id, musuh: o.desa === 'lembah' ? undefined : o.desa } });
  return { mulai: true };
}
function calonPencuri(G, desa) {
  const p = pemain(G), a = hidup(G).filter(o => o.id !== p.id && o.umur >= 16 && o.umur < 60 && o.pangkat >= 1 && o.id !== p.pasangan && !p.anak.includes(o.id) && !p.ortu.includes(o.id) && !G.regu.includes(o.id) && (desa ? o.desa === desa : o.desa !== p.desa || p.buron));
  return a.length ? pilih(G, a) : null;
}

// ---------- Tiap musim dan pergantian generasi ----------
export function pusakaMusiman(G) {
  const p = pemain(G), x = dipakai(G);
  if (x) {
    const o = x.pemakai.find(q => q.id === p.id), dulu = legenda(x);
    o.musim++;
    const j = jabatan(G);
    if (j && p.jabatanTercatat !== j) { p.jabatanTercatat = j; tulis(G, x, `Menemani ${p.nama} menjadi ${{ okashira: ISTILAH.pemimpin, kepala: 'Kepala Klan', ketua: 'Ketua Sindikat' }[j]}.`); }
    if (!dulu && legenda(x)) { pasang(G, x.id); tulis(G, x, 'Orang mulai menyebutnya legenda.'); kenang(G, 7, `${x.nama} menjadi legenda di tangannya.`); G.antre.push({ id: 'pusaka_legenda', ctx: { pusaka: x.id } }); }
  }
  const a = milik(G);
  if (a.length && p.umur >= 16 && G.hitung - (G.terakhir.pusaka_dicuri ?? -30) >= 44 && peluang(G, 0.012 + a.length * 0.004)) {
    const t = calonPencuri(G), s = a.filter(q => q.id !== p.pusaka?.id);
    if (t) G.antre.push({ id: 'pusaka_dicuri', ctx: { pusaka: pilih(G, s.length ? s : a).id, target: t.id } });
  }
}
// Dipanggil sebelum G.pemain berganti ke pewaris.
export function wafatPusaka(G, lama, sebab) {
  const x = lama.pusaka && G.pusaka[lama.pusaka.id];
  if (x) tulis(G, x, `Dipakai ${lama.nama} sampai akhir. Ia ${sebab}.`);
}
export function warisPusaka(G, lama) {
  const p = pemain(G), x = lama.pusaka && G.pusaka[lama.pusaka.id];
  p.pusaka = null;
  if (lama.buron) pulangkan(G);
  if (x && !x.hilang && p.umur >= UMUR_PAKAI) pasang(G, x.id);
}

// ---------- Event ----------
export function pilihPusaka(G, jenis) {
  const a = jenis === 'pakai' ? [dipakai(G)].filter(Boolean) : jenis === 'temuan' ? milik(G).filter(x => x.temuan) : milik(G);
  return a.length ? pilih(G, a).id : null;
}
export const adaPusaka = (G, jenis) => (jenis === 'pakai' ? !!dipakai(G) : milik(G).some(x => jenis !== 'temuan' || x.temuan));
export function terapkanPusaka(G, k, n, c) {
  const p = pemain(G), x = G.pusaka[c.pusaka];
  if (k === 'pusakaAmbil') {
    if (penuh(G)) return [];
    const t = c.temu, y = tambah(G, { ...t, temuan: true, asal: t.dari ? `Direbut ${p.nama} dari ${t.dari}.` : `Ditemukan ${p.nama} dalam sebuah misi.` });
    return [`Pusaka baru: ${y.nama}`, ...(p.pusaka?.id === y.id ? [`Langsung dipakai: ${ketBonus(y)}`] : ['Disimpan di rumah'])];
  }
  if (!x) return [];
  if (k === 'pusakaHilang') { const t = orang(G, c.target); hilangkan(G, x, 'curi', { oleh: c.target, desa: t?.desa }); tulis(G, x, `Dicuri dari rumah ${p.nama}.`); return [`${x.nama} dicuri`]; }
  if (k === 'pusakaKembali') { x.hilang = null; tulis(G, x, `Direbut kembali oleh ${p.nama}.`); if (!p.pusaka) pasang(G, x.id); catat(G, `${x.nama} kembali ke keluargamu.`, 'pribadi'); kenang(G, 5, `Merebut kembali ${x.nama}.`); return [`${x.nama} kembali ke tanganmu`]; }
  if (k === 'pusakaLepas') { if (p.pusaka?.id === x.id) lepas(G); delete G.pusaka[x.id]; catat(G, `${x.nama} bukan lagi milik keluargamu.`, 'pribadi'); return [`${x.nama} dilepas selamanya`]; }
  if (k === 'pusakaTulis') { x.temuan = false; tulis(G, x, n.replace('{nama}', p.nama)); return [`Riwayat ${x.nama} bertambah`]; }
  return [];
}
terapkanPusaka.kunci = new Set(['pusakaAmbil', 'pusakaHilang', 'pusakaKembali', 'pusakaLepas', 'pusakaTulis']);
