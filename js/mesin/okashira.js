// Jabatan Okashira: pemilihan, mosi, keputusan dalam dan luar negeri, dan cara kehilangannya.
import { DESA, DESA_UTAMA, KLAN, ISTILAH } from '../data/dunia.js';
import { krisisDi, lawanWabah } from './bencana.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { orang, pemain, hidup, catat, hub, musuhPerang, terkuat, kuasa, kenang } from './keadaan.js';
import { militer } from './dunia.js';
import { sisaAksi } from './aksi.js';
import { tambahDukungan, turunKepala } from './politik.js';

export const SYARAT_OKASHIRA = { pangkat: 3, umur: 30, rep: 40 };
export const TUNJANGAN_OKASHIRA = 90, JEDA_MOSI = 10, PAJAK_WAJAR = 40;
export const okashira = G => { const p = pemain(G); return !p.buron && G.desa[p.desa]?.pemimpin === p.id; };
export const klanDesa = d => Object.keys(KLAN).filter(k => KLAN[k].desa === d);
export const pajakDesa = (G, d) => G.desa[d].pajak ?? PAJAK_WAJAR;
export const rataPuas = G => { const k = klanDesa(pemain(G).desa); return k.reduce((s, x) => s + G.klan[x].puas, 0) / k.length; };
const habis = { galat: 'Aksi musim ini sudah habis.' };

// ---------- Suara ----------
// Empat blok suara: tiga klan dan rakyat. Peluang menang adalah rata-ratanya dikurangi pesona lawan.
export function blokSuara(G, lawan) {
  const p = pemain(G), b = n => Math.round(jepit(n, 0, 100));
  const klan = klanDesa(p.desa).map(k => ({
    id: k, nama: `Klan ${KLAN[k].nama}`, sendiri: k === p.klan,
    nilai: b((k === p.klan ? 20 + (p.dukungan || 0) * 0.9 : 12 + p.atr.karisma * 0.3 + (G.klan[k].simpati || 0)) - (lawan?.klan === k && k !== p.klan ? 22 : 0)),
  }));
  return [...klan, { id: 'rakyat', nama: 'Rakyat', nilai: b(p.rep * 0.7 + (p.klan ? (p.dukungan || 0) * 0.15 : 18 + (p.dukungan || 0) * 0.7)) }];
}
export function peluangPemilu(G, lawan, bonus = 0) {
  const s = blokSuara(G, lawan), r = s.reduce((a, x) => a + x.nilai, 0) / s.length;
  return Math.round(jepit(r * 1.25 - 4 + bonus - (lawan ? lawan.atr.karisma * 0.18 + Math.max(0, lawan.rep) * 0.1 : 0), 5, 95));
}
export const syaratOkashira = G => { const p = pemain(G); return [
  { nama: 'Pangkat Jonin', ada: p.pangkat >= SYARAT_OKASHIRA.pangkat }, { nama: `Usia ${SYARAT_OKASHIRA.umur}`, ada: p.umur >= SYARAT_OKASHIRA.umur }, { nama: `Reputasi ${SYARAT_OKASHIRA.rep}`, ada: p.rep >= SYARAT_OKASHIRA.rep },
]; };
export const layakOkashira = G => !pemain(G).buron && syaratOkashira(G).every(s => s.ada);

export function temuiKlan(G, k) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  G.aksi++;
  const ks = G.klan[k], n = Math.round((9 + p.atr.karisma / 9) * (1.1 - (ks.simpati || 0) / 100));
  ks.simpati = jepit((ks.simpati || 0) + n, 0, 80);
  return { judul: `Bertamu ke Klan ${KLAN[k].nama}`, teks: pilih(G, ['Mereka menyambutmu di ruang depan. Di kunjungan berikutnya, mungkin ruang tengah.', 'Kamu menghabiskan semua hidangan, termasuk yang sengaja dibuat tidak enak. Mereka tertawa untuk pertama kalinya.', 'Tidak ada janji yang diucapkan. Tetapi saat kamu pulang, ada yang mengantarmu sampai gerbang.']), ubah: [`Simpati Klan ${KLAN[k].nama} +${n}`] };
}

