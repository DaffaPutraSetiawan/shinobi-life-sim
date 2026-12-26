// World tick: dunia bergerak tiap musim, urutan sesuai GDD 4.1.
import { DESA, DESA_UTAMA, KLAN, ISTILAH, FUNGSI } from '../data/dunia.js';
import { ulangTahunAnak } from './anak.js';
import { krisisDunia, turnamenDunia, musimTurnamen, sedangTurnamen, krisisDi, kaliBayar } from './bencana.js';
import { era, syaratUjian } from '../data/era.js';
import { MISI, RANK, UJIAN } from '../data/misi.js';
import { BURON } from '../data/buron.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { ATR, orang, pemain, hidup, punya, hub, kunciHub, catat, rel, ubahRel, buatOrang, nikahkan, lahirkan, terkuat, kuasa, musuhPerang, namaKlan, fase, kenang } from './keadaan.js';

const bahayaTua = o => (o.umur < 52 ? 0 : ((o.umur - 48) / 42) ** 3 * 0.11);

// Kematian NPC maupun pemain. pelaku boleh null.
export function matikan(G, o, sebab, pelaku) {
  if (!o.hidup) return;
  o.hidup = false;
  o.mati = { tahun: G.tahun, umur: Math.floor(o.umur), sebab };
  const p = pemain(G);
  const pas = orang(G, o.pasangan);
  if (pas) pas.pasangan = null;
  // Benang Dendam: keluarga dan rekan regu mengingat pelakunya.
  if (pelaku) {
    const dekat = new Set([o.pasangan, ...o.anak, ...o.ortu]);
    if (G.regu.includes(o.id)) dekat.add(p.id);
    for (const id of dekat) {
      const k = orang(G, id);
      if (k?.hidup && k.id !== pelaku.id) tambahDendam(k, pelaku, `membunuh ${o.nama}`);
    }
  }
  if (o.id === p.id) { G.gugur = { id: o.id, sebab }; return; }
  const keluarga = o.id === p.pasangan || p.anak.includes(o.id) || p.ortu.includes(o.id) || pas?.id === p.id;
  if (keluarga && p.hidup) {
    const hubn = p.anak.includes(o.id) ? 'Anakmu' : p.ortu.includes(o.id) ? 'Orang tuamu' : 'Pasanganmu';
    catat(G, `${hubn}, ${o.nama}, ${sebab}.`, 'duka');
    if (hubn === 'Pasanganmu') p.namaPasangan = o.nama;
    if (hubn !== 'Orang tuamu') kenang(G, /usia/.test(sebab) ? 3 : 7, `Kehilangan ${o.nama}, ${hubn === 'Anakmu' ? 'anaknya' : 'pasangannya'}.`);
    p.stress = jepit(p.stress + (hubn === 'Orang tuamu' && o.umur > 60 ? 12 : 28), 0, 100);
  } else if (G.regu.includes(o.id)) {
    catat(G, `Rekan regumu, ${o.nama}, ${sebab}.`, 'duka');
    p.stress = jepit(p.stress + 18, 0, 100);
  } else if (o.pangkat === 3 || G.desa[o.desa]?.pemimpin === o.id) {
    catat(G, `${o.nama} dari ${DESA[o.desa].nama} ${sebab}.`);
  }
  G.regu = G.regu.filter(x => x !== o.id);
}

export function tambahDendam(o, pelaku, sebab) {
  if (!o.dendam.some(d => d.id === pelaku.id)) o.dendam.push({ id: pelaku.id, nama: pelaku.nama, desa: pelaku.desa, sebab });
}

