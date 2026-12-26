// Jalur buronan: kabur, nilai buruan, pemburu bayaran, dan jalan pulang.
import { DESA, ISTILAH } from '../data/dunia.js';
import { acak, peluang, pilih, jepit, bulat } from './acak.js';
import { orang, pemain, rel, catat, musuhPerang, kenang } from './keadaan.js';
import { bentukRegu, segarkanPapan } from './dunia.js';
import { turunOkashira } from './okashira.js';
import { turunKepala } from './politik.js';
import { turunKetua, isKetua } from './sindikat.js';
import { tinggalkan, pulangkan } from './pusaka.js';
import { tinggalkanMurid } from './murid.js';

export const TRUST_IKUT = 70, TRUST_REKAN = 80;
const anakIkut = (G, p) => p.anak.map(i => orang(G, i)).filter(o => o?.hidup && o.umur < 18);

// Siapa yang ikut kalau pemain kabur sekarang. Dipakai juga untuk memberi tahu pemain sebelum memilih.
export function yangIkut(G) {
  const p = pemain(G), s = orang(G, p.pasangan), ikut = !!s && s.desa === p.desa && rel(p, s.id).trust >= TRUST_IKUT;
  // Duda/janda selalu membawa anaknya sendiri.
  const anak = !s || ikut ? anakIkut(G, p) : [];
  const rekan = G.regu.map(i => orang(G, i)).filter(o => !o.pasangan && rel(p, o.id).trust >= TRUST_REKAN);
  return { pasangan: ikut ? s : null, ditinggal: s && !ikut ? s : null, anak, rekan };
}
export function ringkasIkut(G) {
  const y = yangIkut(G), n = [...(y.pasangan ? [y.pasangan.nama] : []), ...y.anak.map(o => o.nama), ...y.rekan.map(o => o.nama)], p = pemain(G);
  return `Jadi buronan. ${n.length ? 'Ikut: ' + n.join(', ') + '.' : 'Kamu pergi sendirian.'}${y.ditinggal ? ` ${y.ditinggal.nama} tinggal (Trust ${rel(p, y.ditinggal.id).trust}, butuh ${TRUST_IKUT}).` : ''}`;
}

export function kabur(G) {
  const p = pemain(G), y = yangIkut(G), u = [], asal = p.desa;
  turunOkashira(G); turunKepala(G);
  p.buron = { asal, nilai: 100 + p.pangkat * 50 + Math.round((p.curiga || 0) / 2), sejak: G.hitung, pemimpin: G.desa[asal].pemimpin, tolak: -99 };
  for (const o of [p, y.pasangan, ...y.anak, ...y.rekan]) if (o) o.desa = 'lembah';
  p.curiga = 0; p.panas = 0; p.tandaCuriga = [];
  p.rep = jepit(p.rep - 25, -100, 100);
  for (const i of p.anak) { const o = orang(G, i); if (o?.hidup && o.desa === asal) o.rep = jepit(o.rep - 15, -100, 100); }
  G.antre = G.antre.filter(a => !['tertangkap', 'selidik', 'tatapan', 'wajib'].includes(a.id));
  G.gelap = []; G.calon = []; G.regu = y.rekan.map(o => o.id);
  bentukRegu(G); segarkanPapan(G);
  catat(G, `Kamu melarikan diri dari ${DESA[asal].nama}. Namamu masuk ${ISTILAH.buron}.`, 'perang'); kenang(G, 9, `Melarikan diri dari ${DESA[asal].nama} dan jadi buronan.`);
  u.push(`Nilai buruan ${p.buron.nilai} ${ISTILAH.uang}`, 'Reputasi -25');
  if (y.pasangan || y.anak.length) u.push(`${[y.pasangan, ...y.anak].filter(Boolean).map(o => o.nama).join(', ')} ikut bersamamu`);
  if (y.ditinggal) u.push(`${y.ditinggal.nama} tinggal di ${DESA[asal].nama}`);
  u.push(...tinggalkan(G, asal), ...tinggalkanMurid(G));
  if (y.rekan.length) u.push(`${y.rekan.map(o => o.nama).join(' dan ')} memilih ikut`);
  return u;
}

export function tambahBuruan(G, n) {
  const p = pemain(G);
  if (!p.buron) return [];
  const lama = p.buron.nilai;
  p.buron.nilai = Math.round(jepit(lama + n, 50, 1500));
  const d = p.buron.nilai - lama;
  return d ? [`Nilai buruan ${d > 0 ? '+' : ''}${d}`] : [];
}
// Kesulitan pemburu yang datang, sebanding dengan nilai buruan.
export const kuatPemburu = p => Math.round(jepit(Math.max(30 + p.buron.nilai / 13, Math.max(p.atr.tempur, p.atr.intrik) * 0.6 + p.buron.nilai / 40), 30, 96));

