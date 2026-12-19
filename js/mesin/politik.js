// Politik desa: dukungan, kursi Kepala Klan, dan keputusan musiman.
import { DESA, KLAN, ISTILAH, ATRIBUT } from '../data/dunia.js';
import { acak, bulat, peluang, pilih, jepit } from './acak.js';
import { ATR, orang, pemain, hidup, punya, catat, nikahkan, ubahRel, kuasa, terkuat, namaKlan } from './keadaan.js';
import { sisaAksi } from './aksi.js';

export const SYARAT_KEPALA = { pangkat: 3, umur: 25, suara: 55, duel: 40 };
export const TUNJANGAN_KEPALA = 40, JEDA_TANTANG = 8;
export const kepalaKlan = G => { const p = pemain(G); return !!p.klan && !p.buron && G.klan[p.klan].kepala === p.id; };
export const namaDukungan = p => (p.klan ? `Dukungan Klan ${KLAN[p.klan].nama}` : 'Dukungan rakyat');
const habis = { galat: 'Aksi musim ini sudah habis.' };

// Dukungan bergerak perlahan ke tingkat wajarnya: orang terhormat selalu punya sedikit pengikut.
const wajar = p => jepit(8 + p.pangkat * 4 + p.rep * 0.3, 0, 45);
export function tambahDukungan(G, n) {
  const p = pemain(G), lama = p.dukungan ?? Math.round(wajar(p));
  if (n > 0) n *= 1.15 - lama / 125; // makin banyak pendukung, makin sulit menambahnya
  p.dukungan = Math.round(jepit(lama + n, 0, 100));
  const d = p.dukungan - lama;
  return d ? [`Dukungan ${d > 0 ? '+' : ''}${d}`] : [];
}

// ---------- Mencari dukungan (memakai aksi pribadi) ----------
export const BIAYA_BANTU = 60;
export function lobi(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  G.aksi++;
  p.stress = jepit(p.stress + 3, 0, 100);
  return { judul: p.klan ? 'Minum teh dengan para tetua' : 'Berkeliling pasar', teks: pilih(G, p.klan ? ['Tiga tetua, tiga pendapat, satu teko. Di cangkir kelima mereka mulai memanggilmu dengan nama depan.', 'Kamu lebih banyak mendengar daripada bicara. Ternyata itu yang mereka cari.', 'Tetua tertua tidak mengatakan setuju. Ia hanya menuangkan tehmu lebih dulu.'] : ['Penjual ikan, pandai besi, dan janda di ujung jalan punya keluhan yang sama. Kamu mencatatnya.', 'Anak-anak mengikutimu sampai jembatan. Orang tua mereka mengikuti dengan mata.']), ubah: [...tambahDukungan(G, 5 + p.atr.karisma / 10), 'Stress +3'] };
}
export function bantuKeluarga(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (p.ryo < BIAYA_BANTU) return { galat: `Butuh ${BIAYA_BANTU} ${ISTILAH.uang}.` };
  G.aksi++; p.ryo -= BIAYA_BANTU; p.rep = jepit(p.rep + 1, -100, 100);
  return { judul: 'Bantuan diam-diam', teks: pilih(G, ['Atap yang bocor, obat yang mahal, dan satu utang lama. Besoknya semua orang tahu, meski kamu tidak bercerita.', 'Kamu membayar biaya pemakaman seseorang yang hampir tidak kamu kenal. Keluarganya tidak akan lupa.']), ubah: [`${ISTILAH.uang} -${BIAYA_BANTU}`, ...tambahDukungan(G, 9), 'Reputasi +1'] };
}
const muda = (G, p) => hidup(G).filter(o => o.desa === p.desa && o.klan === p.klan && o.id !== p.id && o.umur >= 6 && o.umur <= 24);
export function latihMuda(G) {
  const p = pemain(G), m = muda(G, p);
  if (sisaAksi(G) < 1) return habis;
  if (!m.length) return { galat: 'Tidak ada anggota muda yang bisa dilatih.' };
  G.aksi++;
  const dua = [...m].sort(() => acak(G) - 0.5).slice(0, 2);
  for (const o of dua) { const a = pilih(G, ATR); o.atr[a] = jepit(o.atr[a] + 4, 1, 95); ubahRel(p, o.id, 8); }
  return { judul: 'Guru untuk satu sore', teks: `${dua.map(o => o.nama).join(' dan ')} pulang dengan lutut lecet dan cerita yang akan diulang di meja makan.`, ubah: [...tambahDukungan(G, 3 + p.atr.wawasan / 14), ...dua.map(o => `Trust ${o.nama} naik`)] };
}

