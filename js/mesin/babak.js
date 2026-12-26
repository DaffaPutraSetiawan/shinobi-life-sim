// Misi bertahap. G.misi menyimpan misi yang sedang berjalan, jadi menutup browser di tengah misi tidak menghilangkannya.
import { BABAK, GAYA, CARA, CERITA, PERAN, SITUASI } from '../data/babak.js';
import { DESA, ATRIBUT, FUNGSI } from '../data/dunia.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { ATR, orang, pemain, punya, rel, ubahRel } from './keadaan.js';
import { matikan } from './dunia.js';
import { mulaiDuel, beratDuel } from './duel.js';
import { bonusPusaka } from './pusaka.js';
import { sisaAksi, dataMisi, sulitMisi, bonusJurus, jalankanMisi, tuntaskanMisi, jurusTerlarang } from './aksi.js';

export const bertahap = m => !!CERITA[dataMisi(m).id];
export const TRUST_TUGAS = 30;
const TERBAIK = o => ATR.slice().sort((a, b) => o.atr[b] - o.atr[a])[0];
export const peran = o => PERAN[TERBAIK(o)];
export const keahlian = TERBAIK;
export const namaSituasi = n => SITUASI[n + 3];

// Pintu masuk semua misi: Rank D dan C langsung selesai, sisanya masuk babak pertama.
export function berangkat(G, i, jid) {
  const m = G.papan[i];
  if (!m || !bertahap(m)) return jalankanMisi(G, i, jid);
  if (sisaAksi(G) < 1) return { galat: 'Aksi musim ini sudah habis.' };
  G.aksi++; pemain(G).beraksi = true;
  G.papan.splice(i, 1);
  G.misi = { m, jid: G.jurus[jid] ? jid : null, babak: 0, situasi: 0, tugas: [], pakai: false, lebih: false, ubah: [], lalu: null };
  siapkan(G);
  return { mulai: true };
}

function siapkan(G) {
  const s = G.misi, d = dataMisi(s.m);
  const lain = pilih(G, ATR.filter(a => a !== d.utama && a !== d.kedua));
  s.cara = [d.utama, d.kedua, lain].map(a => ({ a, v: bulat(G, 0, 1) }));
}

// Kemampuan pemain bersama regunya untuk satu atribut.
function mampu(G, m, a) {
  const p = pemain(G), regu = G.regu.map(i => orang(G, i));
  let n = regu.length ? p.atr[a] * 0.75 + regu.reduce((s, o) => s + o.atr[a], 0) / regu.length * 0.25 : p.atr[a];
  if (punya(p, 'nekat')) n += 3;
  if (m.musuh && p.dendam.some(x => x.desa === m.musuh)) n += 4;
  for (const o of regu) { const r = rel(p, o.id); if (r.trust >= 70) n += 1.5; if (r.trust < 25 && r.rival > 50) n -= 4; }
  if (p.vit < 30) n -= 8;
  return n;
}
const TAMBAH = [-3, 1, 6]; // babak puncak paling sulit
const persen = (G, n) => Math.round(jepit((n - sulitMisi(G.misi.m) - TAMBAH[G.misi.babak] + G.misi.situasi * 5 + 27) / 42, 0.05, 0.95) * 100);

// Perkiraan kasar untuk kartu misi, sebelum berangkat.
export function beratMisi(G, m) {
  const d = dataMisi(m), n = (mampu(G, m, d.utama) * 2 + mampu(G, m, d.kedua)) / 3 - sulitMisi(m);
  return n >= 8 ? 'Ringan' : n >= -4 ? 'Seimbang' : n >= -14 ? 'Sulit' : 'Nekat';
}

