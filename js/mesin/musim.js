// Tombol "Musim Berikutnya": menggerakkan dunia, tubuh pemain, keluarga, lalu event.
import { ISTILAH, DESA } from '../data/dunia.js';
import { bulat, peluang, jepit } from './acak.js';
import { orang, pemain, hidup, punya, fase, catat, lahirkan, ATR, umurBulat, PANGKAT_NAMA, kenang } from './bantu.js';
import { tickDunia, matikan, bentukRegu, segarkanPapan, bahayaTua, tambahDendam } from './dunia.js';
import { undiEvent } from './event.js';
import { politikMusiman } from './politik.js';
import { okashiraMusiman } from './okashira.js';
import { sindikatMusiman } from './sindikat.js';
import { mataMusiman } from './mata.js';
import { anakMusiman, bekal, beriBekal } from './anak.js';
import { gemaMusiman } from './gema.js';
import { ceritaMusiman, warisCerita } from './cerita.js';
import { krisisPemain, turnamenPemain, kaliBiaya } from './bencana.js';
import { ringkasHidup } from './kisah.js';
import { panduanMusiman } from './panduan.js';
import { cekTarget, tutupTarget, warisTarget } from './target.js';
import { muridMusiman, warisMurid } from './murid.js';
import { pusakaMusiman, bonusPusaka, wafatPusaka, warisPusaka } from './pusaka.js';
import { segarkanGelap, curigaMusiman } from './gelap.js';
import { buronMusiman, pulangkanPewaris } from './buron.js';

export const biayaHidup = (G, p = pemain(G)) => (p.umur < 12 ? 0 : Math.round(biayaDasar(p) * kaliBiaya(G)));
const biayaDasar = p => (10 + (p.buron ? 8 : Math.max(0, p.pangkat - 1) * 18) + (p.pasangan ? 12 : 0) + p.anak.length * 10 + Math.round(Math.max(0, p.ryo - 500) * 0.04)); // makin kaya, makin besar rumah tangganya

function tubuhPemain(G) {
  const p = pemain(G);
  p.umur += 0.25;
  p.vit = Math.min(p.vitMaks, p.vit + 5 + bonusPusaka(G, 'sehat'));
  p.stress = jepit(p.stress - 3 - bonusPusaka(G, 'tenang'), 0, 100);
  if (p.umur % 1 === 0 && p.umur > 40) { p.atr.tempur = Math.max(1, p.atr.tempur - (p.umur > 50 ? 1.5 : 1)); p.vitMaks -= 1; p.vit = Math.min(p.vit, p.vitMaks); }
  if (p.umur === 12 && p.pangkat === 0) { p.pangkat = 1; catat(G, 'Kamu lulus akademi dan menjadi Genin.', 'pribadi'); }
  const b = biayaHidup(G);
  if (p.umur >= 12) {
    if (!p.buron) p.ryo += p.pangkat * 10; // tunjangan pangkat
    if (p.ryo < b) { p.ryo = 0; p.stress = jepit(p.stress + 8, 0, 100); if (!G.bokek) catat(G, 'Uangmu tidak cukup untuk biaya hidup. Stress naik tiap musim sampai kamu punya penghasilan lagi.', 'pribadi'); G.bokek = true; } else { p.ryo -= b; G.bokek = false; }
  }
  if (p.umur % 1 === 0 && p.umur > 50 && p.rep) p.rep -= Math.sign(p.rep);
  // Anak
  const s = orang(G, p.pasangan);
  if (s && s.desa === p.desa) {
    const ibu = p.jk === 'P' ? p : s;
    if (ibu.umur < 43 && p.anak.length < 4 && peluang(G, (p.anak.length ? 0.04 : 0.1) + (G.musimBersama ? 0.28 : 0))) {
      const k = lahirkan(G, p, s);
      catat(G, `${k.nama}, anakmu, lahir.`, 'pribadi'); kenang(G, 4, `${k.nama}, anaknya, lahir.`);
      G.antre.push({ id: 'lahir', ctx: { anak: k.id } });
    }
  }
  G.musimBersama = false;
  if (p.vit <= 0 || p.vitMaks <= 0) matikan(G, p, 'meninggal karena tubuhnya menyerah');
  else if (peluang(G, bahayaTua(p) * (p.vitMaks < 60 ? 1.6 : 1))) matikan(G, p, 'meninggal dengan tenang karena usia');
}