function siklusHidup(G) {
  const p = pemain(G);
  const n = hidup(G).length;
  for (const o of hidup(G)) {
    if (o.id === p.id || !o.hidup) continue;
    o.umur += 0.25;
    const ultah = o.umur % 1 === 0;
    if (ultah && o.umur > 6) {
      const naik = o.umur < 12 ? 4 : o.umur < 30 ? 3 : o.umur < 42 ? 1 : 0;
      for (let i = 0; i < 2; i++) { const a = pilih(G, ATR); o.atr[a] = jepit(o.atr[a] + bulat(G, 0, naik * 2) * (1 - o.atr[a] / 115) * (punya(o, 'jenius') ? 1.3 : 1), 1, 95) | 0; }
      if (o.umur > 40) { o.atr.tempur = Math.max(5, o.atr.tempur - bulat(G, 1, 2)); o.vitMaks = Math.max(30, o.vitMaks - 1); }
      if (p.anak.includes(o.id)) { if (o.umur < 18) ulangTahunAnak(G, o); }
      else if (o.umur === 10 && !o.sifat.some(s => ['setia', 'disiplin'].includes(s))) o.sifat.push(pilih(G, ['setia', 'ambisius', 'pragmatis', 'kasih', 'pendendam', 'paranoid', 'disiplin', 'nekat']));
      if (o.umur === 12) o.pangkat = 1;
      const k = Math.max(...ATR.map(a => o.atr[a]));
      if (o.pangkat === 1 && o.umur >= 15 && k >= 42 && peluang(G, 0.4)) { o.pangkat = 2; if (G.regu.includes(o.id)) catat(G, `${o.nama}, rekan regumu, naik menjadi Chunin.`); }
      else if (o.pangkat === 2 && o.umur >= 20 && k >= 60 && peluang(G, 0.3)) o.pangkat = 3;
    }
    if (o.hidup && peluang(G, bahayaTua(o))) { matikan(G, o, 'meninggal karena usia'); continue; }
    if (o.pangkat && o.umur < 62) {
      const perang = musimTurnamen(G) ? [] : musuhPerang(G, o.desa); // senjata diturunkan selama turnamen
      if (peluang(G, (perang.length ? 0.011 : 0.0016) * (G.sindikat ? 1.4 : 1))) {
        const lawan = perang.length ? pilih(G, perang) : 'lembah';
        const pelaku = pilih(G, hidup(G).filter(x => x.desa === lawan && (x.pangkat >= 2 || (lawan === 'lembah' && x.umur >= 18)) && x.id !== p.id && x.id !== p.pasangan && !p.anak.includes(x.id)));
        if (pelaku) pelaku.rep -= 3;
        matikan(G, o, pelaku ? `gugur di tangan ${pelaku.nama} dari ${DESA[lawan].nama}` : 'gugur dalam misi', pelaku);
        continue;
      }
    }
    // Jodoh & anak antar NPC
    if (!o.pasangan && o.umur >= 20 && o.umur <= 40 && o.desa !== 'lembah' && (p.relasi[o.id]?.trust ?? 0) < 45 && peluang(G, 0.05)) {
      const c = hidup(G).find(x => x.id !== p.id && x.jk !== o.jk && !x.pasangan && x.desa === o.desa && x.umur >= 20 && Math.abs(x.umur - o.umur) < 9
        && !x.ortu.some(i => o.ortu.includes(i)) && (p.relasi[x.id]?.trust ?? 0) < 45
        && !((o.klan === 'akar' || x.klan === 'akar') && o.klan !== x.klan));
      if (c) { nikahkan(o, c); if (G.regu.includes(o.id)) catat(G, `${o.nama} menikah dengan ${c.nama}.`); }
    }
    if (o.jk === 'P' && o.pasangan && o.pasangan !== p.id && o.umur < 42 && o.anak.length < 4) {
      if (peluang(G, 0.05 * jepit((135 - n) / 35, 0.1, 1.6))) lahirkan(G, o, orang(G, o.pasangan));
    }
  }
  // Jaga dunia tetap berpenghuni: pendatang muda mengisi desa yang sepi.
  for (const d of DESA_UTAMA) {
    const jml = hidup(G).filter(o => o.desa === d).length;
    if (jml < 27 && peluang(G, 0.5)) {
      const klan = pilih(G, [...Object.keys(KLAN).filter(k => KLAN[k].desa === d), null]);
      buatOrang(G, { desa: d, klan, umur: bulat(G, 4, 9) });
    }
  }
  if (hidup(G).filter(o => o.desa === 'lembah' && o.umur >= 18 && o.id !== p.id && o.id !== p.pasangan && !p.anak.includes(o.id)).length < (G.era === 'sindikat' ? 9 : 5)) {
    const x = pilih(G, hidup(G).filter(o => DESA_UTAMA.includes(o.desa) && o.pangkat >= 1 && o.umur > 18 && o.id !== p.id && !G.regu.includes(o.id) && o.id !== p.pasangan && !p.anak.includes(o.id) && G.desa[o.desa].pemimpin !== o.id));
    if (x) { catat(G, `${x.nama} membelot dari ${DESA[x.desa].nama}. Namanya masuk ${ISTILAH.buron}.`); lepasPasangan(G, x); x.desa = 'lembah'; }
  }
}
function lepasPasangan(G, o) { const q = orang(G, o.pasangan); if (q) q.pasangan = null; o.pasangan = null; }

export const militer = (G, d) => Math.round(hidup(G).filter(o => o.desa === d && o.pangkat).reduce((s, o) => s + kuasa(o) * (0.5 + o.pangkat * 0.4), 0) / 10 + (G.desa[d].bonus || 0));

