// Murid: diangkat, dilatih, lulus, lalu jadi teman seumur hidup atau pengkhianat.
// p.didik = murid yang sedang dibimbing. p.lulusan = murid yang sudah selesai. p.guru = pembimbing seorang pewaris.
import { DIDIK, EFEK_SIFAT, UMUR_LULUS, SETIA_JURUS, SETIA_SIFAT, SETIA_TEMAN, SETIA_KHIANAT } from '../data/murid.js';
import { DESA, DESA_UTAMA, ATRIBUT } from '../data/dunia.js';
import { SIFAT, PRIBADI } from '../data/sifat.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { ATR, orang, pemain, hidup, punya, kuasa, rel, catat, kenang } from './keadaan.js';
import { tambahDendam } from './dunia.js';
import { tambahEksposur } from './event.js';
import { sisaAksi } from './aksi.js';

const habis = { galat: 'Aksi musim ini sudah habis.' };
export const bisaDidik = p => p.pangkat >= 3 && !p.buron;
export const murid = G => orang(G, pemain(G).didik?.id);
export const lulusan = G => (pemain(G).lulusan || []).map(r => ({ ...r, o: orang(G, r.id) }));
export const pernahMurid = (p, id) => p.didik?.id === id || (p.lulusan || []).some(r => r.id === id);
const catatan = (G, id) => { const p = pemain(G); return p.didik?.id === id ? p.didik : (p.lulusan || []).find(r => r.id === id); };
const temanSetia = G => lulusan(G).filter(r => r.status === 'lulus' && r.setia >= SETIA_TEMAN && r.o?.hidup && r.o.desa === pemain(G).desa);

export function calonMurid(G) {
  const p = pemain(G), sah = o => o?.hidup && o.desa === p.desa && o.umur >= 8 && o.umur < 14 && o.id !== p.id && !p.anak.includes(o.id) && !pernahMurid(p, o.id) && !o.ortu.some(i => p.ortu.includes(i));
  G.calonMurid = (G.calonMurid || []).filter(i => sah(orang(G, i)));
  const sisa = hidup(G).filter(o => sah(o) && !G.calonMurid.includes(o.id)).sort((a, b) => a.rupa - b.rupa);
  while (G.calonMurid.length < 3 && sisa.length) G.calonMurid.push(sisa.shift().id);
  return G.calonMurid.map(i => orang(G, i));
}
export function angkat(G, id) {
  const p = pemain(G), o = orang(G, id);
  if (sisaAksi(G) < 1) return habis;
  if (!bisaDidik(p)) return { galat: 'Hanya Jonin yang boleh mengangkat murid.' };
  if (p.didik) return { galat: 'Selesaikan dulu bimbingan muridmu yang sekarang.' };
  if (!calonMurid(G).includes(o)) return { galat: 'Anak itu tidak bisa jadi muridmu.' };
  G.aksi++;
  p.didik = { id, nama: o.nama, sejak: G.hitung, terakhir: G.hitung, kini: 0, setia: Math.round(45 + p.atr.karisma / 8 + (punya(o, 'setia') ? 8 : 0)), sabar: 0, keras: 0, lapangan: 0, jurus: null, sifat: null, lampau: false };
  rel(p, id); G.calonMurid = [];
  catat(G, `${o.nama} menjadi muridmu.`, 'pribadi');
  G.antre.unshift({ id: 'murid_awal', ctx: { target: id } });
  return { mulai: true };
}

