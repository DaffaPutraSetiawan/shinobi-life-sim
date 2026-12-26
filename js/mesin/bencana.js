// Kejadian besar dunia: wabah, paceklik, dan Turnamen Lima Tahunan.
// G.krisis = { jenis: 'wabah', sejak, kena: { desa: sisaMusim }, sembuh, tutup, korban } atau { jenis: 'paceklik', sejak, sisa }
import { DESA, DESA_UTAMA, KLAN } from '../data/dunia.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, hidup, kuasa, catat, kenang, hub } from './keadaan.js';
import { matikan } from './dunia.js';
import { tambahBuruan } from './buron.js';

const JEDA_KRISIS = 24, SEMUA = Object.keys(DESA);
export function krisisDi(G, desa = pemain(G).desa) { const k = G.krisis; return !k ? null : k.jenis === 'paceklik' ? 'paceklik' : k.kena[desa] > 0 ? 'wabah' : null; }
export const adaWabah = G => G.krisis?.jenis === 'wabah';
// Pengaruh ke harga dan bayaran.
export const kaliBiaya = G => (krisisDi(G) === 'paceklik' ? 1.8 : 1);
export const kaliTabib = G => (krisisDi(G) === 'wabah' ? 2 : 1);
export const kaliBayar = (G, desa) => (G.krisis?.jenis === 'paceklik' ? 0.85 : 1) * (G.krisis?.tutup?.includes(desa) ? 0.9 : 1);

// ---------- Dunia ----------
export function mulaiKrisis(G, jenis, desa) {
  if (jenis === 'wabah') { G.krisis = { jenis, sejak: G.hitung, kena: { [desa]: bulat(G, 4, 7) }, sembuh: [], tutup: [], korban: 0, kartu: [] }; catat(G, `Wabah pecah di ${DESA[desa].nama}. Pintu rumah yang sakit ditandai kain merah.`, 'duka'); }
  else { G.krisis = { jenis, sejak: G.hitung, sisa: bulat(G, 4, 6), korban: 0, kartu: [] }; catat(G, 'Panen gagal di mana-mana. Harga beras naik dua kali lipat dalam sebulan.', 'duka'); }
}
export function lawanWabah(G, desa, n) { const k = G.krisis; if (k?.jenis === 'wabah' && k.kena[desa]) k.kena[desa] = Math.max(1, k.kena[desa] - n); }
function akhiriKrisis(G) {
  const k = G.krisis, w = k.jenis === 'wabah';
  catat(G, w ? `Wabah berakhir. ${k.korban ? `${k.korban} orang tidak sempat melihat kain merahnya diturunkan.` : 'Tidak ada korban jiwa, dan tabib masih tidak percaya.'}` : 'Panen pertama masuk lumbung. Orang makan pelan-pelan, supaya lama.', w ? 'duka' : 'kabar');
  if (pemain(G).hidup && pemain(G).umur >= 6 && pemain(G).krisisTahu === k.sejak) kenang(G, 3, w ? `Selamat dari wabah besar${k.korban > 2 ? ` yang menewaskan ${k.korban} orang` : ''}.` : 'Melewati paceklik panjang.');
  G.krisis = null; G.krisisAkhir = G.hitung;
}
export function krisisDunia(G) {
  const k = G.krisis, p = pemain(G);
  if (!k) {
    if (G.hitung - (G.krisisAkhir ?? 4) < JEDA_KRISIS || !peluang(G, 0.032)) return;
    if (peluang(G, G.era === 'perang' ? 0.35 : 0.5)) mulaiKrisis(G, 'wabah', pilih(G, SEMUA)); else mulaiKrisis(G, 'paceklik');
    return;
  }
  if (k.jenis === 'paceklik') {
    for (const d of DESA_UTAMA) G.desa[d].kas = Math.max(0, G.desa[d].kas - 45);
    for (const x of Object.keys(KLAN)) G.klan[x].puas = jepit(G.klan[x].puas - 1.5, 0, 100);
    G.bara = jepit(G.bara + 1, 0, 100);
    if (--k.sisa <= 0) akhiriKrisis(G);
    return;
  }
  const keluarga = new Set([p.id, p.pasangan, ...p.anak]); // keluarga inti punya kartunya sendiri
  for (const d of Object.keys(k.kena)) {
    for (const o of hidup(G)) if (o.desa === d && !keluarga.has(o.id) && peluang(G, o.umur > 50 ? 0.03 : o.umur < 15 ? 0.005 : 0.011)) { matikan(G, o, 'meninggal karena wabah'); k.korban++; }
    if (!k.tutup.includes(d)) for (const x of SEMUA) if (!k.kena[x] && !k.sembuh.includes(x) && !k.tutup.includes(x) && peluang(G, 0.09)) { k.kena[x] = bulat(G, 3, 6); catat(G, `Wabah sampai ke ${DESA[x].nama}.`, 'duka'); }
    if (--k.kena[d] <= 0) { delete k.kena[d]; k.sembuh.push(d); if (Object.keys(k.kena).length) catat(G, `Kain merah terakhir di ${DESA[d].nama} diturunkan.`); }
  }
  if (!Object.keys(k.kena).length) akhiriKrisis(G);
}