function diplomasi(G) {
  const desaPemain = pemain(G).desa;
  for (const kunci of Object.keys(G.hub)) {
    const [a, b] = kunci.split('|'), h = G.hub[kunci];
    if (h.aliansi && (h.nilai < 0 || h.status !== 'damai')) { h.aliansi = false; catat(G, `Aliansi ${DESA[a].nama} dan ${DESA[b].nama} berakhir.`, 'politik'); }
    const watak = d => { const o = orang(G, G.desa[d].pemimpin); return !o ? 0 : (punya(o, 'ambisius') ? -1.2 : 0) + (punya(o, 'pendendam') ? -1 : 0) + (punya(o, 'kasih') ? 1.4 : 0) + (punya(o, 'pragmatis') ? 0.8 : 0); };
    h.nilai = jepit(h.nilai + bulat(G, -6, 6) + watak(a) + watak(b) - G.bara / 50 + (h.nilai < 0 ? 0.75 : -0.8) + era(G).dorong, -100, 100);
    const ikut = [a, b].includes(desaPemain);
    const nama = `${DESA[a].nama} dan ${DESA[b].nama}`;
    const ganti = s => { h.status = s; h.sejak = G.hitung; };
    if (h.status === 'damai' && h.nilai < -28) { ganti('siaga'); catat(G, `${nama} saling menutup perbatasan. Status: siaga.`, 'politik'); }
    else if (h.status === 'siaga') {
      if (h.nilai > -5) { ganti('damai'); catat(G, `${nama} membuka kembali jalur dagang. Status: damai.`, 'politik'); }
      else if (h.nilai < -50 && !musimTurnamen(G) && peluang(G, 0.3) && !musuhPerang(G, a).length && !musuhPerang(G, b).length) { ganti('perang'); catat(G, `Perang terbuka antara ${nama}.`, 'perang'); if (ikut) G.antre.push({ id: 'wajib', ctx: { musuh: a === desaPemain ? b : a } }); }
    } else if (h.status === 'perang') {
      G.bara = jepit(G.bara + 2.5 * era(G).bara, 0, 100);
      G.desa[a].kas -= 90; G.desa[b].kas -= 90;
      const lama = G.hitung - h.sejak;
      if (lama >= 4 && peluang(G, 0.12 + lama * 0.02 + (Math.min(G.desa[a].kas, G.desa[b].kas) < 100 ? 0.25 : 0))) {
        // Sekutu menyumbang seperempat kekuatannya.
        const bantuan = d => DESA_UTAMA.filter(x => x !== a && x !== b && hub(G, x, d)?.aliansi).reduce((s, x) => s + militer(G, x) * 0.25, 0);
        const ma = militer(G, a) + bantuan(a), mb = militer(G, b) + bantuan(b), menang = ma * (0.7 + acak(G) * 0.6) > mb * (0.7 + acak(G) * 0.6) ? a : b, kalah = menang === a ? b : a;
        const rampasan = Math.max(0, Math.min(200, Math.round(G.desa[kalah].kas * 0.3)));
        G.desa[menang].kas += rampasan; G.desa[kalah].kas -= rampasan;
        h.nilai = -22; ganti('siaga'); G.hasilPerang = { menang, kalah };
        catat(G, `Gencatan senjata. ${DESA[menang].nama} pulang sebagai pemenang, ${DESA[kalah].nama} membayar upeti.`, 'perang');
      }
    }
  }
  const adaPerang = Object.values(G.hub).some(h => h.status === 'perang');
  if (!adaPerang) G.bara = jepit(G.bara - 1.2, 0, 100);
  for (const d of DESA_UTAMA) G.desa[d].bonus = (G.desa[d].bonus || 0) * 0.9; // keuntungan dari intel curian memudar
  for (const d of DESA_UTAMA) G.desa[d].kas = Math.round(jepit(G.desa[d].kas + 25 + militer(G, d) / 8 - 22 - (G.era === 'sindikat' ? 12 : 0) + ((G.desa[d].pajak ?? 40) - 40) * 1.5, 0, 4000));
  if (!G.sindikat && G.bara >= 75) { G.sindikat = true; catat(G, 'Para buronan di Lembah Tanpa Nama bersatu menjadi sindikat. Jalanan semakin berbahaya.', 'perang'); }
  if (G.sindikat && G.bara < 45 && G.era !== 'sindikat' && !(G.geng?.ketua === G.pemain && pemain(G).buron)) { G.sindikat = false; catat(G, 'Sindikat di Lembah Tanpa Nama pecah dan menghilang.', 'politik'); }
}