export function lihatBabak(G) {
  const s = G.misi, d = dataMisi(s.m), p = pemain(G), c = CERITA[d.id], musuh = DESA[s.m.musuh]?.nama, j = G.jurus[s.jid];
  // Beberapa misi berakhir dengan duel, bukan dengan satu pilihan.
  if (s.babak === 2 && c.duel) return { nama: d.nama, babak: 2, situasi: s.situasi, lalu: s.lalu, narasi: c.n[2].replaceAll('{musuh}', musuh), duel: c.duel, pilihan: [{ jenis: 'duel', a: 'tempur', teks: 'Mulai duel', ket: `Bisa mematikan. ${s.situasi >= 2 ? 'Karena kamu menguasai keadaan, tenagamu +1' : s.situasi <= -2 ? 'Karena kamu terdesak, tenagamu -1' : 'Menang dengan sisa tenaga 2 ke atas berarti kamu bisa mengampuninya, dengan bayaran 50% lebih besar'}`, atribut: beratDuel(G, c.duel), persen: 50 }] };
  const pilihan = s.cara.map(({ a, v }) => ({ jenis: 'cara', a, teks: CARA[s.babak][a][v][0], ket: GAYA[a].ket, atribut: ATRIBUT[a].nama, persen: persen(G, mampu(G, s.m, a) + (GAYA[a].mudah || 0)) }));
  if (s.babak === 2) pilihan.push({ jenis: 'lebih', a: d.utama, teks: c.lebih, ket: s.m.ujian ? 'Lebih berisiko, reputasi jauh lebih besar' : 'Lebih berisiko, bayaran 50% lebih besar', atribut: ATRIBUT[d.utama].nama, persen: persen(G, mampu(G, s.m, d.utama) - 11) });
  if (j && !s.pakai && s.babak > 0) pilihan.push({ jenis: 'jurus', a: d.utama, teks: `Pakai ${j.nama}`, ket: `Sekali per misi${j.fungsi === d.fungsi ? `, cocok untuk misi ini` : ''}${s.m.musuh ? ', bisa ada saksi' : ''}${j.terlarang ? ', vitalitas maks -3' : ''}`, atribut: 'Jurus', persen: persen(G, mampu(G, s.m, d.utama) + bonusJurus(G, s.m, s.jid) * 1.3) });
  const rekan = G.regu.map(i => orang(G, i)).map(o => {
    const a = TERBAIK(o), t = rel(p, o.id).trust;
    const kunci = s.tugas.includes(o.id) ? 'Sudah bertugas di misi ini' : o.cedera > G.hitung ? 'Masih cedera' : t < TRUST_TUGAS ? `Menolak. Trust ${t}, butuh ${TRUST_TUGAS}` : null;
    return { jenis: 'rekan', id: o.id, a, teks: `Serahkan ke ${o.nama}`, ket: kunci || `${PERAN[a]}. Ia yang menanggung risikonya`, kunci, atribut: ATRIBUT[a].nama, persen: persen(G, o.atr[a] + t / 12) };
  });
  return { nama: d.nama, babak: s.babak, situasi: s.situasi, lalu: s.lalu, narasi: c.n[s.babak].replaceAll('{musuh}', musuh).replaceAll('{desa}', DESA[p.desa].nama), pilihan: [...pilihan, ...rekan] };
}