// ---------- Pemain ----------
const dekat = G => { const p = pemain(G); return [p.pasangan, ...p.anak].map(i => orang(G, i)).filter(o => o?.hidup && o.desa === p.desa); };
export function krisisPemain(G) {
  const p = pemain(G), k = G.krisis, di = krisisDi(G), antre = (id, ctx = {}) => { if (!G.antre.some(a => a.id === id)) G.antre.push({ id, ctx }); };
  if (p.timbun && G.hitung - p.timbun >= 2) { antre('paceklik_jual'); }
  if (!di || p.umur < 12) return;
  if (p.krisisTahu !== k.sejak) { p.krisisTahu = k.sejak; antre(di === 'wabah' ? 'wabah_mulai' : 'paceklik_mulai'); return; }
  if (di === 'wabah') {
    if (p.kebal !== k.sejak && peluang(G, 0.22)) {
      const n = Math.min(bulat(G, 8, 16), Math.max(0, Math.floor(p.vit) - 6)); p.kebal = k.sejak; p.vit -= n;
      catat(G, `Kamu demam dua minggu karena wabah. Vitalitas -${n}, dan kamu tidak akan tertular lagi.`, 'pribadi');
    }
    const a = dekat(G);
    if (a.length && p.lindung !== k.sejak && G.hitung - (G.terakhir.wabah_sakit ?? -9) >= 3 && peluang(G, 0.2)) return antre('wabah_sakit', { target: pilih(G, a).id });
  }
  const sisa = (di === 'wabah' ? ['wabah_sumur', 'wabah_gerbang'] : ['paceklik_karavan', 'paceklik_pintu']).filter(x => !k.kartu.includes(x));
  if (sisa.length && !G.antre.length && peluang(G, 0.4)) { const x = pilih(G, sisa); k.kartu.push(x); antre(x); }
}

// ---------- Turnamen Lima Tahunan ----------
export const musimTurnamen = G => G.musim === 1 && G.tahun % 5 === 0;
export const sedangTurnamen = G => !!G.turnamen && G.turnamen.tahun === G.tahun && G.musim === 1;
const peserta = G => { const p = pemain(G); return hidup(G).filter(o => o.id !== p.id && DESA_UTAMA.includes(o.desa) && o.pangkat >= 1 && o.umur >= 15 && o.umur <= 52); };
export const tuanTurnamen = tahun => DESA_UTAMA[(tahun / 5) % 3];
export function turnamenDunia(G) {
  if (G.musim === 0 && G.tahun % 5 === 0) catat(G, `Undangan Turnamen Lima Tahunan disebar. Musim panas nanti arenanya di ${DESA[tuanTurnamen(G.tahun)].nama}, dan semua perang berhenti selama semusim.`);
  if (G.turnamen && !G.turnamen.juara) juaraLain(G); // tahun lalu pemain tidak sempat ikut, misalnya masih di akademi
  if (musimTurnamen(G)) G.turnamen = { tahun: G.tahun, tuan: tuanTurnamen(G.tahun), juara: null, sudah: [] };
}
export function turnamenPemain(G) {
  const p = pemain(G);
  if (!sedangTurnamen(G) || G.turnamen.juara) return;
  if (p.umur >= 15 && p.umur <= 60 && p.pangkat >= 1) G.antre.push({ id: p.buron ? 'turnamen_topeng' : 'turnamen_undangan', ctx: { tuan: G.turnamen.tuan } });
  else juaraLain(G); // belum cukup umur: pemenangnya langsung diumumkan
}
function juaraLain(G, id) {
  const t = G.turnamen, p = pemain(G), o = orang(G, id) || peserta(G).map(x => [x, kuasa(x) * (0.8 + acak(G) * 0.4)]).sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!t || t.juara || !o) return;
  t.juara = o.nama; o.rep = jepit(o.rep + 12, -100, 100);
  const siapa = p.anak.includes(o.id) ? 'anakmu' : p.pasangan === o.id ? 'pasanganmu' : (p.lulusan || []).some(r => r.id === o.id) || p.didik?.id === o.id ? 'muridmu' : null;
  catat(G, `${o.nama}${siapa ? `, ${siapa},` : ` dari ${DESA[o.desa].nama}`} menjuarai Turnamen Lima Tahunan di ${DESA[t.tuan].nama}.`, siapa ? 'pribadi' : 'kabar');
  if (siapa && p.hidup) kenang(G, 6, `Menyaksikan ${o.nama}, ${siapa.replace('mu', 'nya')}, menjuarai Turnamen Lima Tahunan.`);
}
// Lawan makin berat tiap babak. Di final, salah satu dari tiga peserta terkuat.
function lawanTurnamen(G, babak) {
  const p = pemain(G), t = G.turnamen, a = peserta(G).filter(o => !t.sudah.includes(o.id) && o.id !== p.pasangan && !p.anak.includes(o.id) && !p.ortu.includes(o.id));
  if (!a.length) return null;
  const incar = kuasa(p) + (babak === 1 ? -9 : 0);
  return pilih(G, babak === 3 ? a.sort((x, y) => kuasa(y) - kuasa(x)).slice(0, 3) : a.sort((x, y) => Math.abs(kuasa(x) - incar) - Math.abs(kuasa(y) - incar)).slice(0, 4));
}