function intrikDesa(G) {
  for (const d of DESA_UTAMA) {
    const ds = G.desa[d];
    let pem = orang(G, ds.pemimpin);
    if (!pem?.hidup || pem.desa !== d) {
      pem = terkuat(G, o => o.desa === d && o.pangkat >= 2) || terkuat(G, o => o.desa === d);
      ds.pemimpin = pem?.id ?? null;
      if (pem) catat(G, `Dewan ${DESA[d].nama} mengangkat ${pem.nama} (${namaKlan(pem)}) sebagai ${ISTILAH.pemimpin} baru.`, 'politik');
      if (pem && d === pemain(G).desa) G.kursiDesa = { desa: d, ganti: pem.id }; // pemain boleh maju di pemilihan
      for (const k of Object.keys(KLAN)) if (KLAN[k].desa === d) G.klan[k].puas = bulat(G, 45, 65);
      delete ds.pajak;
    }
    for (const k of Object.keys(KLAN)) if (KLAN[k].desa === d) {
      const ks = G.klan[k];
      if (!orang(G, ks.kepala)?.hidup || orang(G, ks.kepala).desa !== d) {
        ks.kepala = terkuat(G, o => o.klan === k && o.desa === d)?.id ?? null;
        if (k === pemain(G).klan && ks.kepala) G.kursi = { klan: k, ganti: ks.kepala }; // pemain boleh ikut memperebutkannya
      }
      const perang = musuhPerang(G, d).length;
      ks.puas = jepit(ks.puas + bulat(G, -6, 5) + (pem?.klan === k ? 3 : 0) - perang * 1.5 + (ds.kas < 150 ? -2 : 0) - ((ds.pajak ?? 40) - 40) * 0.07 + (ks.puas < 50 ? 1 : 0), 0, 100);
      const kep = orang(G, ks.kepala);
      if (ks.puas < 12 && pem && kep && kep.id !== G.pemain && pem.id !== G.pemain && pem.klan !== k && peluang(G, 0.35)) {
        ks.puas = 60;
        if (kuasa(kep) * (0.6 + acak(G) * 0.8) > kuasa(pem)) {
          ds.pemimpin = kep.id;
          catat(G, `Kudeta di ${DESA[d].nama}. ${kep.nama} dari Klan ${KLAN[k].nama} merebut kursi ${ISTILAH.pemimpin}.`, 'perang');
          matikan(G, pem, `tewas dalam kudeta Klan ${KLAN[k].nama}`, kep);
        } else {
          catat(G, `Kudeta Klan ${KLAN[k].nama} di ${DESA[d].nama} gagal. ${kep.nama} melarikan diri.`, 'perang');
          lepasPasangan(G, kep); kep.desa = 'lembah'; ks.kepala = null;
        }
      }
    }
  }
}

// Misi dengan `jika` hanya muncul di musim, desa, atau keadaan dunia tertentu.
export function misiBuka(G, m) {
  const j = m.jika, d = pemain(G).desa;
  if (!j) return true;
  if (j.musim != null && j.musim !== G.musim) return false;
  if (j.desa && j.desa !== d) return false;
  return !j.dunia || (j.dunia === 'perang' ? musuhPerang(G, d).length > 0 : j.dunia === 'turnamen' ? sedangTurnamen(G) : krisisDi(G) === j.dunia);
}
// Papan mengutamakan misi yang sudah lama tidak terlihat. Misi keadaan khusus lebih diutamakan, karena waktunya terbatas.
function pilihMisi(G, daftar) {
  const L = (G.lihatMisi ??= {}), w = daftar.map(m => Math.min(24, G.hitung - (L[m.id] ?? G.hitung - 24)) ** 1.6 * (m.jika ? 2 : 1) + 0.02);
  let r = acak(G) * w.reduce((a, b) => a + b, 0), i = 0;
  while (i < daftar.length - 1 && (r -= w[i]) > 0) i++;
  return daftar[i];
}
const tandaiPapan = G => { for (const m of G.papan) (G.lihatMisi ??= {})[m.id] = G.hitung; };
export function segarkanPapan(G) {
  const p = pemain(G);
  G.papan = [];
  if (p.pangkat < 1) return;
  if (p.buron) {
    const perang = Object.entries(G.hub).filter(([, h]) => h.status === 'perang').flatMap(([k]) => k.split('|'));
    const ada = BURON.filter(m => p.buron.nilai >= m.minimal && (!m.perang || perang.length));
    const pilihan = new Set(ada.filter(m => m.perang).concat(pilihMisi(G, ada.filter(m => m.rank === ada.at(-1).rank))));
    while (pilihan.size < Math.min(4, ada.length)) pilihan.add(pilihMisi(G, ada.filter(m => !pilihan.has(m))));
    for (const m of pilihan) G.papan.push({ id: m.id, buron: true, musuh: !m.musuh ? null : m.perang ? pilih(G, perang) : peluang(G, 0.5) ? p.buron.asal : pilih(G, DESA_UTAMA), kali: era(G).gelap });
    tandaiPapan(G);
    return;
  }
  const boleh = MISI.filter(m => RANK[m.rank].pangkat <= p.pangkat && misiBuka(G, m));
  const tinggi = boleh.filter(m => RANK[m.rank].pangkat === p.pangkat);
  const isi = new Set();
  while (isi.size < 2) isi.add(pilihMisi(G, tinggi.filter(m => !isi.has(m))));
  if (p.pangkat === 1 && ![...isi].some(m => m.rank === 'D')) isi.add(pilihMisi(G, boleh.filter(m => m.rank === 'D'))); // Genin selalu punya pilihan yang aman
  while (isi.size < Math.min(4, boleh.length)) isi.add(pilihMisi(G, boleh.filter(m => !isi.has(m))));
  const perang = musuhPerang(G, p.desa);
  for (const m of isi) {
    const lawan = DESA_UTAMA.filter(d => d !== p.desa);
    G.papan.push({ id: m.id, pajak: G.desa[p.desa].pajak ?? 40, musuh: m.musuh ? (perang.length ? pilih(G, perang) : pilih(G, lawan)) : null, kali: (perang.length && m.musuh ? 1.4 : 1) * era(G).bayar * kaliBayar(G, p.desa) });
  }
  tandaiPapan(G);
  const u = UJIAN[p.pangkat + 1], sy = syaratUjian(G, p.pangkat + 1);
  if (u && p.umur >= sy.umur && p.jasa >= sy.jasa) G.papan.unshift({ id: u.id, ujian: p.pangkat + 1, musuh: null, kali: 1, geser: -era(G).ujian });
}