// ---------- Merebut kursi ----------
export function peluangSuara(G, kepala, bonus = 0) {
  const p = pemain(G);
  return Math.round(jepit((p.dukungan || 0) * 1.05 + bonus - 8 - (kepala ? kepala.atr.karisma * 0.25 + Math.max(0, kepala.rep) * 0.15 : 0), 5, 95));
}
export function syaratKepala(G) {
  const p = pemain(G), tunggu = JEDA_TANTANG - (G.hitung - (p.tantang ?? -99));
  return [
    { nama: 'Pangkat Jonin', ada: p.pangkat >= SYARAT_KEPALA.pangkat }, { nama: `Usia ${SYARAT_KEPALA.umur}`, ada: p.umur >= SYARAT_KEPALA.umur },
    { nama: `Dukungan ${SYARAT_KEPALA.duel}`, ada: (p.dukungan || 0) >= SYARAT_KEPALA.duel }, ...(tunggu > 0 ? [{ nama: `Menunggu ${tunggu} musim sejak tantangan terakhir`, ada: false }] : []),
  ];
}
export const layakKepala = G => { const p = pemain(G); return !!p.klan && !p.buron && p.pangkat >= SYARAT_KEPALA.pangkat && p.umur >= SYARAT_KEPALA.umur; };
export function tantang(G) {
  const p = pemain(G);
  if (sisaAksi(G) < 1) return habis;
  if (!layakKepala(G) || kepalaKlan(G) || syaratKepala(G).some(s => !s.ada)) return { galat: 'Syaratnya belum terpenuhi.' };
  G.aksi++; p.tantang = G.hitung;
  G.antre.unshift({ id: 'tantang_kepala', ctx: { target: G.klan[p.klan].kepala, musuh: p.desa } });
  return { mulai: true };
}
function naikKepala(G) {
  const p = pemain(G), lama = orang(G, G.klan[p.klan].kepala);
  G.klan[p.klan].kepala = p.id; G.kursi = null;
  p.dukungan = Math.max(p.dukungan || 0, 50); p.keputusan = null;
  catat(G, `${lama && lama.id !== p.id ? `${lama.nama} menyerahkan kursinya. ` : ''}Kamu sekarang Kepala Klan ${KLAN[p.klan].nama}.`, 'pribadi');
  return [`Jabatan baru: Kepala Klan ${KLAN[p.klan].nama}`];
}
export function turunKepala(G, kabar) {
  const p = pemain(G);
  if (!p.klan || G.klan[p.klan].kepala !== p.id) return [];
  const ganti = terkuat(G, o => o.klan === p.klan && o.desa === KLAN[p.klan].desa);
  G.klan[p.klan].kepala = ganti?.id ?? null; p.tantang = G.hitung; p.dukungan = Math.min(p.dukungan || 0, 25);
  catat(G, kabar || `Kamu turun dari kursi Kepala Klan ${KLAN[p.klan].nama}.${ganti ? ` ${ganti.nama} menggantikanmu.` : ''}`, 'duka');
  return ['Jabatan Kepala Klan dilepas'];
}