export function ubahSetia(G, id, n) {
  const r = catatan(G, id), lama = r?.setia;
  if (!r) return [];
  r.setia = Math.round(jepit(lama + n, 0, 100));
  rel(pemain(G), id).trust = r.setia;
  return r.setia === lama ? [] : [`Kesetiaan ${r.nama} ${r.setia > lama ? '+' : ''}${r.setia - lama}`];
}
const kaliMurid = o => (punya(o, 'jenius') ? 1.15 : 1) * (punya(o, 'disiplin') ? 1.15 : 1) * (punya(o, 'ambisius') ? 1.2 : 1);
export function didik(G, cara, a) {
  const p = pemain(G), d = p.didik, o = murid(G), c = DIDIK[cara];
  if (sisaAksi(G) < 1) return habis;
  if (!o || !c || !ATR.includes(a)) return { galat: 'Tidak ada murid yang bisa dilatih.' };
  G.aksi++;
  d.kini = d.terakhir === G.hitung ? d.kini + 1 : 1; d.terakhir = G.hitung; d[cara]++;
  // Makin ahli gurunya, makin banyak yang bisa diajarkan. Latihan kedua di musim yang sama hasilnya berkurang.
  const naik = (b, k) => { const n = Math.max(0.1, Math.round(3 * k * (1 - o.atr[b] / 108) * (0.7 + p.atr[b] / 140) * kaliMurid(o) * 0.65 ** (d.kini - 1) * (0.85 + acak(G) * 0.3) * 10) / 10); o.atr[b] = jepit(Math.round((o.atr[b] + n) * 10) / 10, 1, 95); return `${ATRIBUT[b].nama} ${o.nama} +${n.toLocaleString('id')}`; };
  const ubah = [naik(a, c.kali)];
  let teks = pilih(G, c.teks).replaceAll('{murid}', o.nama), s = c.setia;
  if (cara === 'lapangan') {
    ubah.push(naik(pilih(G, ATR.filter(b => b !== a)), 0.6));
    if (peluang(G, 0.1)) { s = -4; teks = `Dahan itu patah. ${o.nama} pulang di punggungmu dan tidak bicara sampai gerbang desa.`; ubah.push(`${o.nama} terluka ringan`); }
  }
  if (cara === 'keras' && punya(o, 'disiplin')) s = -2;
  if (cara === 'sabar') { p.stress = jepit(p.stress - 3, 0, 100); ubah.push('Stress -3'); }
  return { judul: `Melatih ${o.nama}`, teks, ubah: [...ubah, ...ubahSetia(G, o.id, s)] };
}
export function wariskanJurus(G, jid) {
  const p = pemain(G), d = p.didik, o = murid(G), j = G.jurus[jid];
  if (sisaAksi(G) < 1) return habis;
  if (!o || !p.jurus.includes(jid)) return { galat: 'Jurus itu tidak bisa diwariskan.' };
  if (d.jurus) return { galat: 'Satu murid hanya mewarisi satu jurus.' };
  if (o.umur < 12) return { galat: `${o.nama} baru boleh mempelajari jurus di usia 12 tahun.` };
  if (d.setia < SETIA_JURUS) return { galat: `Butuh kesetiaan ${SETIA_JURUS}.` };
  G.aksi++; d.jurus = jid; o.jurus.push(jid); o.atr.teknik = jepit(o.atr.teknik + 5, 1, 95);
  return { judul: `${j.nama} diwariskan`, teks: `${o.nama} mengulang segelnya dalam tidur selama seminggu. Di hari kedelapan, segelnya menjawab.`, ubah: [`${o.nama} menguasai ${j.nama}`, `Teknik ${o.nama} +5`, ...ubahSetia(G, o.id, 8)] };
}
export const sifatWaris = G => pemain(G).sifat.filter(s => PRIBADI.includes(s) && !punya(murid(G), s));
export function wariskanSifat(G, s) {
  const p = pemain(G), d = p.didik, o = murid(G);
  if (sisaAksi(G) < 1) return habis;
  if (!o || !sifatWaris(G).includes(s)) return { galat: 'Sifat itu tidak bisa diwariskan.' };
  if (d.sifat) return { galat: 'Satu murid hanya mewarisi satu sifat.' };
  if (d.setia < SETIA_SIFAT) return { galat: `Butuh kesetiaan ${SETIA_SIFAT}.` };
  G.aksi++; d.sifat = s; o.sifat.push(s);
  const ubah = [`${o.nama} kini ${SIFAT[s].nama}`], a = { nekat: 'tempur', paranoid: 'intrik', pragmatis: 'wawasan', pendendam: 'teknik' }[s];
  if (a) { o.atr[a] = jepit(o.atr[a] + 5, 1, 95); ubah.push(`${ATRIBUT[a].nama} ${o.nama} +5`); }
  ubah.push(...ubahSetia(G, o.id, { setia: 12, kasih: 8, pendendam: -5 }[s] || 0));
  return { judul: 'Lebih dari sekadar jurus', teks: `Suatu hari kamu melihat ${o.nama} mengambil keputusan, dan caranya mirip sekali dengan caramu.`, ubah };
}