// ---------- Mosi tidak percaya ----------
export const peluangMosi = G => Math.round(jepit(78 - rataPuas(G) * 0.95 + (pemain(G).dukungan || 0) * 0.3, 5, 90));
export const tungguMosi = G => Math.max(0, JEDA_MOSI - (G.hitung - (pemain(G).mosi ?? -99)));
export function ajukanMosi(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (!orang(G, G.desa[p.desa].pemimpin)?.hidup) return { galat: 'Kursinya sedang kosong. Pemilihan digelar musim depan.' };
  if (!layakOkashira(G) || okashira(G) || tungguMosi(G)) return { galat: 'Mosi belum bisa diajukan.' };
  G.aksi++; p.mosi = G.hitung;
  const lama = orang(G, G.desa[p.desa].pemimpin);
  if (acak(G) * 100 < peluangMosi(G)) {
    const u = kosongkan(G, `${lama.nama} jatuh oleh mosi tidak percaya yang kamu ajukan.`);
    return { judul: 'Mosi diterima', teks: 'Stempel desa diletakkan di tengah meja. Untuk beberapa saat tidak ada yang berani menyentuhnya.', ubah: u };
  }
  p.rep = jepit(p.rep - 4, -100, 100); p.stress = jepit(p.stress + 8, 0, 100);
  return { judul: 'Mosi ditolak', teks: `${lama.nama} membacakan namamu dari daftar pengusul. Daftar itu hanya berisi satu nama.`, ubah: ['Reputasi -4', 'Stress +8', ...tambahDukungan(G, -12)] };
}
// Pemimpin sekarang turun, seorang pejabat sementara naik, lalu pemilihan digelar.
function kosongkan(G, kabar) {
  const p = pemain(G), d = G.desa[p.desa], lama = d.pemimpin, ganti = terkuat(G, o => o.desa === p.desa && o.pangkat >= 2 && o.id !== lama);
  if (!ganti) return [];
  d.pemimpin = ganti.id; catat(G, `${kabar} ${ganti.nama} memegang jabatan sementara.`, 'politik');
  if (layakOkashira(G)) G.antre.push({ id: 'pemilihan', ctx: { target: ganti.id, musuh: p.desa } });
  return [`${ganti.nama} menjadi ${ISTILAH.pemimpin} sementara`];
}

export function naikOkashira(G, kudeta) {
  const p = pemain(G), d = G.desa[p.desa], lama = orang(G, d.pemimpin);
  if (p.klan && G.klan[p.klan].kepala === p.id) turunKepala(G, `Kamu melepas kursi Kepala Klan ${KLAN[p.klan].nama} untuk memimpin desa.`);
  d.pemimpin = p.id; G.kursiDesa = null;
  G.antre = G.antre.filter(a => !['kursi_kosong', 'tantang_kepala', 'digulingkan', 'desakan', 'pemilihan'].includes(a.id));
  p.keputusan = null;
  p.dukungan = Math.max(p.dukungan || 0, kudeta ? 40 : 55);
  for (const k of klanDesa(p.desa)) G.klan[k].puas = jepit(k === p.klan ? 65 : kudeta ? 35 : 45 + (G.klan[k].simpati || 0) * 0.3, 0, 100);
  if (kudeta && lama && lama.id !== p.id) { lama.desa = 'lembah'; G.bara = jepit(G.bara + 5, 0, 100); }
  catat(G, kudeta ? `Kamu merebut ${DESA[p.desa].nama} lewat kudeta. ${lama?.nama ?? 'Pemimpin lama'} diasingkan ke Lembah Tanpa Nama.` : `Kamu terpilih menjadi ${ISTILAH.pemimpin} ${DESA[p.desa].nama}.`, 'pribadi');
  kenang(G, 10, kudeta ? `Merebut kursi ${ISTILAH.pemimpin} ${DESA[p.desa].nama} lewat kudeta.` : `Terpilih menjadi ${ISTILAH.pemimpin} ${DESA[p.desa].nama}.`, { gelar: ISTILAH.pemimpin });
  return [`Jabatan baru: ${ISTILAH.pemimpin} ${DESA[p.desa].nama}`];
}
export function turunOkashira(G, kabar) {
  const p = pemain(G), d = G.desa[p.desa];
  if (d?.pemimpin !== p.id) return [];
  const ganti = terkuat(G, o => o.desa === p.desa && o.pangkat >= 2);
  d.pemimpin = ganti?.id ?? null; p.mosi = G.hitung; p.dukungan = Math.min(p.dukungan || 0, 25); p.janji = null;
  catat(G, kabar || `Kamu turun dari jabatan ${ISTILAH.pemimpin}.${ganti ? ` ${ganti.nama} menggantikanmu.` : ''}`, 'duka');
  return [`Jabatan ${ISTILAH.pemimpin} dilepas`];
}

