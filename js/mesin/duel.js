// Duel ronde demi ronde. G.duel menyimpan duel yang sedang berjalan.
import { GERAK, JENIS, KEBIASAAN, TANDA, RONDE } from '../data/duel.js';
import { DESA, DESA_UTAMA } from '../data/dunia.js';
import { NAMA } from '../data/nama.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, punya, hidup, kuasa, kenang } from './keadaan.js';
import { dayaJurus, jurusTerlarang } from './aksi.js';
import { tambahEksposur, selesaiDuelEvent } from './event.js';
import { selesaiDuelMisi } from './babak.js';
import { kuatPemburu } from './buron.js';
import { catatPusaka, mungkinRampasan, DUEL_BESAR } from './pusaka.js';

export const MAKS_RONDE = 5, LUKA_MATI = 50;
const LIST = Object.keys(GERAK);

// Lawan tanpa catatan di dunia: pemburu bayaran dan jenderal.
export function lawanSemu(G, kuat, desa) {
  const jk = peluang(G, 0.5) ? 'L' : 'P', k = n => Math.round(jepit(kuat + n + bulat(G, -4, 4), 8, 98));
  return { nama: pilih(G, NAMA[jk]), jk, umur: bulat(G, 27, 48), rupa: bulat(G, 1, 1e6), klan: null, desa, pangkat: 3, rep: -10, stress: 20, sifat: [], atr: { tempur: k(0), teknik: k(-5), intrik: k(-5), wawasan: k(-8), karisma: k(-20) } };
}
const kebiasaan = (G, o) => {
  const s = o.sifat || [];
  if (s.includes('nekat') || s.includes('pendendam') || s.includes('ambisius')) return 'garang';
  if (s.includes('disiplin') || s.includes('setia') || s.includes('kasih')) return 'sabar';
  if (s.includes('paranoid') || s.includes('pragmatis')) return 'licik';
  return pilih(G, Object.keys(KEBIASAAN));
};

// sumber: { event, pilihan, ctx } atau { misi: true }
export function mulaiDuel(G, jenis, sumber) {
  const p = pemain(G), t = orang(G, sumber.ctx?.target);
  const l = t || (jenis === 'pemburu' ? lawanSemu(G, kuatPemburu(p), 'lembah') : lawanSemu(G, jenis === 'jenderal' ? 82 : kuasa(p), sumber.ctx?.musuh || pilih(G, DESA_UTAMA)));
  const s = sumber.misi ? G.misi.situasi : 0;
  const { nama, jk, umur, rupa, klan, desa, pangkat, rep, stress, sifat, atr } = l;
  const tenaga = { aku: 3 + (s >= 2 ? 1 : 0) - (s <= -2 ? 1 : 0) - (p.vit < 40 ? 1 : 0), dia: 3 + (Math.max(atr.tempur, atr.teknik, atr.intrik) >= 72 ? 1 : 0) };
  G.duel = {
    jenis, sumber, ronde: 1, tenaga, maks: { ...tenaga }, jurus: false, riwayat: [], gaya: kebiasaan(G, l),
    lawan: { id: t?.id || null, nama, jk, umur, rupa, klan, desa, pangkat, rep, stress, sifat: [...sifat], atr: { ...atr } },
  };
  siapkan(G);
  return { mulai: true };
}

// Lawan menentukan gerakannya lebih dulu, lalu pemain mendapat tanda yang belum tentu benar.
function siapkan(G) {
  const d = G.duel, b = KEBIASAAN[d.gaya], akhir = d.riwayat.slice(-2).map(r => r.aku);
  if (akhir.length === 2 && akhir[0] === akhir[1] && GERAK[akhir[0]] && peluang(G, 0.5)) d.niat = GERAK[akhir[0]].kalahDari; // gerakan yang diulang gampang dibaca
  else { let r = acak(G) * (b.serang + b.bertahan + b.tipu); d.niat = LIST.find(g => (r -= b[g]) < 0) || 'tipu'; }
  const terlihat = peluang(G, yakin(G) / 100) ? d.niat : pilih(G, LIST.filter(g => g !== d.niat));
  d.tanda = { gerak: terlihat, teks: pilih(G, TANDA[terlihat]) };
}
export const yakin = G => { const p = pemain(G), d = G.duel; return Math.round(jepit(52 + (p.atr.wawasan - d.lawan.atr.intrik) * 0.5 + (punya(p, 'paranoid') ? 6 : 0), 38, 82)); };

// Jurus terkuat yang biasa, dan satu jurus terlarang kalau ada.
export function jurusDuel(G) {
  const p = pemain(G), d = G.duel;
  if (d.jurus) return [];
  const daya = id => { const j = G.jurus[id]; return dayaJurus(G, j) * (j.fungsi === 'tunggal' ? 1.25 : 1) * ((j.eksposur[d.lawan.desa] || 0) >= 100 ? 0.5 : 1); };
  const urut = p.jurus.slice().sort((a, b) => daya(b) - daya(a));
  return [urut.find(i => !G.jurus[i].terlarang), // Di duel persahabatan, harga jurus terlarang tidak boleh sampai membunuh pemakainya.
    JENIS[d.jenis].mati || p.vitMaks > 4 ? urut.find(i => G.jurus[i].terlarang) : null].filter(Boolean).map(id => ({ id, persen: Math.round(jepit((p.atr.teknik - d.lawan.atr.teknik) / 80 + 0.25 + daya(id) / 45, 0.15, 0.88) * 100) }));
}
export const peluangKabur = G => Math.round(jepit(0.5 + (pemain(G).atr.intrik - G.duel.lawan.atr.intrik) / 70, 0.15, 0.9) * 100);