// ---------- Akhir bimbingan ----------
function selesai(G, status) {
  const p = pemain(G), d = p.didik;
  if (!d) return;
  (p.lulusan ??= []).push({ id: d.id, nama: d.nama, setia: d.setia, status, jurus: d.jurus, lampau: d.lampau, sejak: G.hitung });
  p.didik = null;
}
export function putusMurid(G, teks) {
  const d = pemain(G).didik;
  if (!d) return [];
  selesai(G, 'putus');
  if (teks) catat(G, teks, 'pribadi');
  return [`${d.nama} bukan lagi muridmu`];
}
// Dipanggil saat pemain kabur. Murid tidak pernah ikut jadi buronan.
export const tinggalkanMurid = G => { const d = pemain(G).didik; return d ? putusMurid(G, `${d.nama} menunggu di lapangan latihan sampai malam. Kamu tidak datang.`) : []; };

export function muridMusiman(G) {
  const p = pemain(G), d = p.didik, o = murid(G);
  if (d && !o?.hidup) { putusMurid(G, `Muridmu, ${d.nama}, ${o?.mati?.sebab || 'sudah tiada'}.`); p.lulusan.at(-1).status = 'wafat'; p.stress = jepit(p.stress + 20, 0, 100); }
  else if (d && o.desa !== p.desa) putusMurid(G, `${d.nama} meninggalkan desa tanpa pamit.`);
  else if (d) {
    if (G.hitung - d.terakhir >= 3) ubahSetia(G, d.id, -2);
    if (d.setia < 10 && o.umur < UMUR_LULUS && peluang(G, 0.3)) putusMurid(G, `${d.nama} mengembalikan ikat kepalanya dan berhenti jadi muridmu.`);
    else if (o.umur >= UMUR_LULUS && !G.antre.some(a => a.id === 'murid_lulus')) G.antre.push({ id: 'murid_lulus', ctx: { target: d.id } });
  }
  for (const r of p.lulusan || []) {
    const q = orang(G, r.id);
    if (r.status !== 'lulus') continue;
    if (!q?.hidup) { r.status = 'wafat'; catat(G, `${r.nama}, muridmu dulu, ${q?.mati?.sebab || 'sudah tiada'}.`, 'duka'); p.stress = jepit(p.stress + (r.setia >= SETIA_TEMAN ? 12 : 5), 0, 100); continue; }
    if (p.buron || q.desa !== p.desa || G.antre.some(a => a.ctx.target === r.id)) continue;
    const lebih = kuasa(q) > kuasa(p);
    const n = r.setia < SETIA_KHIANAT ? 0.08 : r.setia < 45 && lebih && punya(q, 'ambisius') ? 0.03 : 0;
    if (peluang(G, punya(q, 'setia') ? n * 0.4 : n)) G.antre.push({ id: 'murid_khianat', ctx: { target: r.id } });
    else if (lebih && !r.lampau) { r.lampau = true; kenang(G, 4, `Dilampaui muridnya, ${q.nama}.`); G.antre.push({ id: 'murid_melampaui', ctx: { target: r.id } }); }
  }
}
// Murid lama yang setia kadang datang saat misi berubah jadi bencana.
export const muridPenolong = G => { const a = temanSetia(G); return a.length && peluang(G, 0.4) ? pilih(G, a).o : null; };