// ---------- Keputusan: satu per musim ----------
const semuaPuas = (G, n, kecuali) => { for (const k of klanDesa(pemain(G).desa)) if (k !== kecuali) G.klan[k].puas = jepit(G.klan[k].puas + n, 0, 100); return [`Kepuasan semua klan ${n > 0 ? '+' : ''}${n}`]; };
const geserPajak = n => G => { const d = pemain(G).desa; G.desa[d].pajak = pajakDesa(G, d) + n; return [`Pajak misi ${G.desa[d].pajak}%`]; };
const palingKesal = G => klanDesa(pemain(G).desa).sort((a, b) => G.klan[a].puas - G.klan[b].puas)[0];
export const DALAM = [
  { id: 'pajaknaik', nama: 'Naikkan pajak misi', ket: 'Kas desa naik tiap musim, klan dan dukungan turun', bisa: G => pajakDesa(G, pemain(G).desa) < 60, tolak: 'Pajak sudah setinggi mungkin', lakukan: G => [...geserPajak(10)(G), ...semuaPuas(G, -6), ...tambahDukungan(G, -6)], teks: 'Bendahara tersenyum. Ia satu-satunya.' },
  { id: 'pajakturun', nama: 'Turunkan pajak misi', ket: 'Bayaran misi semua orang naik, kas desa melambat', bisa: G => pajakDesa(G, pemain(G).desa) > 20, tolak: 'Pajak sudah serendah mungkin', lakukan: G => [...geserPajak(-10)(G), ...semuaPuas(G, 6), ...tambahDukungan(G, 7)], teks: 'Malam itu kedai kehabisan sake sebelum tengah malam.' },
  { id: 'militer', nama: 'Tambah anggaran militer', ket: 'Kekuatan desa +25, memudar perlahan', kas: 200, lakukan: G => { const d = G.desa[pemain(G).desa]; d.bonus = (d.bonus || 0) + 25; return ['Kekuatan militer +25']; }, teks: 'Bengkel senjata menyala sampai pagi selama sebulan.' },
  { id: 'klan', nama: 'Redakan klan yang paling kesal', ket: G => `Klan ${KLAN[palingKesal(G)].nama}: kepuasan +22`, kas: 160, lakukan: G => { const k = palingKesal(G); G.klan[k].puas = jepit(G.klan[k].puas + 22, 0, 100); return [`Kepuasan Klan ${KLAN[k].nama} +22`]; }, teks: 'Peti itu diterima tanpa ucapan terima kasih, yang di antara klan sudah berarti banyak.' },
  { id: 'rakyat', nama: 'Bantu rakyat', ket: 'Dukungan dan reputasi naik', kas: 140, lakukan: G => { const p = pemain(G); p.rep = jepit(p.rep + 3, -100, 100); return [...tambahDukungan(G, 13), 'Reputasi +3']; }, teks: 'Atap sekolah diperbaiki, dua jembatan diganti, dan satu patungmu ditolak dengan halus.' },
  // Hanya muncul saat ada kejadian besar
  { id: 'tabib', nama: 'Kerahkan semua tabib', ket: 'Wabah di desa lebih cepat reda, dukungan naik', kas: 150, tampil: G => krisisDi(G) === 'wabah', lakukan: G => { lawanWabah(G, pemain(G).desa, 2); return ['Wabah lebih cepat reda', ...tambahDukungan(G, 8)]; }, teks: 'Balai Dewan berubah jadi bangsal. Mejamu dipakai menjemur perban.' },
  { id: 'gerbang', nama: 'Tutup gerbang desa', ket: 'Wabah tidak bisa masuk atau keluar. Bayaran misi -10% sampai reda', tampil: G => G.krisis?.jenis === 'wabah' && !G.krisis.tutup.includes(pemain(G).desa), lakukan: G => { G.krisis.tutup.push(pemain(G).desa); return ['Gerbang desa ditutup', ...tambahDukungan(G, -4)]; }, teks: 'Palang diturunkan saat matahari terbenam. Di kedua sisinya ada orang yang tidak sempat.' },
  { id: 'lumbung', nama: 'Buka lumbung desa', ket: 'Semua klan lebih puas, dukungan naik banyak', kas: 170, tampil: G => krisisDi(G) === 'paceklik', lakukan: G => [...semuaPuas(G, 9), ...tambahDukungan(G, 12)], teks: 'Antreannya mengular sampai jembatan, dan tidak ada satu pun yang mendorong.' },
];
export const statusHub = (G, d) => { const h = hub(G, pemain(G).desa, d); return h.status === 'damai' && h.aliansi ? 'aliansi' : h.status; };
const lawanDamai = (G, d) => { const h = hub(G, pemain(G).desa, d), o = orang(G, G.desa[d].pemimpin); return Math.round(jepit(0.5 + (pemain(G).atr.karisma - (o?.atr.karisma ?? 40)) / 80 + h.nilai / 250 + (h.status === 'perang' ? Math.min(0.2, (G.hitung - h.sejak) * 0.03) : 0.12), 0.08, 0.92) * 100); };
export const LUAR = [
  { id: 'utusan', nama: 'Kirim utusan damai', kas: 80, ket: (G, d) => (hub(G, pemain(G).desa, d).status === 'perang' ? 'Kalau berhasil, perang berhenti tanpa pemenang' : 'Kalau berhasil, hubungan membaik banyak'), cek: lawanDamai,
    lakukan: (G, d, ok) => { const h = hub(G, pemain(G).desa, d); if (!ok) { h.nilai = jepit(h.nilai - 3, -100, 100); return ['Utusan pulang tanpa hasil']; } if (h.status === 'perang') { h.status = 'siaga'; h.sejak = G.hitung; h.nilai = -20; catat(G, `Utusanmu mengakhiri perang dengan ${DESA[d].nama}.`, 'politik'); return [`Perang dengan ${DESA[d].nama} berhenti`, ...tambahDukungan(G, 8)]; } h.nilai = jepit(h.nilai + 24, -100, 100); return [`Hubungan dengan ${DESA[d].nama} membaik`]; }, teks: 'Utusanmu pulang membawa teh, cendera mata, dan kalimat yang dipilih dengan hati-hati.', gagal: 'Utusanmu pulang lebih cepat dari jadwal. Tidak ada yang bertanya kenapa.' },
  { id: 'aliansi', nama: 'Bentuk aliansi', kas: 120, ket: 'Saling membantu saat perang. Butuh hubungan 20', bisa: (G, d) => { const h = hub(G, pemain(G).desa, d); return h.status === 'damai' && h.nilai >= 20 && !h.aliansi; }, tolak: (G, d) => (hub(G, pemain(G).desa, d).aliansi ? 'Sudah bersekutu' : 'Hubungan belum cukup baik'),
    lakukan: (G, d) => { const p = pemain(G), h = hub(G, p.desa, d); h.aliansi = true; h.nilai = Math.max(h.nilai, 40); G.bara = jepit(G.bara - 8, 0, 100); p.rep = jepit(p.rep + 5, -100, 100); catat(G, `${DESA[p.desa].nama} dan ${DESA[d].nama} menandatangani aliansi.`, 'politik'); kenang(G, 5, `Menandatangani aliansi dengan ${DESA[d].nama}.`); return [`Aliansi dengan ${DESA[d].nama}`, 'Reputasi +5', ...tambahDukungan(G, 6)]; }, teks: 'Dua stempel, satu gulungan, dan jabat tangan yang sedikit terlalu lama.' },
  { id: 'perang', nama: 'Nyatakan perang', kas: 150, ket: 'Menang berarti rampasan dan dukungan besar. Kalah bisa menjatuhkanmu', bisa: (G, d) => { const p = pemain(G); return hub(G, p.desa, d).status !== 'perang' && !musuhPerang(G, p.desa).length && !musuhPerang(G, d).length; }, tolak: 'Salah satu desa sedang berperang',
    lakukan: (G, d) => { const p = pemain(G), h = hub(G, p.desa, d), khianat = h.aliansi; h.status = 'perang'; h.sejak = G.hitung; h.aliansi = false; h.nilai = Math.min(h.nilai, -60); G.bara = jepit(G.bara + 10, 0, 100); p.rep = jepit(p.rep - (khianat ? 18 : 6), -100, 100); catat(G, `Kamu menyatakan perang terhadap ${DESA[d].nama}.${khianat ? ' Aliansi kalian putus malam itu juga.' : ''}`, 'perang'); kenang(G, 7, `Menyatakan perang terhadap ${DESA[d].nama}.`); G.antre.push({ id: 'wajib', ctx: { musuh: d } }); return [`Perang dengan ${DESA[d].nama}`, `Reputasi ${khianat ? -18 : -6}`, ...semuaPuas(G, -4)]; }, teks: 'Lonceng menara berbunyi atas perintahmu. Bunyinya sama saja dengan yang dulu, tetapi terdengar berbeda.' },
];
const nilaiKet = (x, ...a) => (typeof x === 'function' ? x(...a) : x);
export const ketKeputusan = (G, k, d) => nilaiKet(k.ket, G, d);
export const bisaMemerintah = G => okashira(G) && pemain(G).keputusan !== G.hitung;
export const kunciPerintah = (G, k, d) => (k.tampil && !k.tampil(G) ? 'Tidak diperlukan sekarang' : k.kas && G.desa[pemain(G).desa].kas < k.kas ? `Kas desa butuh ${k.kas}` : k.bisa && !k.bisa(G, d) ? nilaiKet(k.tolak, G, d) : null);
export function perintahkan(G, id, d) {
  const p = pemain(G), k = [...DALAM, ...LUAR].find(x => x.id === id);
  if (!bisaMemerintah(G)) return { galat: 'Keputusan musim ini sudah diambil.' };
  if (!k || (LUAR.includes(k) && (!DESA_UTAMA.includes(d) || d === p.desa))) return { galat: 'Keputusan tidak dikenal.' };
  const kunci = kunciPerintah(G, k, d);
  if (kunci) return { galat: kunci };
  p.keputusan = G.hitung;
  const ok = !k.cek || acak(G) * 100 < k.cek(G, d);
  if (k.kas) G.desa[p.desa].kas -= k.kas;
  return { judul: `${k.nama}${d ? `: ${DESA[d].nama}` : ''}`, teks: ok ? k.teks : k.gagal, ubah: LUAR.includes(k) ? k.lakukan(G, d, ok) : k.lakukan(G) };
}