export function musimBerikutnya(G) {
  if (G.gugur || G.tamat) return;
  // Masa akademi berjalan per tahun supaya tidak terlalu panjang; setelah itu per musim.
  do { tickDunia(G); tubuhPemain(G); } while (!G.gugur && fase(pemain(G)) === 'akademi' && pemain(G).umur % 1 !== 0);
  G.aksi = 0; G.bakar = false;
  if (G.gugur) return;
  const p = pemain(G);
  bentukRegu(G);
  segarkanPapan(G);
  politikMusiman(G);
  okashiraMusiman(G);
  sindikatMusiman(G);
  mataMusiman(G);
  pusakaMusiman(G);
  muridMusiman(G);
  panduanMusiman(G);
  krisisPemain(G);
  turnamenPemain(G);
  cekTarget(G);
  curigaMusiman(G);
  buronMusiman(G);
  segarkanGelap(G);
  anakMusiman(G);
  ceritaMusiman(G);
  gemaMusiman(G);
  if (p.stress >= 100) G.antre.push({ id: 'runtuh', ctx: {} });
  else if (!G.antre.length && peluang(G, fase(p) === 'akademi' ? 1 : 0.5)) undiEvent(G);
}

export const calonPewaris = G => orang(G, G.gugur?.id ?? G.pemain).anak.map(i => orang(G, i)).filter(o => o?.hidup).sort((a, b) => b.umur - a.umur);

function tutupBuku(G) {
  const o = orang(G, G.gugur.id);
  tutupTarget(G);
  if (!G.silsilah.some(s => s.id === o.id)) G.silsilah.push({ ...ringkasHidup(G, o), id: o.id, nama: o.nama, umur: umurBulat(o), sebab: G.gugur.sebab, pangkat: o.buron ? 'Buronan' : PANGKAT_NAMA[o.pangkat], rep: Math.round(o.rep), tahun: G.tahun, jurus: o.jurus.map(j => G.jurus[j]?.nama).filter(Boolean), pusaka: G.pusaka[o.pusaka?.id]?.nama || null, murid: [...(o.lulusan || []).filter(r => r.status !== 'putus').map(r => ({ nama: r.nama, status: r.status })), ...(o.didik ? [{ nama: o.didik.nama, status: 'didik' }] : [])] });
}
export function akhiri(G) { tutupBuku(G); G.tamat = true; G.antre = []; }