export function bentukRegu(G) {
  const p = pemain(G);
  if (p.pangkat < 1) return;
  let baru = false;
  while (G.regu.length < 2) {
    const calon = hidup(G).filter(o => o.desa === p.desa && o.id !== p.id && !G.regu.includes(o.id) && o.id !== p.pasangan && o.umur >= 12 && o.umur < 60 && !p.ortu.includes(o.id) && !p.anak.includes(o.id));
    calon.sort((a, b) => Math.abs(a.umur - p.umur) * 4 - (p.relasi[a.id]?.trust ?? 0) - (Math.abs(b.umur - p.umur) * 4 - (p.relasi[b.id]?.trust ?? 0)));
    let c = calon[0];
    if (!c || Math.abs(c.umur - p.umur) > 9) { c = buatOrang(G, { desa: p.desa, klan: null, umur: Math.max(12, Math.floor(p.umur)) }); c.pangkat = Math.min(p.pangkat, 2) || 1; for (const a of ATR) c.atr[a] = Math.round(jepit(p.atr[a] * 0.8 + bulat(G, -6, 8), 8, 80)); c.sifat = ['setia']; }
    rel(p, c.id);
    G.regu.push(c.id); baru = true;
  }
  if (baru) catat(G, `${p.buron ? 'Komplotanmu' : 'Regumu'} sekarang: ${G.regu.map(i => orang(G, i).nama).join(' dan ')}.`, 'pribadi');
}

// Buang orang mati yang tidak lagi terhubung dengan siapa pun yang penting, supaya save tetap kecil.
function bersihkan(G) {
  const pakai = new Set([G.pemain, ...G.silsilah.map(s => s.id)]);
  for (const o of hidup(G)) { o.ortu.forEach(i => pakai.add(i)); }
  const p = pemain(G);
  [...p.anak, ...p.ortu].forEach(i => pakai.add(i));
  for (const o of Object.values(G.orang)) if (!o.hidup && !pakai.has(o.id) && G.tahun - o.mati.tahun > 2) delete G.orang[o.id];
  for (const o of hidup(G)) { o.anak = o.anak.filter(i => G.orang[i]); }
  for (const id of Object.keys(p.relasi)) if (!G.orang[id]) delete p.relasi[id];
  p.dendam = p.dendam.filter(d => G.orang[d.id]?.hidup);
}

// Satu musim dunia.
export function tickDunia(G) {
  G.musim = (G.musim + 1) % 4; G.hitung++;
  if (G.musim === 0) G.tahun++;
  siklusHidup(G);
  diplomasi(G);
  intrikDesa(G);
  krisisDunia(G);
  turnamenDunia(G);
  if (G.musim === 0) bersihkan(G);
}
export { bahayaTua };