// ---------- Tiap musim ----------
export function okashiraMusiman(G) {
  const p = pemain(G);
  if (p.umur < 12 || p.buron) { G.kursiDesa = null; G.hasilPerang = null; return; }
  for (const k of klanDesa(p.desa)) if (G.klan[k].simpati) G.klan[k].simpati = Math.max(0, G.klan[k].simpati - 1);
  if (okashira(G)) {
    const puas = rataPuas(G), lemah = klanDesa(p.desa).filter(k => k !== p.klan).sort((a, b) => G.klan[a].puas - G.klan[b].puas)[0], kep = orang(G, G.klan[lemah]?.kepala);
    p.ryo += TUNJANGAN_OKASHIRA;
    p.dukungan = Math.round(jepit(p.dukungan - 3 + (puas > 55 ? 2 : puas < 35 ? -2 : 0) - (musuhPerang(G, p.desa).length ? 1 : 0) + (p.keputusan === G.hitung - 1 ? 1 : -1), 0, 100));
    if (G.hasilPerang) {
      const menang = G.hasilPerang.menang === p.desa;
      if (menang || G.hasilPerang.kalah === p.desa) { tambahDukungan(G, menang ? 26 : -26); p.rep = jepit(p.rep + (menang ? 6 : -6), -100, 100); catat(G, menang ? 'Rakyat menyambutmu di gerbang. Dukunganmu melonjak.' : 'Kekalahan ini disebut dengan namamu. Dukunganmu anjlok.', 'pribadi'); }
    }
    if (p.janji != null && G.hitung >= p.janji) { if (pajakDesa(G, p.desa) > 30) { tambahDukungan(G, -22); semuaPuas(G, -8); catat(G, 'Janji menurunkan pajak tidak kamu tepati. Semua orang ingat.', 'duka'); } p.janji = null; }
    const jeda = id => G.hitung - (G.terakhir[id] ?? -99);
    if (kep && G.klan[lemah].puas < 16 && jeda('kudeta_desa') >= 6 && peluang(G, 0.45)) G.antre.push({ id: 'kudeta_desa', ctx: { target: kep.id, musuh: p.desa } });
    else if (p.dukungan < 15 || (p.dukungan < 45 && jeda('mosi_dewan') >= 8 && peluang(G, (45 - p.dukungan) / 200))) G.antre.push({ id: 'mosi_dewan', ctx: {} });
  } else if (G.kursiDesa && G.kursiDesa.desa === p.desa && layakOkashira(G)) G.antre.push({ id: 'pemilihan', ctx: { target: G.kursiDesa.ganti, musuh: p.desa } });
  G.kursiDesa = null; G.hasilPerang = null;
}