export function lanjutPewaris(G, id) {
  const lama = orang(G, G.gugur.id), p = orang(G, id);
  tutupBuku(G);
  const sebab = G.gugur.sebab, isiBekal = bekal(G, p); // dihitung selagi orang tuanya masih tercatat sebagai pemain
  wafatPusaka(G, lama, sebab);
  G.gugur = null; G.antre = []; G.pemain = id; G.generasi++; G.regu = []; G.papan = []; G.calon = []; G.aksi = 0; G.bakar = false;
  // Generasi baru: ingatan kartu dikurangi separuh, bukan dihapus.
  for (const k of Object.keys(G.kali || {})) G.kali[k] = Math.floor(G.kali[k] / 2);
  for (const k of ['ujian_sifat', 'janji_kecil', 'berpasangan', 'senja']) delete G.terakhir[k];
  const saudara = lama.anak.filter(i => i !== id && orang(G, i)?.hidup).length;
  p.ryo += Math.round(lama.ryo / (saudara + 1));
  p.rep = jepit(p.rep + Math.round((lama.buron ? Math.max(0, lama.rep) : lama.rep) * (isiBekal.nama ? 0.4 : 0)), -100, 100);
  p.gulungan = lama.jurus.filter(j => !p.jurus.includes(j)).concat(lama.gulungan || []);
  for (const d of lama.dendam) if (orang(G, d.id)?.hidup) tambahDendam(p, orang(G, d.id), d.sebab);
  // Keluarga korban orang tuamu kini mengincarmu juga.
  for (const o of hidup(G)) if (o.id !== id && o.dendam.some(d => d.id === lama.id)) tambahDendam(o, p, `mewarisi darah ${lama.nama}`);
  p.relasi = {};
  for (const [k, r] of Object.entries(lama.relasi)) if (r.trust >= 60 && orang(G, k)?.hidup && k !== id) p.relasi[k] = { trust: Math.round(r.trust * 0.5), rival: 0 };
  catat(G, `${lama.nama} ${sebab}. ${p.nama} melanjutkan nama keluarga.`, 'pribadi');
  if (lama.buron) {
    const diLembah = p.desa === 'lembah', asal = lama.buron.asal;
    pulangkanPewaris(G, p, asal);
    if (diLembah) catat(G, `${p.nama} pulang ke ${DESA[asal].nama}. Desa memutuskan bahwa kesalahan ${lama.nama} berhenti pada ${lama.nama}.`, 'pribadi');
  } else if (p.desa === 'lembah') p.desa = lama.desa;
  // Jabatan tidak diwariskan. Pewaris hanya mendapat dukungan awal dari nama keluarganya.
  // Kalau ia sudah menjabat dengan usahanya sendiri, kursinya tetap miliknya.
  const orangTuaKepala = lama.klan && G.klan[lama.klan].kepala === lama.id, sudahKepala = p.klan && G.klan[p.klan].kepala === id;
  const sudahOkashira = Object.values(G.desa).some(x => x.pemimpin === id);
  if (sudahOkashira || sudahKepala) (p.gelar ??= []).push(sudahOkashira ? ISTILAH.pemimpin : 'Kepala Klan');
  if (sudahOkashira) for (const x of Object.values(G.klan)) if (x.kepala === id) x.kepala = null; // pemain hanya memegang satu jabatan
  for (const x of Object.values(G.desa)) if (x.pemimpin === lama.id) x.pemimpin = null;
  for (const x of Object.values(G.klan)) if (x.kepala === lama.id) x.kepala = null;
  for (const x of Object.values(G.klan)) x.simpati = 0;
  if (G.geng?.ketua === lama.id) G.geng.ketua = null;
  G.mata = {}; p.tantangKetua = null;
  p.janji = null; p.mosi = null; G.kursiDesa = null;
  p.dukungan = sudahKepala || sudahOkashira ? 50 : Math.round((orangTuaKepala ? 25 : 0) + (lama.dukungan || 0) * 0.2); p.tantang = null; p.keputusan = null; G.kursi = null;
  // Pewaris yang masih balita: dunia berjalan sampai ia cukup umur masuk akademi.
  while (p.umur < 6) { tickDunia(G); p.umur += 0.25; if (!p.hidup) break; }
  if (p.umur < 12 && p.umur % 1) { do { tickDunia(G); p.umur += 0.25; } while (p.umur % 1); }
  if (p.umur === 12 && !p.pangkat) p.pangkat = 1;
  p.stress = jepit(p.stress + 10, 0, 90); beriBekal(G, p, isiBekal);
  p.curiga = lama.buron ? 0 : Math.round((lama.curiga || 0) * 0.2); // nama keluarga ikut dicurigai
  kenang(G, 6, `Mewarisi nama keluarga dari ${lama.nama}.`);
  warisPusaka(G, lama);
  warisMurid(G, lama);
  warisTarget(G, lama);
  warisCerita(G);
  bentukRegu(G); segarkanPapan(G); segarkanGelap(G);
}