// ---------- Keputusan Kepala Klan: satu per musim, tanpa aksi pribadi ----------
export const kasKlan = G => (G.klan[pemain(G).klan].kas ??= 200);
const lajang = (G, p) => hidup(G).filter(o => o.desa === p.desa && o.id !== p.id && !o.pasangan && o.umur >= 20 && o.umur <= 38 && !G.regu.includes(o.id) && (p.relasi[o.id]?.trust ?? 0) < 55);
function pasanganJodoh(G) {
  const p = pemain(G), semua = lajang(G, p);
  for (const a of semua.filter(o => o.klan === p.klan)) {
    const b = semua.find(o => o.jk !== a.jk && Math.abs(o.umur - a.umur) < 9 && !o.ortu.some(i => a.ortu.includes(i)) && (p.klan === 'akar' ? o.klan === 'akar' : o.klan !== p.klan && o.klan !== 'akar'));
    if (b) return [a, b];
  }
  return null;
}
export const KEPUTUSAN = [
  { id: 'iuran', nama: 'Naikkan iuran', ket: 'Kas klan +130, dukungan -8', lakukan: G => { G.klan[pemain(G).klan].kas += 130; return ['Kas klan +130', ...tambahDukungan(G, -8)]; }, teks: 'Semua orang membayar. Tidak ada yang mengucapkan selamat pagi selama seminggu.' },
  { id: 'ringan', nama: 'Ringankan iuran', ket: 'Dukungan naik banyak', kas: 70, lakukan: G => tambahDukungan(G, 8), teks: 'Di malam pengumuman itu, ada yang meninggalkan sekeranjang kesemek di depan pintumu.' },
  { id: 'didik', nama: 'Latih semua anggota muda', ket: 'Anggota usia 6-24 makin kuat, dukungan naik', kas: 90, lakukan: G => { const m = muda(G, pemain(G)); for (const o of m) { const a = pilih(G, ATR); o.atr[a] = jepit(o.atr[a] + 3, 1, 95); } return [`${m.length} anggota muda makin kuat`, ...tambahDukungan(G, 4)]; }, teks: 'Halaman klan penuh suara kayu beradu dari pagi sampai malam.' },
  { id: 'jodoh', nama: 'Jodohkan dua anggota', ket: 'Ikatan baru, kepuasan dan dukungan naik', kas: 40, bisa: pasanganJodoh, tolak: 'Tidak ada pasangan yang cocok sekarang', lakukan: G => { const [a, b] = pasanganJodoh(G), p = pemain(G); nikahkan(a, b); G.klan[p.klan].puas = jepit(G.klan[p.klan].puas + 4, 0, 100); if (b.klan && b.klan !== p.klan) G.klan[b.klan].puas = jepit(G.klan[b.klan].puas + 6, 0, 100); return [`${a.nama} menikah dengan ${b.nama} (${namaKlan(b)})`, ...tambahDukungan(G, 5)]; }, teks: 'Kedua keluarga menangis di upacara itu. Separuhnya karena bahagia.' },
  { id: 'dukung', nama: `Dukung ${ISTILAH.pemimpin}`, ket: 'Kepuasan klan +15, kas desa naik, reputasi +3, dukungan -3', kas: 100, lakukan: G => { const p = pemain(G); G.klan[p.klan].puas = jepit(G.klan[p.klan].puas + 15, 0, 100); G.desa[p.desa].kas += 100; p.rep = jepit(p.rep + 3, -100, 100); return ['Kepuasan klan +15', `Kas ${DESA[p.desa].nama} +100`, 'Reputasi +3', ...tambahDukungan(G, -3)]; }, teks: 'Kamu berdiri di sebelah kanannya saat pengumuman. Semua orang memperhatikan siapa yang berdiri di sebelah kiri.' },
  { id: 'tekan', nama: `Tekan ${ISTILAH.pemimpin}`, ket: 'Minta bagian dari kas desa. Gagal berarti malu', cek: G => Math.round(jepit(0.5 + (pemain(G).atr.karisma - (orang(G, G.desa[pemain(G).desa].pemimpin)?.atr.karisma ?? 40)) / 70, 0.1, 0.9) * 100), lakukan: (G, ok) => { const p = pemain(G); if (!ok) { p.rep = jepit(p.rep - 4, -100, 100); return ['Reputasi -4', ...tambahDukungan(G, -5)]; } const n = Math.min(160, G.desa[p.desa].kas); G.desa[p.desa].kas -= n; G.klan[p.klan].kas += n; return [`Kas klan +${n}`, `Kas ${DESA[p.desa].nama} -${n}`, ...tambahDukungan(G, 8)]; }, teks: 'Ia menandatanganinya tanpa melihatmu.', gagal: 'Ia membiarkanmu selesai bicara, lalu bertanya apakah ada yang lain. Di depan semua orang.' },
  { id: 'pribadi', nama: 'Pakai kas klan untuk diri sendiri', ket: `${ISTILAH.uang} +150, dukungan -14`, kas: 150, lakukan: G => { pemain(G).ryo += 150; return [`${ISTILAH.uang} +150`, 'Kas klan -150', ...tambahDukungan(G, -14)]; }, teks: 'Bendahara tidak berkata apa-apa. Ia menulis angkanya sedikit lebih besar dari biasanya.' },
];
export const bisaMemutuskan = G => kepalaKlan(G) && pemain(G).keputusan !== G.hitung;
export const kunciKeputusan = (G, k) => (k.kas && kasKlan(G) < k.kas ? `Kas klan butuh ${k.kas}` : k.bisa && !k.bisa(G) ? k.tolak : null);
export function putuskan(G, id) {
  const p = pemain(G), k = KEPUTUSAN.find(x => x.id === id);
  if (!bisaMemutuskan(G)) return { galat: 'Keputusan musim ini sudah diambil.' };
  if (!k || kunciKeputusan(G, k)) return { galat: kunciKeputusan(G, k) || 'Keputusan tidak dikenal.' };
  p.keputusan = G.hitung; kasKlan(G);
  const ok = !k.cek || acak(G) * 100 < k.cek(G);
  if (k.kas) G.klan[p.klan].kas -= k.kas;
  return { judul: k.nama, teks: ok ? k.teks : k.gagal, ubah: k.lakukan(G, ok) };
}