export function jawabDuel(G, aksi, jid) {
  const d = G.duel, p = pemain(G), dia = d.lawan, r = { aku: aksi, dia: d.niat, akuKena: 0, diaKena: 0 };
  if (aksi === 'menyerah') {
    if (!JENIS[d.jenis].mati) return akhiri(G, 'kalah', 'Kamu mengangkat tangan. Lawanmu menurunkan senjatanya lebih dulu.');
    if (acak(G) * 100 < peluangKabur(G)) return akhiri(G, 'kabur', 'Kamu melempar bom asap dan berlari sampai paru-parumu terbakar.');
    r.akuKena = 1; r.teks = 'Kamu berbalik untuk lari. Ia sudah menunggu itu.';
  } else if (aksi === 'jurus') {
    const x = jurusDuel(G).find(q => q.id === jid);
    if (!x) return { galat: 'Jurus itu tidak bisa dipakai sekarang.' };
    d.jurus = true; r.efek = jurusTerlarang(G, jid);
    if (acak(G) * 100 < x.persen) { r.diaKena = 2; r.teks = `${G.jurus[jid].nama} mengenainya telak.`; }
    else { r.teks = `${G.jurus[jid].nama} meleset sejengkal.`; if (d.niat === 'serang') { r.akuKena = 1; r.teks += ' Serangannya tidak.'; } }
    if (DESA_UTAMA.includes(dia.desa) && dia.desa !== p.desa) tambahEksposur(G, jid, dia.desa, 8, true);
  } else {
    const A = GERAK[aksi], B = GERAK[d.niat];
    if (!A) return { galat: 'Gerakan tidak dikenal.' };
    r.teks = pilih(G, RONDE[aksi][d.niat]);
    // kena: gerakan benar biasanya mengenai lawan; selisih atribut menentukan tangkisan dan pukulan telak.
    const kena = (x, gx, y, gy) => { const s = x.atr[gx.atribut] - y.atr[gy.atribut]; return peluang(G, jepit(0.1 - s / 90, 0.03, 0.4)) ? 0 : peluang(G, jepit(0.12 + s / 110, 0.04, 0.45)) ? 2 : 1; };
    if (A.kalahkan === d.niat) r.diaKena = kena(p, A, dia, B);
    else if (A.kalahDari === d.niat) r.akuKena = kena(dia, B, p, A);
    else if (aksi !== 'bertahan') { if (peluang(G, jepit(0.5 + (p.atr[A.atribut] - dia.atr[A.atribut]) / 70, 0.1, 0.9))) r.diaKena = 1; else r.akuKena = 1; }
    r.seri = aksi === d.niat;
  }
  d.tenaga.aku = Math.max(0, d.tenaga.aku - r.akuKena); d.tenaga.dia = Math.max(0, d.tenaga.dia - r.diaKena);
  d.riwayat.push(r);
  if (p.vit <= 0 || p.vitMaks <= 0) return akhiri(G, 'kalah', r.teks);
  if (d.tenaga.dia === 0) return akhiri(G, 'menang', r.teks);
  if (d.tenaga.aku === 0) return akhiri(G, 'kalah', r.teks);
  if (d.ronde >= MAKS_RONDE) return akhiri(G, d.tenaga.aku > d.tenaga.dia ? 'menang' : d.tenaga.aku < d.tenaga.dia ? 'kalah' : 'seri', r.teks);
  d.ronde++;
  siapkan(G);
  return { mulai: true };
}

function akhiri(G, hasil, teks) {
  const d = G.duel;
  G.duel = null;
  const efek = d.riwayat.flatMap(r => r.efek || []);
  if (hasil === 'menang') { const p = pemain(G); p.menangDuel = (p.menangDuel || 0) + 1; }
  if (hasil === 'menang' && DUEL_BESAR.includes(d.jenis)) { kenang(G, d.jenis === 'pemburu' ? 3 : 6, `Mengalahkan ${d.lawan.nama} dalam duel${d.jenis === 'pemburu' ? ' melawan pemburu bayaran' : ''}.`); catatPusaka(G, `Bersama ${pemain(G).nama} mengalahkan ${d.lawan.nama}.`); mungkinRampasan(G, d.jenis, d.lawan); }
  if (d.lawan.id && hasil !== 'kabur') { const o = orang(G, d.lawan.id); if (o?.hidup && JENIS[d.jenis].mati && hasil === 'menang') o.cedera = G.hitung + 3; }
  return d.sumber.misi ? selesaiDuelMisi(G, hasil, teks, d, efek) : selesaiDuelEvent(G, hasil, teks, d, efek);
}

// Label untuk tombol sebelum duel dimulai.
export function beratDuel(G, jenis, target, musuh) {
  const p = pemain(G), o = orang(G, target), rata = x => (x.tempur + x.teknik + x.intrik) / 3 * 0.6 + Math.max(x.tempur, x.teknik, x.intrik) * 0.4;
  const s = rata(p.atr) - (o ? rata(o.atr) : jenis === 'pemburu' ? kuatPemburu(p) - 2 : jenis === 'jenderal' ? 79 : kuasa(p));
  return s >= 8 ? 'Unggul' : s >= -8 ? 'Seimbang' : s >= -20 ? 'Sulit' : 'Nekat';
}
// Lawan pertandingan: shinobi nyata dari desa lain yang kekuatannya paling dekat.
export const pesaing = G => { const p = pemain(G); return hidup(G).filter(o => DESA_UTAMA.includes(o.desa) && o.desa !== p.desa && o.pangkat >= 1 && o.umur >= 15 && o.umur <= 48).sort((a, b) => Math.abs(kuasa(a) - kuasa(p)) - Math.abs(kuasa(b) - kuasa(p))).slice(0, 6); };