export function jawabBabak(G, i) {
  const s = G.misi, p = pemain(G), d = dataMisi(s.m);
  if (i === 'mundur') return mundur(G);
  const x = lihatBabak(G).pilihan[i];
  if (!x || x.kunci) return { galat: 'Pilihan itu tidak tersedia.' };
  if (x.jenis === 'duel') return mulaiDuel(G, CERITA[d.id].duel, { misi: true, ctx: { musuh: s.m.musuh } });
  const ok = acak(G) * 100 < x.persen, ubah = [], g = GAYA[x.a];
  let teks, geser;
  if (x.jenis === 'rekan') {
    const o = orang(G, x.id);
    s.tugas.push(o.id);
    geser = ok ? 1 : -1;
    ubahRel(p, o.id, ok ? 6 : -4); ubah.push(`Trust ${o.nama} ${ok ? 'naik' : 'turun'}`);
    if (ok) teks = `${o.nama} kembali sebelum kamu selesai khawatir. "Beres," katanya, seolah itu hal kecil.`;
    else if (peluang(G, { B: 0.05, A: 0.1, S: 0.16 }[d.rank]) && !s.m.ujian) {
      teks = `${o.nama} tidak kembali. Yang kembali hanya ikat lengannya.`;
      p.stress = jepit(p.stress + 8, 0, 100);
      matikan(G, o, `gugur dalam misi "${d.nama}"`); ubah.push(`${o.nama} gugur`);
    } else { o.cedera = G.hitung + 3; teks = `${o.nama} kembali sambil memegangi lengannya. "Maaf," katanya. Darahnya menetes di sepanjang jalan.`; ubah.push(`${o.nama} cedera 3 musim`); }
  } else {
    if (x.jenis === 'jurus') {
      s.pakai = true; geser = ok ? (G.jurus[s.jid].fungsi === d.fungsi ? 2 : 1) : -1;
      ubah.push(...jurusTerlarang(G, s.jid));
      teks = ok ? `${G.jurus[s.jid].nama} mengubah segalanya dalam satu tarikan napas.` : `${G.jurus[s.jid].nama} meleset. Lawan sempat melihat segelnya dengan jelas.`;
    } else if (x.jenis === 'lebih') {
      geser = ok ? 1 : -2; s.lebih = ok;
      teks = ok ? 'Tidak ada yang memintamu melakukan lebih. Itu sebabnya mereka akan mengingatnya.' : 'Seandainya kamu berhenti di tujuan pertama. Seandainya.';
    } else {
      const v = s.cara.find(c => c.a === x.a).v;
      geser = ok ? g.berhasil || 1 : g.gagal; teks = CARA[s.babak][x.a][v][ok ? 1 : 2];
      if (ok && g.trust) { G.regu.forEach(r => ubahRel(p, r, g.trust)); ubah.push('Trust regu naik'); }
      if (!ok && g.luka) { const n = Math.round(bulat(G, ...g.luka) * (punya(p, 'paranoid') ? 0.8 : 1) * (1 - bonusPusaka(G, 'luka') / 100)); p.vit = Math.max(0, p.vit - n); ubah.push(`Vitalitas -${n}`); }
    }
  }
  s.situasi = jepit(s.situasi + geser, -3, 3);
  s.ubah.push(...ubah);
  if (p.vit <= 0) { const m = s.m; G.misi = null; matikan(G, p, `gugur dalam misi "${dataMisi(m).nama}"`); return { judul: d.nama, tingkat: 'Bencana', teks, ubah }; }
  s.lalu = { ok, teks, ubah };
  if (s.babak < 2) { s.babak++; siapkan(G); return { mulai: true }; }
  return selesai(G, ok, teks);
}

// Babak puncak menentukan berhasil atau tidak. Situasi menentukan seberapa baik atau seberapa buruk.
function selesai(G, ok, teks) {
  const s = G.misi;
  G.misi = null;
  const nilai = ok ? (s.situasi >= 3 ? 5 : -7) : s.situasi <= -2 ? -20 : -19;
  const h = tuntaskanMisi(G, s.m, s.pakai ? s.jid : null, nilai, { lebih: s.lebih, catatan: s.ubah, efekJurus: false });
  return { ...h, teks: `${teks} ${h.teks}` };
}

export function selesaiDuelMisi(G, hasil, teks, d, efek) {
  const s = G.misi, ok = hasil === 'menang';
  s.ubah.push(...efek);
  if (hasil === 'kabur' || hasil === 'seri') { const h = mundur(G); return { ...h, tingkat: hasil === 'seri' ? 'Seri' : 'Mundur', teks: `${teks} ${hasil === 'seri' ? 'Ia menyarungkan pedangnya. "Lain kali," katanya.' : 'Kamu hidup. Hari ini itu cukup.'}` }; }
  s.lebih = ok && d.tenaga.aku >= 2;
  s.situasi = ok ? (s.lebih ? 3 : 1) : -3;
  return selesai(G, ok, `${teks}${s.lebih ? ` Pedangmu berhenti sejengkal dari leher ${d.lawan.nama}, dan kamu menurunkannya.` : ''}`);
}

function mundur(G) {
  const s = G.misi, p = pemain(G), d = dataMisi(s.m);
  G.misi = null;
  p.stress = jepit(p.stress + 5, 0, 100); p.rep = jepit(p.rep - 1, -100, 100);
  return { judul: d.nama, tingkat: 'Mundur', teks: s.m.ujian ? 'Kamu mengangkat tangan dan membawa regumu keluar. Ujian dibuka lagi musim depan.' : 'Kamu memberi isyarat mundur. Tidak ada yang bertanya kenapa, dan semua orang pulang dengan kaki sendiri.', ubah: [...s.ubah, 'Stress +5', 'Reputasi -1'] };
}