export function terapkanBencana(G, k, n, c) {
  const p = pemain(G), q = G.krisis;
  if (k === 'wabahLawan') { const di = krisisDi(G) === 'wabah'; lawanWabah(G, p.desa, n); return di ? [n > 4 ? `Wabah di ${DESA[p.desa].nama} mereda` : 'Wabah lebih cepat reda'] : []; }
  if (k === 'wabahSebar') { const a = q?.jenis === 'wabah' ? SEMUA.filter(d => !q.kena[d] && !q.sembuh.includes(d)) : []; if (!a.length || !peluang(G, 0.5)) return ['Tidak ada yang tahu ke mana mereka pergi']; const d = pilih(G, a); q.kena[d] = bulat(G, 3, 5); catat(G, `Wabah sampai ke ${DESA[d].nama}.`, 'duka'); return [`Wabah sampai ke ${DESA[d].nama}`]; }
  if (k === 'lindungi') { p.lindung = q?.sejak; return ['Keluargamu aman dari wabah ini']; }
  if (k === 'keluargaWafat') { const o = orang(G, c.target); if (!o?.hidup) return []; matikan(G, o, 'meninggal karena wabah'); return [`${o.nama} meninggal`]; }
  if (k === 'paceklikLawan') { if (q?.jenis === 'paceklik') q.sisa = Math.max(1, q.sisa - n); return ['Paceklik sedikit lebih ringan']; }
  if (k === 'timbun') { p.timbun = n ? G.hitung : null; return n ? ['Beras tersimpan di gudang'] : []; }
  if (k === 'hubSemua') { if (p.buron) return []; for (const d of DESA_UTAMA) if (d !== p.desa) { const h = hub(G, p.desa, d); h.nilai = jepit(h.nilai + n, -100, 100); } return ['Hubungan dengan semua desa membaik']; }
  const t = G.turnamen;
  if (!t) return [];
  if (k === 'turnamenBabak') { const o = lawanTurnamen(G, n); if (!o) { juaraLain(G); return []; } t.sudah.push(o.id); G.antre.unshift({ id: `turnamen_${n}`, ctx: { target: o.id, musuh: o.desa, tuan: t.tuan } }); return n > 1 ? [n === 3 ? 'Lolos ke final' : 'Lolos ke semifinal'] : []; }
  if (k === 'turnamenSelesai') { juaraLain(G, n === 'lawan' ? c.target : null); return t.juara && t.juara !== p.nama ? [`Juaranya ${t.juara}`] : []; }
  if (k === 'turnamenJuara') {
    t.juara = p.nama; p.juara = (p.juara || 0) + 1;
    catat(G, `Kamu menjuarai Turnamen Lima Tahunan di ${DESA[t.tuan].nama}.`, 'pribadi'); kenang(G, 8, `Menjuarai Turnamen Lima Tahunan di ${DESA[t.tuan].nama}.`);
    return ['Juara Turnamen Lima Tahunan', ...(p.buron ? ['Topengmu terlepas saat upacara', ...tambahBuruan(G, 90)] : [])];
  }
  return [];
}
terapkanBencana.kunci = new Set(['wabahLawan', 'wabahSebar', 'lindungi', 'keluargaWafat', 'paceklikLawan', 'timbun', 'hubSemua', 'turnamenBabak', 'turnamenSelesai', 'turnamenJuara']);