export function terapkanOkashira(G, k, n, t) {
  const p = pemain(G);
  if (k === 'okashira') { const u = naikOkashira(G, n === 'kudeta'); if (n === 'janji') { p.janji = G.hitung + 6; u.push('Janji: pajak 30% atau kurang dalam 6 musim'); } return u; }
  if (k === 'lepasOkashira') return turunOkashira(G);
  if (k === 'kosongkanKursi') return kosongkan(G, `${orang(G, G.desa[p.desa].pemimpin)?.nama ?? 'Pemimpin lama'} mundur karena tekanan klan.`);
  if (k === 'puasSemua') return semuaPuas(G, n);
  if (k === 'kasDesa') { const d = G.desa[p.desa]; d.kas = Math.max(0, d.kas + n); return [`Kas desa ${n > 0 ? '+' : ''}${n}`]; }
  if (k === 'usirTarget' && t) { const klan = t.klan; t.desa = 'lembah'; if (klan && G.klan[klan].kepala === t.id) { G.klan[klan].kepala = null; G.klan[klan].puas = 45; } catat(G, `${t.nama} diasingkan ke Lembah Tanpa Nama setelah kudetanya gagal.`, 'politik'); return [`${t.nama} diasingkan`]; }
  return null;
}
terapkanOkashira.kunci = new Set(['okashira', 'lepasOkashira', 'kosongkanKursi', 'puasSemua', 'kasDesa', 'usirTarget']);