// ---------- Tiap musim ----------
export function politikMusiman(G) {
  const p = pemain(G);
  if (p.umur < 12) return;
  p.dukungan ??= Math.round(wajar(p));
  if (p.buron) { p.dukungan = Math.max(0, p.dukungan - 4); G.kursi = null; return; }
  if (kepalaKlan(G)) {
    const ks = G.klan[p.klan];
    ks.kas = kasKlan(G) + 12 + hidup(G).filter(o => o.klan === p.klan && o.desa === p.desa && o.pangkat).length * 2;
    p.ryo += TUNJANGAN_KEPALA;
    p.dukungan = Math.round(jepit(p.dukungan - 3 + (ks.puas > 55 ? 1 : ks.puas < 30 ? -2 : 0) + (p.keputusan === G.hitung - 1 ? 1 : -1), 0, 100));
    // Penantang muncul saat dukungan menipis, dan pasti muncul di bawah 15.
    const tenang = G.hitung - (G.terakhir.digulingkan ?? -99) < 8;
    if (p.dukungan < 15 || (!tenang && p.dukungan < 55 && peluang(G, (55 - p.dukungan) / 220))) G.antre.push({ id: 'digulingkan', ctx: {} });
    else if (ks.puas < 14 && G.hitung - (G.terakhir.desakan ?? -99) >= 6) G.antre.push({ id: 'desakan', ctx: {} });
  } else {
    const w = wajar(p);
    if (p.dukungan > w) p.dukungan = Math.max(Math.round(w), p.dukungan - 1); else if (peluang(G, 0.5)) p.dukungan = Math.min(Math.round(w), p.dukungan + 1);
    // Kursi kepala klan baru saja kosong dan pemain layak mengisinya.
    if (G.kursi && G.kursi.klan === p.klan && layakKepala(G) && p.dukungan >= 20) G.antre.push({ id: 'kursi_kosong', ctx: { target: G.kursi.ganti, musuh: p.desa } });
  }
  G.kursi = null;
}

// Dampak khusus politik untuk kartu event. null kalau kuncinya bukan milik politik.
export function terapkanPolitik(G, k, n) {
  const p = pemain(G), ks = p.klan && G.klan[p.klan];
  if (k === 'dukungan') return tambahDukungan(G, n);
  if (k === 'kepala') return naikKepala(G);
  if (k === 'lepasKepala') return turunKepala(G);
  if (k === 'puas' && ks) { ks.puas = jepit(ks.puas + n, 0, 100); return [`Kepuasan klan ${n > 0 ? '+' : ''}${n}`]; }
  if (k === 'kasKlan' && ks) { ks.kas = Math.max(0, kasKlan(G) + n); return [`Kas klan ${n > 0 ? '+' : ''}${n}`]; }
  if (k === 'okashiraMundur') {
    const d = G.desa[p.desa], lama = orang(G, d.pemimpin), baru = terkuat(G, o => o.desa === p.desa && o.pangkat >= 2 && o.id !== lama?.id);
    if (!baru) return [];
    d.pemimpin = baru.id; if (ks) ks.puas = 60;
    catat(G, `${lama?.nama ?? 'Pemimpin lama'} mundur karena tekanan klan. ${baru.nama} menjadi ${ISTILAH.pemimpin} ${DESA[p.desa].nama}.`, 'politik');
    return [`${baru.nama} menjadi ${ISTILAH.pemimpin}`];
  }
  return null;
}
terapkanPolitik.kunci = new Set(['dukungan', 'kepala', 'lepasKepala', 'puas', 'kasKlan', 'okashiraMundur']);