// ---------- Pewaris ----------
export function warisMurid(G, lama) {
  const p = pemain(G), catatanLama = [...(lama.lulusan || []).filter(r => r.status === 'lulus'), ...(lama.didik ? [lama.didik] : [])];
  p.didik ??= null; p.lulusan ??= []; G.calonMurid = [];
  const c = catatanLama.filter(r => r.setia >= SETIA_TEMAN).map(r => orang(G, r.id)).filter(o => o?.hidup && o.desa === p.desa && o.umur >= 16 && o.umur >= p.umur - 4).sort((a, b) => kuasa(b) - kuasa(a))[0];
  p.guru = null;
  if (!c) return;
  p.guru = { id: c.id, nama: c.nama, dari: lama.nama, sampai: G.hitung + Math.max(20, Math.round((20 - p.umur) * 4)) };
  rel(p, c.id).trust = Math.max(rel(p, c.id).trust, 60);
  G.antre.push({ id: 'murid_bimbing', ctx: { target: c.id } });
}
export const pembimbing = G => { const p = pemain(G), o = orang(G, p.guru?.id); return o?.hidup && o.desa === p.desa && G.hitung < p.guru.sampai ? o : null; };

// ---------- Event ----------
export function terapkanMurid(G, k, n, c) {
  const p = pemain(G), o = orang(G, c.target);
  if (k === 'didik') return ubahSetia(G, c.target, n);
  if (!o) return [];
  if (k === 'muridSifat') { if (punya(o, n)) return []; o.sifat.push(n); return [`${o.nama} kini ${SIFAT[n].nama}`]; }
  if (k === 'muridLulus') { selesai(G, 'lulus'); if (o.pangkat < 2) o.pangkat = 2; { const a = ATR.slice().sort((x, y) => o.atr[y] - o.atr[x])[0]; o.atr[a] = jepit(o.atr[a] + 6, 1, 95); } catat(G, `${o.nama} menyelesaikan bimbinganmu.`, 'pribadi'); kenang(G, 5, `Meluluskan muridnya, ${o.nama}.`); return [`${o.nama} lulus dari bimbinganmu`]; }
  const r = (p.lulusan || []).find(x => x.id === o.id);
  if (!r) return [];
  if (k === 'muridPergi') { r.status = 'putus'; return [`${o.nama} memilih jalannya sendiri`]; }
  if (k === 'muridKhianat') {
    r.status = 'khianat';
    const q = orang(G, o.pasangan), u = [`${o.nama} berkhianat`, `Benang Dendam: ${o.nama}`];
    if (q) { q.pasangan = null; o.pasangan = null; }
    for (const kl of Object.values(G.klan)) if (kl.kepala === o.id) kl.kepala = null;
    for (const ds of Object.values(G.desa)) if (ds.pemimpin === o.id) ds.pemimpin = null;
    G.regu = G.regu.filter(i => i !== o.id);
    o.desa = 'lembah'; o.rep = jepit(o.rep - 30, -100, 100);
    tambahDendam(p, o, `mengkhianati ${p.nama}, gurunya`);
    if (r.jurus && G.jurus[r.jurus]) { const d = pilih(G, DESA_UTAMA.filter(x => x !== p.desa)); tambahEksposur(G, r.jurus, d, 45, false); u.push(`Eksposur ${G.jurus[r.jurus].nama} di ${DESA[d].nama} +45%`); }
    catat(G, `${o.nama}, muridmu dulu, berkhianat dan lari ke Lembah Tanpa Nama.`, 'duka'); kenang(G, 8, `Dikhianati muridnya sendiri, ${o.nama}.`);
    return u;
  }
  return [];
}
terapkanMurid.kunci = new Set(['didik', 'muridSifat', 'muridLulus', 'muridPergi', 'muridKhianat']);
export const PEMILIH_MURID = {
  murid: G => [murid(G)].filter(o => o?.hidup),
  muridBesar: G => [murid(G)].filter(o => o?.hidup && o.umur >= 12),
  temanMurid: G => temanSetia(G).map(r => r.o),
};