export function buronMusiman(G) {
  const p = pemain(G);
  if (!p.buron) return;
  if (!p.beraksi) tambahBuruan(G, -Math.max(6, p.buron.nilai * 0.03));
  p.beraksi = false;
  const penjual = G.regu.map(i => orang(G, i)).find(o => rel(p, o.id).trust < 22 && peluang(G, 0.08));
  if (penjual) catat(G, `${penjual.nama} menjual tempat persembunyianmu.`, 'duka');
  const jeda = G.hitung - (G.terakhir.pemburu_bayaran ?? -99);
  if (penjual || (jeda >= 5 && peluang(G, jepit(0.05 + p.buron.nilai / 2200, 0, 0.45) * (isKetua(G) ? 0.45 : 1)))) G.antre.push({ id: 'pemburu_bayaran', ctx: {} });
}

export const kuatSembunyi = p => Math.round(12 + p.atr.intrik / 4 + p.buron.nilai * 0.06);

// ---------- Pengampunan ----------
export const JEDA_AMPUN = 4;
export function faktorAmpun(G) {
  const p = pemain(G), b = p.buron, perang = musuhPerang(G, b.asal);
  const intel = perang.find(d => (G.intel[d]?.akurat || G.intel[d]?.sumber === 'mata') && G.hitung - G.intel[d].kapan < 4);
  return [
    { nama: 'Karisma', nilai: Math.round(p.atr.karisma * 0.4), ada: true },
    { nama: 'Waktu yang sudah berlalu', nilai: Math.min(20, Math.floor((G.hitung - b.sejak) / 4) * 2), ada: true },
    { nama: `${ISTILAH.pemimpin} yang memburumu sudah diganti`, nilai: 30, ada: G.desa[b.asal].pemimpin !== b.pemimpin },
    { nama: perang.length ? `Intel akurat tentang ${perang.map(d => DESA[d].nama).join(' atau ')}` : `Intel akurat tentang musuh saat ${DESA[b.asal].nama} berperang`, nilai: 45, ada: !!intel },
    { nama: 'Nilai buruan', nilai: -Math.round(b.nilai / 30), ada: true },
  ];
}
export const peluangAmpun = G => jepit(5 + faktorAmpun(G).reduce((s, f) => s + (f.ada ? f.nilai : 0), 0), 2, 95);
export const tebusan = p => p.buron.nilai;

// Status buronan tidak diwariskan: pewaris dan keluarganya pulang ke desa asal sebagai warga biasa.
const EVENT_BURON = ['pemburu_bayaran', 'kabar_rumah', 'pelarian', 'poster', 'api_unggun', 'tantang_ketua', 'pengkhianat', 'serbuan', 'upeti', 'anak_baru'];
export function pulangkanPewaris(G, p, asal) {
  const saudara = p.ortu.flatMap(i => [orang(G, i), ...(orang(G, i)?.anak || []).map(a => orang(G, a))]);
  for (const o of [p, orang(G, p.pasangan), ...p.anak.map(i => orang(G, i)), ...saudara]) if (o?.hidup && o.desa === 'lembah') o.desa = asal;
  p.buron = null; p.curiga = 0; p.panas = 0; p.tandaCuriga = [];
  G.antre = G.antre.filter(a => !EVENT_BURON.includes(a.id));
}

export function pulang(G) {
  const p = pemain(G), asal = p.buron.asal, u = [];
  turunKetua(G, 'Kamu meninggalkan sindikat dan berjalan pulang.');
  for (const o of [orang(G, p.pasangan), ...p.anak.map(i => orang(G, i))]) if (o?.hidup && o.desa === 'lembah') o.desa = asal;
  p.desa = asal; p.buron = null; p.curiga = 25; p.tandaCuriga = [];
  if (p.pangkat > 1) { p.pangkat--; }
  p.rep = jepit(p.rep + 15, -100, 100);
  G.antre = G.antre.filter(a => !EVENT_BURON.includes(a.id));
  G.regu = []; G.calon = [];
  bentukRegu(G); segarkanPapan(G);
  catat(G, `${DESA[asal].nama} mengampunimu. Kamu pulang dengan pangkat yang diturunkan dan banyak mata yang mengawasi.`, 'pribadi'); kenang(G, 7, `Diampuni dan pulang ke ${DESA[asal].nama}.`);
  u.push(`Kembali ke ${DESA[asal].nama}`, 'Reputasi +15', 'Kecurigaan awal 25', ...pulangkan(G));
  return u;
}
