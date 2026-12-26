// Titik masuk: menggambar layar dan menghubungkan tombol ke mesin game.
import { DESA, DESA_UTAMA, KLAN, WARGA, ATRIBUT, ELEMEN, FUNGSI, ISTILAH, MUSIM, klanDari } from './data/dunia.js';
import { SIFAT } from './data/sifat.js';
import { RANK } from './data/misi.js';
import { duniaBaru, pemain, orang, hidup, fase, rel, waktu, umurBulat, namaKlan, namaPangkat, pangkatKeluarga, musuhPerang, kuasa, hub, ATR } from './mesin/keadaan.js';
import * as A from './mesin/aksi.js';
import { musimBerikutnya, calonPewaris, lanjutPewaris, akhiri, biayaHidup } from './mesin/musim.js';
import { bisaGelap, dataGelap, teksGelap, targetAda, peluangGelap, curigaKontrak, bayarGelap, jalankanGelap, bersihkanJejak, kuatBersih } from './mesin/gelap.js';
import { faktorAmpun, peluangAmpun, tebusan, kuatSembunyi, kuatPemburu, kabur, ringkasIkut, TRUST_IKUT, JEDA_AMPUN } from './mesin/buron.js';
import { berangkat, bertahap, beratMisi, lihatBabak, jawabBabak, namaSituasi, peran } from './mesin/babak.js';
import { BABAK } from './data/babak.js';
import { jawabDuel, jurusDuel, peluangKabur, yakin, MAKS_RONDE } from './mesin/duel.js';
import { GERAK, JENIS, KEBIASAAN } from './data/duel.js';
import * as P from './mesin/politik.js';
import * as O from './mesin/okashira.js';
import * as S from './mesin/sindikat.js';
import * as M from './mesin/mata.js';
import * as K from './mesin/pusaka.js';
import * as D from './mesin/murid.js';
import { ERA, era, syaratUjian } from './data/era.js';
import { htmlKisah, gambarKisah } from './ui/kisah.js';
import * as Bunyi from './ui/suara.js';
import * as Pasang from './ui/pasang.js';
import * as T from './mesin/target.js';
import * as B from './mesin/bencana.js';
import * as C from './mesin/cerita.js';
import * as N from './mesin/anak.js';
import { GAYA, UMUR_SIFAT } from './data/anak.js';
import { ringkasGema, asalGema, TANDA } from './mesin/gema.js';
import { BONUS_PEWARIS } from './data/target.js';
import { pelajaran, kerjakan, lewati, mulaiLatihanDuel } from './mesin/panduan.js';
import { PETUNJUK } from './data/panduan.js';
import { KAMUS } from './data/kamus.js';
import { DIDIK, EFEK_SIFAT, UMUR_LULUS, SETIA_JURUS, SETIA_SIFAT, SETIA_KHIANAT, SETIA_TEMAN } from './data/murid.js';
import { PUSAKA, GENERASI_LEGENDA, UMUR_PAKAI, UMUR_TEMPA, BIAYA_TEMPA, BIAYA_LACAK, MAKS_PUSAKA } from './data/pusaka.js';
import { gambarPusaka } from './ui/pusaka.js';
import { bukaEvent, jawabEvent } from './mesin/event.js';
import { militer } from './mesin/dunia.js';
import { simpan, muat, hapus, keTeks, dariTeks } from './mesin/simpan.js';
import { potret } from './ui/potret.js';
import { pemandangan, petaDunia, titikDesa, titikDunia, tengahGaris, GARIS, WARNA_MUSIM, WARNA_LANGIT, WARNA_LAUT, ATAP } from './ui/peta.js';
import { adegan } from './ui/adegan.js';

const $ = s => document.querySelector(s), app = $('#app'), pop = $('#pop');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const angka = n => Math.round(n).toLocaleString('id');
const jabatanDari = o => (Object.values(G?.desa || {}).some(d => d.pemimpin === o.id) ? 'okashira' : Object.values(G?.klan || {}).some(k => k.kepala === o.id) ? 'kepala' : G?.geng?.ketua === o.id ? 'ketua' : null);
const muka = o => potret({ ...o, nama: esc(o.nama) }, '', { jabatan: jabatanDari(o) });
let G = null, mode = 'desa', tempat = null, jurusPakai = {}, kunciPop = false, atrMurid = 'tempur', aksiKini = '', petunjukKini = null;
const artiPop = $('#arti');
const ingat = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const UKURAN = [['Normal', 1, 1], ['Besar', 1.15, 1.06], ['Sangat besar', 1.3, 1.12]];
const ukuranKini = () => Math.min(2, Math.max(0, +ingat('shinobi.teks') || 0));
function pasangUkuran() { const [, t, l] = UKURAN[ukuranKini()], s = document.documentElement.style; s.setProperty('--teks', t); s.setProperty('--label', l); }
pasangUkuran();
const pernahTutorial = () => { try { return localStorage.getItem('shinobi.tutorial') === 'selesai'; } catch { return false; } };
const ingatTutorial = () => { try { localStorage.setItem('shinobi.tutorial', 'selesai'); } catch { /* penyimpanan diblokir */ } };

// ---------- Layar awal ----------
let baru = { nama: '', jk: 'L', desa: 'kirimori', klan: 'akar', bakat: 'chakra', era: 'damai', tutor: !pernahTutorial(), rupa: 1 + Math.floor(Math.random() * 1e6) };
function layarAwal() {
  Bunyi.gantiTema(0);
  document.documentElement.style.setProperty('--musim', WARNA_MUSIM[0]);
  const klanDesa = Object.keys(KLAN).filter(k => KLAN[k].desa === baru.desa);
  if (baru.klan && !klanDesa.includes(baru.klan)) baru.klan = klanDesa[0];
  const k = klanDari(baru.klan), bonus = Object.entries(k.bonus).map(([a, n]) => `${ATRIBUT[a].nama} ${n > 0 ? '+' : ''}${n}`).join(', ');
  const chip = (nm, v, t) => `<label><input type="radio" name="${nm}" value="${v}" ${String(baru[nm] ?? '') === v ? 'checked' : ''}><span>${t}</span></label>`;
  const gulir = $('.awal form')?.scrollTop || 0;
  app.innerHTML = `<main class="awal"><div class="peta" style="background:${WARNA_LANGIT[0]}"><div class="panggung">${pemandangan(baru.desa, 0)}</div><header><h1>Shinobi Life Sim</h1><p>Jalani satu hidup dari akademi sampai senja, di dunia yang terus bergerak tanpa menunggumu.</p></header></div>
  <form id="buat"><div class="identitas">${potret({ rupa: baru.rupa, umur: 9, jk: baru.jk, klan: baru.klan, stress: 0, rep: 0, pangkat: 0, sifat: [], nama: 'calon murid' })}<label for="nama">Nama<input class="teks" id="nama" maxlength="18" autocomplete="off" value="${esc(baru.nama)}" placeholder="Misalnya Raiden"></label></div>
  <fieldset class="chip"><legend>Jenis kelamin</legend>${chip('jk', 'L', 'Laki-laki')}${chip('jk', 'P', 'Perempuan')}<button type="button" class="kedua" data-a="wajah">Ganti wajah</button></fieldset>
  <fieldset class="chip"><legend>Desa asal</legend>${DESA_UTAMA.map(d => chip('desa', d, DESA[d].nama)).join('')}</fieldset><p class="redup">${DESA[baru.desa].arti}. ${DESA[baru.desa].ket} ${DESA[baru.desa].konflik}</p>
  <fieldset class="chip"><legend>Klan</legend>${klanDesa.map(x => chip('klan', x, KLAN[x].nama)).join('')}${chip('klan', '', WARGA.nama)}</fieldset><p class="redup">${k.ket} ${k.beban}${bonus ? ` <b>${bonus}.</b>` : ''}</p>
  <fieldset class="chip"><legend>Bakat lahir</legend>${['chakra', 'jenius', ...(baru.klan ? ['darah'] : [])].map(s => chip('bakat', s, SIFAT[s].nama)).join('')}</fieldset><p class="redup">${SIFAT[baru.bakat].ket}</p>
  <fieldset class="chip"><legend>Era</legend>${Object.entries(ERA).map(([k, v]) => chip('era', k, v.singkat)).join('')}</fieldset><p class="redup">${ERA[baru.era].ket}</p>
  <label class="saklar"><input type="checkbox" name="tutor" ${baru.tutor ? 'checked' : ''}><span><b>Pakai tutorial</b><small>Satu pelajaran singkat tiap tahun di akademi. Bisa dilewati kapan saja.</small></span></label>
  <button class="utama">Masuk akademi</button><button type="button" class="kedua" data-a="impor">Muat simpanan</button></form></main>`;
  const f = $('#buat'); f.scrollTop = gulir;
  f.onchange = e => {
    if (e.target.id === 'nama') return;
    if (e.target.name === 'tutor') { baru.tutor = e.target.checked; return; }
    baru.nama = $('#nama').value; baru[e.target.name] = e.target.value || null;
    if (!baru.klan && baru.bakat === 'darah') baru.bakat = 'chakra';
    const { name, value } = e.target; layarAwal(); document.querySelector(`[name=${name}][value="${value}"]`)?.focus();
  };
  f.oninput = e => { if (e.target.id === 'nama') baru.nama = e.target.value; };
  f.onsubmit = e => {
    e.preventDefault();
    G = duniaBaru({ ...baru, nama: baru.nama.trim() || (baru.jk === 'L' ? 'Raiden' : 'Kasumi') });
    pemain(G).rupa = baru.rupa; mode = 'desa'; simpan(G); gambar(); scrollTo(0, 0); sambutan();
  };
}

// ---------- Layar main ----------
const TEMPAT = {
  akademi: { nama: 'Akademi', boleh: p => fase(p) === 'akademi' }, lapangan: { nama: 'Lapangan Latihan', boleh: p => fase(p) !== 'akademi' },
  markas: { nama: 'Markas Misi', umur: 12 }, balai: { nama: 'Balai Gulungan', umur: 12 }, dewan: { nama: 'Balai Dewan', boleh: p => fase(p) !== 'akademi' && !p.buron, kunci: p => (p.pangkat < 2 ? 'Chunin' : null) }, kedai: { nama: 'Kedai' }, klinik: { nama: 'Klinik' }, gang: { nama: 'Pasar Gelap', boleh: bisaGelap }, sindikat: { nama: 'Markas Sindikat', boleh: p => !!p.buron, kunci: p => (S.isKetua(G) || p.buron.nilai >= S.syaratKetua(G) ? null : `buruan ${S.syaratKetua(G)}`) }, gerbang: { nama: 'Gerbang', boleh: p => !!p.buron }, rumah: { nama: 'Rumah' },
};
const bintang = k => `<svg viewBox="0 0 24 24" class="${k}" aria-hidden="true"><path d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z"/></svg>`;
function bar(nama, n, maks, k = '', potong = 0) { return `<div class="bar"><span>${nama}</span><i><b class="${k}" style="width:${Math.max(0, n)}%"></b>${potong > 0 ? `<u style="width:${potong}%"></u>` : ''}</i><em>${Math.round(n)}${maks ? `/${Math.round(maks)}` : ''}</em></div>`; }
// Di Lembah Tanpa Nama, tempat yang sama punya nama lain.
const NAMA_LEMBAH = { markas: 'Bursa Kontrak', balai: 'Kolektor Gulungan', klinik: 'Tabib', rumah: 'Pondok' };
const namaTempat = id => (pemain(G).buron && NAMA_LEMBAH[id]) || TEMPAT[id].nama;
const statusDesa = d => d === 'lembah' ? 'buron' : musuhPerang(G, d).length ? 'perang' : DESA_UTAMA.some(x => x !== d && hub(G, x, d).status === 'siaga') ? 'siaga' : 'damai';
// Kejadian besar yang sedang terasa di tempat pemain. Dipakai peta, musik, dan tombol di pojok peta.
const kejadian = () => { const d = pemain(G).desa; return B.sedangTurnamen(G) ? (G.turnamen.tuan === d ? 'arena' : 'turnamen') : B.krisisDi(G); };
const NAMA_KEJADIAN = { arena: 'Turnamen', turnamen: 'Turnamen', wabah: 'Wabah', paceklik: 'Paceklik' };
const NAMA_STATUS = { damai: 'Damai', siaga: 'Siaga', perang: 'Perang', buron: 'Buronan', aliansi: 'Aliansi' };

function gambar() {
  if (!G) return layarAwal();
  const p = pemain(G), st = statusDesa(p.desa), sisa = A.sisaAksi(G), anakAkademi = fase(p) === 'akademi', ajar = pelajaran(G), tuju = ajar && !ajar.sudah ? ajar.tuju : null, panel = panelBimbingan(ajar), besar = kejadian(), ramai = besar === 'arena' || besar === 'turnamen', tampak = besar || (B.adaWabah(G) ? 'wabah' : null);
  document.documentElement.style.setProperty('--musim', WARNA_MUSIM[G.musim]);
  let peta;
  if (mode === 'desa') {
    peta = pemandangan(p.desa, G.musim, !anakAkademi, besar) + Object.entries(TEMPAT).filter(([, t]) => !t.boleh || t.boleh(p)).map(([id, t]) => {
      const [x, y] = titikDesa(id), kunci = t.umur && p.umur < t.umur ? `usia ${t.umur}` : t.kunci?.(p);
      return `<button class="titik ${kunci ? 'kunci' : ''} ${tuju === id ? 'tuju' : ''}" style="left:${x}%;top:${y}%" data-a="tempat:${id}" ${kunci ? 'disabled' : ''}><span>${namaTempat(id)}${kunci ? `<small>${kunci}</small>` : ''}</span></button>`;
    }).join('');
  } else {
    peta = petaDunia(G.hub, G.musim) + Object.keys(GARIS).map(k => { const [x, y] = tengahGaris(k), s = G.hub[k].aliansi && G.hub[k].status === 'damai' ? 'aliansi' : G.hub[k].status; return `<span class="status ${s}" style="left:${x}%;top:${y}%">${NAMA_STATUS[s]}</span>`; }).join('')
      + Object.keys(DESA).map(d => { const [x, y] = titikDunia(d); return `<button class="titik ${d === p.desa ? 'aku' : ''}" style="left:${x}%;top:${y}%" data-a="info:${d}"><span>${DESA[d].nama}${B.krisisDi(G, d) === 'wabah' ? '<small>wabah</small>' : ''}</span></button>`; }).join('');
  }
  let terakhir = '';
  const jurnal = G.jurnal.slice(0, 40).map(j => { const h = j.w !== terakhir ? `<h3>${j.w}</h3>` : ''; terakhir = j.w; return `<li class="${j.jenis}">${h}${esc(j.teks)}</li>`; }).join('');
  app.innerHTML = `<main class="main ${panel ? 'ajar' : ''}"><header class="atas"><h1><i></i>${waktu(G)}</h1><span><b>${angka(p.ryo)}</b> ${ISTILAH.uang}</span><span class="status ${st}">${NAMA_STATUS[st]}</span><button data-a="menu">Menu</button></header>
  <section class="peta" aria-label="Peta" style="background:${mode === 'desa' ? WARNA_LANGIT[G.musim] : WARNA_LAUT}"><div class="panggung">${peta}</div><div class="mode"><button data-a="mode:desa" aria-pressed="${mode === 'desa'}">${p.buron ? 'Lembah' : DESA[p.desa].nama}</button><button data-a="mode:dunia" aria-pressed="${mode === 'dunia'}" class="${tuju === 'dunia' && mode === 'desa' ? 'tuju' : ''}">Dunia</button></div>${tampak ? `<button class="kejadian ${ramai ? 'ramai' : ''}" data-a="kejadian">${NAMA_KEJADIAN[tampak]}</button>` : ''}</section>${panel}
  <section class="orang" aria-label="Karaktermu"><div class="diri">${muka(p)}<div><h2>${esc(p.nama)}</h2><p>${namaKlan(p)}</p>${O.okashira(G) ? `<p><b>${ISTILAH.pemimpin} ${DESA[p.desa].nama}</b></p>` : P.kepalaKlan(G) ? '<p><b>Kepala Klan</b></p>' : S.isKetua(G) ? '<p><b>Ketua Sindikat</b></p>' : ''}<p>${namaPangkat(p)}, ${umurBulat(p)} tahun${G.generasi > 1 ? `, generasi ke-${G.generasi}` : ''}</p></div></div>
  <div class="batang">${bar('Vitalitas', p.vit, p.vitMaks, p.vit < 30 ? 'bahaya' : '', 100 - p.vitMaks)}${bar('Stress', p.stress, 0, p.stress > 70 ? 'bahaya' : '')}<div class="bar"><span>Reputasi</span><span>${p.rep > 20 ? 'Terhormat' : p.rep < -20 ? 'Ditakuti' : 'Belum dikenal'}</span><em>${p.rep > 0 ? '+' : ''}${Math.round(p.rep)}</em></div>${p.curiga || p.gelapKe ? bar('Kecurigaan', p.curiga || 0, 100, p.curiga >= 70 ? 'bahaya' : p.curiga >= 40 ? 'waspada' : '') : ''}${P.kepalaKlan(G) || O.okashira(G) ? bar('Dukungan', p.dukungan || 0, 100, p.dukungan < 25 ? 'bahaya' : p.dukungan < 45 ? 'waspada' : '') : ''}${S.isKetua(G) ? bar('Kesetiaan', S.geng(G).setia, 100, S.geng(G).setia < 25 ? 'bahaya' : S.geng(G).setia < 45 ? 'waspada' : '') : ''}${p.buron ? `<div class="bar"><span>Buruan</span><span>${p.buron.nilai >= 700 ? 'Diburu di mana-mana' : p.buron.nilai >= 350 ? 'Diburu' : 'Dicari'}</span><em>${angka(p.buron.nilai)}</em></div>` : ''}</div>${barisTarget()}
  <div class="atribut">${ATR.map(a => `<div><b>${Math.floor(p.atr[a])}</b>${ATRIBUT[a].nama}</div>`).join('')}</div>
  <nav class="menu"><button data-a="profil" class="${tuju === 'profil' ? 'tuju' : ''}">Profil dan keluarga</button><button data-a="regu">${p.buron ? 'Komplotan' : 'Regu'} dan relasi</button><button data-a="jurus">Jurus</button></nav></section>
  <section class="jurnal" aria-label="Jurnal"><h2>Jurnal dan rumor</h2><ol>${jurnal}</ol></section>
  <footer class="bawah"><div class="aksi" role="img" aria-label="Sisa ${sisa} aksi">${Array.from({ length: 3 + (G.bakar ? 1 : 0) }, (_, i) => bintang(i >= sisa ? 'pakai' : i === 3 ? 'bakar' : '')).join('')}<span>${sisa} aksi</span></div><button class="utama" data-a="musim">${anakAkademi ? 'Tahun berikutnya' : 'Musim berikutnya'}</button></footer></main>`;
  tandaiIstilah(app.querySelector('.orang'));
  Bunyi.gantiTema(ramai && !p.buron ? 'pesta' : besar && !ramai ? 'susah' : p.buron ? 'lembah' : st === 'perang' ? 'perang' : G.musim);
}

// ---------- Cadangan simpanan ----------
const berkasSimpanan = () => new File([keTeks(G)], `shinobi-${(G.silsilah[0]?.nama || pemain(G).nama).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-tahun-${G.tahun}.txt`, { type: 'text/plain' });
function sudahDisalin() { G.cadangan = G.hitung; simpan(G); }
// Setelah 25 tahun permainan tanpa cadangan, ingatkan. Paling sering sekali tiap tiga hari.
function ingatkanCadangan() {
  if (G.gugur || G.hitung - (G.cadangan || 0) < 100 || Date.now() - (+ingat('shinobi.ingat') || 0) < 3 * 864e5) return;
  if (Pasang.kabari('Sudah lama kamu belum menyalin simpanan. Data di browser bisa terhapus sewaktu-waktu.', [['Salin sekarang', () => AKSI.ekspor()]])) ingat('shinobi.ingat', Date.now());
}

// ---------- Pergantian musim ----------
const bolehGerak = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
const lukisanLama = () => (bolehGerak() && mode === 'desa' ? $('.panggung > .lukisan')?.cloneNode(true) : null);
// Peta lama memudar ke peta baru, dengan nama musim melintas sebentar. Tidak pernah menghalangi sentuhan.
function peralihan(dulu, berita) {
  const p = pemain(G), baru = G.jurnal.slice(0, Math.max(0, berita ? G.jurnal.indexOf(berita) : 0));
  Bunyi.efek('musim');
  if (baru.some(j => j.jenis === 'perang' && j.teks.startsWith('Perang terbuka') && j.teks.includes(DESA[p.desa].nama))) Bunyi.efek('perang', 0.4);
  else if (!G.gugur && baru.some(j => j.jenis === 'duka' && / (gugur|tewas|meninggal)/.test(j.teks))) Bunyi.efek('duka', 0.4);
  else if (baru.some(j => j.teks.endsWith('anakmu, lahir.') || j.teks.startsWith('Target hidupmu tercapai'))) Bunyi.efek('senang', 0.4);
  const kanvas = $('.panggung'), peta = $('.peta');
  if (!bolehGerak() || !peta) return;
  if (dulu && kanvas) { dulu.classList.add('pudar'); kanvas.querySelector('.lukisan').after(dulu); dulu.addEventListener('animationend', () => dulu.remove()); }
  const s = document.createElement('div'); s.className = 'ganti'; s.setAttribute('aria-hidden', 'true');
  s.innerHTML = `<span>${fase(p) === 'akademi' ? `Usia ${umurBulat(p)} tahun` : MUSIM[G.musim]}</span>`;
  s.addEventListener('animationend', e => { if (e.target === s) s.remove(); });
  peta.append(s);
}
// Beri pergantian musim waktu sejenak sebelum kejadian berikutnya menutupi layar.
function sesudahMusim() {
  ingatkanCadangan();
  const ada = G.gugur || G.antre.length || G.duel || G.misi || (T.perluTarget(G) && !pemain(G).tawaran);
  if (!ada || !bolehGerak()) return lanjut('');
  simpan(G); app.inert = true;
  setTimeout(() => { app.inert = false; if (G && !pop.open) lanjut(''); }, 550);
}

// ---------- Tutorial, istilah, dan target hidup ----------
// Pelajaran tahun ini, atau ajakan memilih target hidup. Letaknya tepat di bawah peta (di HP) atau di atas jurnal (di layar lebar).
function panelBimbingan(x) {
  if (x) return `<section class="bimbing ${x.sudah ? 'sudah' : ''}" aria-label="Tutorial"><h2>${x.judul}</h2><p>${x.sudah ? x.beres : x.teks}</p><p class="tugas">${x.sudah ? 'Selesai' : 'Tugas'}: ${x.tugas}</p>${!x.sudah && x.tombol ? `<button class="utama" data-a="${x.tombol[0]}">${x.tombol[1]}</button>` : ''}<button class="lewat" data-a="lewatitutor">${x.umur === 12 && x.sudah ? 'Tutup' : 'Lewati tutorial'}</button></section>`;
  if (T.perluTarget(G) && pemain(G).tawaran?.length) return '<section class="bimbing" aria-label="Target hidup"><h2>Apa yang ingin kamu capai?</h2><p>Kamu belum punya target hidup. Pilih satu dari tiga.</p><button class="utama" data-a="target">Pilih target hidup</button></section>';
  return '';
}
function barisTarget() {
  const t = T.kini(G), k = t && T.kemajuan(G);
  return t ? `<button class="target" data-a="target"><span>Target: <b>${t.nama}</b></span>${t.maks > 1 ? `<i><b style="width:${k.nilai / k.maks * 100}%"></b></i>` : ''}</button>` : '';
}
const teksMaju = (t, k) => (t.maks === 1 ? 'Belum tercapai' : `${angka(k.nilai)} dari ${angka(k.maks)}${t.akhir ? ` tahun. ${k.aman ? 'Sejauh ini tanpa dendam' : 'Masih ada dendam yang belum putus'}` : ''}`);
const bilahMaju = k => (k.maks > 1 ? `<div class="batang terang"><div class="bar"><span>Kemajuan</span><i><b style="width:${k.nilai / k.maks * 100}%"></b></i><em>${Math.floor(k.nilai / k.maks * 100)}%</em></div></div>` : '');
function targetProfil() {
  const p = pemain(G), t = T.kini(G), k = t && T.kemajuan(G), c = p.capaian || [];
  if (p.umur < 12) return '';
  return `<h3>Target hidup</h3>${t ? `<p><b>${t.nama}</b>. ${teksMaju(t, k)}.</p>${bilahMaju(k)}` : `<button class="kedua" data-a="target">Pilih target hidup</button>`}${c.length ? `<p class="redup">Sudah tercapai: ${c.map(x => `${x.nama} (usia ${x.umur})`).join(', ')}.</p>` : ''}`;
}
function layarTarget() {
  latarNanti = 'awal';
  const t = T.kini(G), k = t && T.kemajuan(G);
  if (pemain(G).umur < 12) return buka('<h2>Target hidup</h2><p>Kamu memilihnya setelah lulus akademi, di usia 12 tahun.</p>');
  if (t) return buka(`<h2>Target hidup</h2><p><b>${t.nama}.</b> ${t.ket}</p><p>${teksMaju(t, k)}.</p>${bilahMaju(k)}<p class="redup">Kalau tercapai, target ini dicatat di Kisah Keluarga dan pewarismu mulai dengan reputasi +${BONUS_PEWARIS}. Setelah itu kamu boleh memilih target berikutnya.</p>`);
  const a = T.tawaran(G); simpan(G);
  buka(`<h2>Apa yang ingin kamu capai?</h2><p>Pilih satu target hidup. Kalau tercapai, target itu dicatat di Kisah Keluarga dan pewarismu mulai dengan reputasi +${BONUS_PEWARIS}. Gagal tidak ada hukumannya.</p>${a.length ? `<div class="daftar">${a.map(x => btn('pilihtarget:' + x.id, x.nama, x.ket)).join('')}</div>` : '<p class="redup">Tidak ada target yang masih masuk akal di usiamu sekarang.</p>'}<button class="kedua" data-a="tanpatarget">Hidup tanpa target</button>`);
}
// Petunjuk muncul selama kunjungan pertama ke sebuah layar, lalu tidak lagi.
function petunjuk(id) {
  const t = G.tutor;
  if (!t?.petunjuk || !PETUNJUK[id] || (t.lihat[id] && petunjukKini !== id)) return '';
  t.lihat[id] = true; petunjukKini = id; simpan(G);
  return `<div class="petunjuk"><b>Petunjuk</b><p>${PETUNJUK[id]}</p></div>`;
}
function selesaiBelajar(aksi) { if (kerjakan(G, aksi) && pelajaran(G)?.umur === 12) ingatTutorial(); }
// Pelajaran yang selesai hanya dengan melihat sesuatu.
function belajarLihat(aksi) { if (kerjakan(G, aksi)) { simpan(G); gambar(); } }
// Istilah dari kamus jadi bisa diketuk, sekali per istilah di tiap layar.
const POLA_ISTILAH = new RegExp(`\\b(${Object.keys(KAMUS).sort((a, b) => b.length - a.length).join('|')})\\b`, 'g');
function tandaiIstilah(akar) {
  const jalan = document.createTreeWalker(akar, NodeFilter.SHOW_TEXT), titik = [], sudah = new Set();
  while (jalan.nextNode()) if (!jalan.currentNode.parentElement.closest('button, a, label, legend, summary, h1, h2, h3, textarea, .kamus, .petunjuk b')) titik.push(jalan.currentNode);
  for (const n of titik) {
    const teks = n.data, potong = document.createDocumentFragment(); let akhir = 0;
    for (const m of teks.matchAll(POLA_ISTILAH)) {
      if (sudah.has(m[0])) continue;
      sudah.add(m[0]);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'arti'; b.dataset.a = `arti:${m[0]}`; b.textContent = m[0]; b.title = 'Lihat artinya';
      potong.append(teks.slice(akhir, m.index), b); akhir = m.index + m[0].length;
    }
    if (akhir) { potong.append(teks.slice(akhir)); n.replaceWith(potong); }
  }
}


// ---------- Jendela ----------
const silang = '<button class="tutup" data-a="tutup" aria-label="Tutup"><svg viewBox="0 0 16 16"><path d="M2 2L14 14M14 2L2 14"/></svg></button>';
// Gambar adegan di atas jendela. Kuncinya id kartu, misi, atau tempat. Hasil sebuah aksi memakai gambar yang sama dengan sebelumnya.
let gambarKini = null, latarNanti = null; // latarNanti: gambar untuk jendela yang sebentar lagi dibuka
const lukis = (kunci, kelas) => { const p = pemain(G); return adegan(kunci, { musim: G.musim, warna: klanDari(p.klan).warna, atap: ATAP[p.desa], seed: 7 + [...kunci].reduce((a, c) => a + c.charCodeAt(0), 0) % 90, kelas }); };
function buka(html, kunci = false, gambar = null) {
  gambar ??= latarNanti; latarNanti = null;
  kunciPop = kunci; gambarKini = gambar;
  const svg = gambar && G ? lukis(gambar) : '';
  pop.innerHTML = `${svg ? `<div class="gambar ${/^[td]_/.test(gambar) ? 'tipis' : ''}">${svg}</div>` : ''}<div class="isi ${svg ? 'bergambar' : ''}">${kunci ? '' : silang}${html}</div>`;
  tandaiIstilah(pop);
  if (!pop.open) pop.showModal();
  pop.scrollTop = 0;
}
function tutup() { tempat = null; latarNanti = null; petunjukKini = null; if (pop.open) pop.close(); gambar(); }
pop.addEventListener('cancel', e => { if (kunciPop) e.preventDefault(); });
// Peristiwa ini datang terlambat, jadi pastikan jendelanya memang masih tertutup.
pop.addEventListener('close', () => { if (!pop.open) { tempat = null; pop.innerHTML = ''; } });
pop.addEventListener('click', e => { if (e.target === pop && !kunciPop) tutup(); });

const nada = t => (t === TANDA ? 'ingat' : /^Perang dengan .* berhenti$/.test(t) ? 'baik' : /cedera|^Stress \+|^Nilai buruan \+?\d|tinggal di|^Kecurigaan \+|Pangkat turun|menguat$|separuh|dendam$|disita desa$|dicuri$|dilepas selamanya|^Kas .*-|^Vitalitas.* -|tewas|gugur|Reputasi -|Eksposur .*\+|turun$|Luka|Runtuh|^Jasa -|^Dukungan -|^Kesetiaan .*-\d|berkhianat$|bukan lagi muridmu|terluka ringan|^Hubungan dengan .*memburuk|^Mata-mata di .*(hilang|dibongkar|dipecat)|palsu$|keliru|Jabatan .* dilepas|^Kepuasan .*-|tanpa hasil|^Perang dengan |terlarang|permanen/i.test(t) ? 'buruk' : /\+|naik|Stress -|Stress turun|^Kecurigaan (-|turun)|^Nilai buruan -|ikut|bersamamu|Kembali ke|Gulungan|baru|reda|putus|akurat|dikuasai|bergabung|benar$|ke tanganmu|ke rumahmu|Langsung dipakai|^Dibimbing|bimbinganmu$|menguasai|kini |bertambah$|setia$|membatalkan|Jabatan baru|membaik|berhenti|^Aliansi|makin kuat|menikah|Eksposur/.test(t) ? 'baik' : '');
const daftarUbah = u => (u.length ? `<ul class="ubah">${u.map(t => `<li class="${nada(t)}">${esc(t)}</li>`).join('')}</ul>` : '');
const btn = (a, nama, ket = '', kanan = '', mati = false) => `<button class="pilih" data-a="${a}" ${mati ? 'disabled' : ''}><b>${nama}</b>${ket ? `<small>${ket}</small>` : ''}${kanan ? `<em>${kanan}</em>` : ''}</button>`;
const kartu = (o, ket, tombol = '') => `<div class="kartu">${muka(o)}<div><b>${esc(o.nama)}</b><p>${ket}</p></div>${tombol ? `<div class="tombol">${tombol}</div>` : ''}</div>`;

function habisAksi() {
  const p = pemain(G);
  if (A.sisaAksi(G) > 0) return '';
  const bisa = !G.bakar && fase(p) !== 'akademi';
  return `<div class="peringatan"><p><b>Aksi ${fase(p) === 'akademi' ? 'tahun' : 'musim'} ini habis.</b>${bisa ? ` Membakar umur memberi satu aksi lagi, tetapi vitalitas maksimalmu turun ${A.BIAYA_BAKAR} selamanya.` : ''}</p><div class="tombol2">${bisa ? '<button class="kedua" data-a="bakar">Bakar umur</button>' : ''}<button class="utama" data-a="musim">${fase(p) === 'akademi' ? 'Tahun berikutnya' : 'Musim berikutnya'}</button></div></div>`;
}

function bukaTempat(id) {
  latarNanti = pemain(G).buron && NAMA_LEMBAH[id] ? `t_lembah_${id}` : `t_${id}`;
  tempat = id;
  const p = pemain(G), n = A.sisaAksi(G) < 1, regu = G.regu.map(i => orang(G, i)), judul = `<h2>${namaTempat(id)}</h2>${habisAksi()}${petunjuk(id)}`;
  const galat = msg => msg ? `<p class="galat">${msg}</p>` : '';
  if (id === 'akademi' || id === 'lapangan') {
    const r = regu.find(o => o.id === G.rekanLatih);
    buka(`${judul}<p>${id === 'akademi' ? 'Guru menulis lima pelajaran di papan. Kamu memilih yang mana?' : 'Boneka kayu, pasir, dan waktu yang tidak pernah cukup.'}${p.umur >= 25 ? ` <b>Setelah usia ${p.umur >= 35 ? 35 : 25}, latihan ${p.umur >= 35 ? 'hanya menambah sedikit' : 'jauh lebih lambat hasilnya'}.</b> Jurus, regu yang kuat, dan misi yang tepat kini lebih menentukan.` : ''}</p>
    ${regu.length ? `<fieldset class="chip" id="rekan"><legend>Berlatih bersama</legend><label><input type="radio" name="rekan" value="" ${r ? '' : 'checked'}><span>Sendiri</span></label>${regu.map(o => `<label><input type="radio" name="rekan" value="${o.id}" ${r === o ? 'checked' : ''}><span>${esc(o.nama)}</span></label>`).join('')}</fieldset>` : ''}
    <div class="daftar">${ATR.map(a => btn('latih:' + a, ATRIBUT[a].nama, ATRIBUT[a].ket, Math.floor(p.atr[a]), n)).join('')}</div>${D.pembimbing(G) ? `<p class="redup">${esc(D.pembimbing(G).nama)}, murid ${esc(p.guru.dari)} dulu, membimbingmu. Hasil latihan +20%.</p>` : ''}
    ${id === 'lapangan' && !p.buron ? `<h3>Murid</h3><div class="daftar">${btn('murid', p.didik ? `Bimbing ${esc(p.didik.nama)}` : 'Angkat murid', D.bisaDidik(p) ? (p.didik ? `Kesetiaan ${p.didik.setia}, lulus di usia ${UMUR_LULUS}` : 'Ajari satu anak desa sampai dewasa') : 'Dibuka saat kamu menjadi Jonin', '', !D.bisaDidik(p) && !p.didik)}</div>` : ''}`);
  } else if (id === 'markas') {
    if (p.buron) buka(`${judul}<p>Tanpa potongan desa dan tanpa pertanyaan. Makin besar kontraknya, makin mahal harga kepalamu. Nilai buruanmu <b>${angka(p.buron.nilai)} ${ISTILAH.uang}</b>.</p>${G.papan.map((m, i) => kartuMisi(m, i, n)).join('') || '<p class="redup">Papan kosong. Kontrak baru datang musim depan.</p>'}`);
    else buka(`${judul}<p>Potongan desa ${O.pajakDesa(G, p.desa)}% sudah dihitung. Jasa terkumpul: <b>${p.jasa}</b>.${p.pangkat < 3 ? ` ${p.pangkat === 1 ? 'Ujian Chunin' : 'Penilaian Jonin'} dibuka di usia ${syaratUjian(G, p.pangkat + 1).umur} dengan ${syaratUjian(G, p.pangkat + 1).jasa} jasa.` : ''}</p>${G.papan.length ? G.papan.map((m, i) => kartuMisi(m, i, n)).join('') : '<p class="redup">Papan kosong. Kontrak baru datang musim depan.</p>'}`);
  } else if (id === 'balai') {
    buka(`${judul}${(p.gulungan || []).length ? `<h3>Gulungan warisan</h3><div class="daftar">${p.gulungan.map(j => btn('pelajari:' + j, esc(G.jurus[j].nama), `${ELEMEN[G.jurus[j].elemen]}, ${FUNGSI[G.jurus[j].fungsi].nama.toLowerCase()}. Ditulis ${esc(G.jurus[j].pembuat)}.`, 'Pelajari', n)).join('')}</div>` : ''}
    <h3>Racik jurus baru</h3><form id="racik" class="isi" style="padding:0"><label for="njurus"><b>Nama jurus</b><input class="teks" id="njurus" maxlength="28" autocomplete="off" placeholder="Misalnya Tarian Bara Senja"></label>
    <fieldset class="chip"><legend>Elemen</legend>${Object.entries(ELEMEN).map(([k, v], i) => `<label><input type="radio" name="elemen" value="${k}" ${i ? '' : 'checked'}><span>${v}</span></label>`).join('')}</fieldset>
    <fieldset class="chip"><legend>Fungsi</legend>${Object.entries(FUNGSI).map(([k, v], i) => `<label title="${v.ket}"><input type="radio" name="fungsi" value="${k}" ${i ? '' : 'checked'}><span>${v.nama}</span></label>`).join('')}</fieldset>
    <fieldset class="chip"><legend>Sifat</legend><label><input type="radio" name="sifat" value="" checked><span>Standar</span></label><label><input type="radio" name="sifat" value="1"><span>Terlarang</span></label></fieldset><p class="redup">Jurus terlarang berdaya hampir dua kali lipat, tetapi memotong vitalitas maksimal 3 setiap dipakai.</p>
    <button class="utama" ${n || p.ryo < A.BIAYA_RACIK || p.jurus.length >= A.MAKS_JURUS ? 'disabled' : ''}>Racik, ${A.BIAYA_RACIK} ${ISTILAH.uang}, peluang ${Math.round(A.peluangRacik(p) * 100)}%</button></form>
    ${p.jurus.length ? `<h3>Jurusmu</h3>${daftarJurus(true, n)}` : ''}`);
    $('#racik').onsubmit = e => { e.preventDefault(); const d = new FormData(e.target); lakukan(A.racik(G, { nama: $('#njurus').value, elemen: d.get('elemen'), fungsi: d.get('fungsi'), terlarang: !!d.get('sifat') })); };
  } else if (id === 'kedai') {
    if (fase(p) === 'akademi') {
      const t = hidup(G).filter(o => o.id !== p.id && o.desa === p.desa && Math.abs(o.umur - p.umur) <= 2.5 && o.umur >= 5 && o.umur < 14).sort((a, b) => (p.relasi[b.id]?.trust || 0) - (p.relasi[a.id]?.trust || 0)).slice(0, 4);
      buka(`${judul}<p>Pemilik kedai membiarkan anak-anak duduk di teras asal tidak berisik. Sahabat masa kecil lebih mungkin jadi rekan regumu nanti.</p>${t.map(o => kartu(o, `${namaKlan(o)}, ${umurBulat(o)} tahun. Trust ${p.relasi[o.id]?.trust ?? 20}`, `<button class="kedua" data-a="main:${o.id}" ${n ? 'disabled' : ''}>Ajak main</button>`)).join('') || '<p class="redup">Belum ada anak seumuranmu di desa ini.</p>'}`);
    } else {
      const calon = p.umur >= 18 && !p.pasangan ? A.cariCalon(G) : [];
      buka(`${judul}<div class="daftar">${btn('nongkrong', p.buron ? 'Traktir komplotan' : 'Traktir regu', p.buron ? 'Trust naik. Komplotan yang tidak percaya bisa menjualmu' : 'Trust regu naik, stress turun', `10 ${ISTILAH.uang}`, n || p.ryo < 10)}${DESA_UTAMA.filter(d => d !== p.desa).map(d => btn('rumor:' + d, `Cari kabar tentang ${DESA[d].nama}`, 'Perkiraan kekuatan militer dan kas', `15 ${ISTILAH.uang}`, n || p.ryo < 15)).join('')}</div>
      ${!p.pasangan ? `<h3>Mencari pasangan</h3>${p.umur < 18 ? '<p class="redup">Dibuka di usia 18 tahun.</p>' : calon.length ? calon.map(o => { const t = rel(p, o.id).trust; return kartu(o, `${namaKlan(o)}, ${umurBulat(o)} tahun. Trust ${t} dari 60`, t >= 60 ? `<button class="utama" data-a="lamar:${o.id}" ${n || p.ryo < A.MAHAR ? 'disabled' : ''}>Lamar, ${A.MAHAR} ${ISTILAH.uang}</button>` : `<button class="kedua" data-a="dekati:${o.id}" ${n ? 'disabled' : ''}>Dekati</button>`); }).join('') : '<p class="redup">Belum ada yang cocok di desa ini.</p>'}` : ''}`);
    }
  } else if (id === 'dewan') layarDewan(judul, n);
  else if (id === 'sindikat') layarSindikat(judul, n);
  else if (id === 'gang') {
    const c = p.curiga || 0;
    buka(`${judul}<p><b>Kerja ilegal, dikerjakan sendirian.</b> Bayarannya besar, tetapi setiap kontrak membuat desa makin curiga.</p><p>${G.hitung < (p.gangTutup || 0) ? 'Lampion ungu itu padam.' : c >= 70 ? 'Terlalu banyak mata malam ini. Bahkan kurirnya enggan menatapmu.' : c >= 40 ? 'Dua wajah baru duduk di ujung lorong. Mereka tidak memesan apa pun.' : 'Satu lampion ungu menyala. Artinya ada pekerjaan.'}</p>
    <div class="batang terang">${bar('Kecurigaan', c, 100, c >= 70 ? 'bahaya' : c >= 40 ? 'waspada' : '')}</div><p class="redup">Di 100 kamu tertangkap. Turun 3 tiap musim kalau kamu tidak mengambil kontrak.${p.panas > 2 ? ' <b>Kamu terlalu sering beraksi</b>, jadi tiap kontrak lebih mencolok. Berhenti beberapa musim supaya reda.' : ''}</p>
    <div class="daftar">${btn('bersih', 'Bersihkan jejak', 'Makin tinggi Intrik, makin banyak yang terhapus', c ? `-${Math.min(c, kuatBersih(p))}` : 'Bersih', n || !c)}</div>
    <h3>Kontrak malam ini</h3>${G.gelap.map((k, i) => (targetAda(G, k) ? kartuGelap(k, i, n) : '')).join('') || `<p class="redup">${G.hitung < (p.gangTutup || 0) ? 'Sejak kamu tertangkap, tidak ada kurir yang mau mendekat. Mereka biasanya kembali setelah setahun.' : 'Belum ada kontrak. Coba lagi musim depan.'}</p>`}
    <h3>Jalan keluar</h3><div class="daftar">${btn('kaburtanya', 'Tinggalkan desa', 'Jadi buronan di Lembah Tanpa Nama')}</div>`);
  } else if (id === 'gerbang') {
    const b = p.buron, harga = tebusan(p), tunggu = JEDA_AMPUN - (G.hitung - b.tolak), asal = DESA[b.asal].nama;
    buka(`${judul}<p>Di balik tiang merah ini, jalan menuju ${asal}. Surat permohonan lama masih menggantung di palangnya, tidak terbaca lagi.</p>
    <h3>Ajukan pengampunan</h3><dl class="data hitung"><dt>Dasar</dt><dd>+5%</dd>${faktorAmpun(G).map(f => `<dt class="${f.ada ? '' : 'belum'}">${f.nama}</dt><dd class="${f.ada ? '' : 'belum'}">${f.nilai > 0 ? '+' : ''}${f.nilai}%${f.ada ? '' : ', belum'}</dd>`).join('')}</dl>
    <button class="utama" data-a="ampun" ${n || p.ryo < harga || tunggu > 0 ? 'disabled' : ''}>Ajukan, ${angka(harga)} ${ISTILAH.uang}, peluang ${Math.round(peluangAmpun(G))}%</button>
    <p class="redup">${tunggu > 0 ? `Permohonan terakhirmu ditolak. Coba lagi ${tunggu} musim lagi.` : p.ryo < harga ? `Kamu baru punya ${angka(p.ryo)} ${ISTILAH.uang}. Turunkan nilai buruan atau kumpulkan uang dulu.` : 'Uang hanya diambil kalau permohonan diterima.'} Kalau diampuni, kamu pulang bersama keluargamu dengan pangkat turun satu tingkat.</p>`);
  } else if (id === 'klinik') {
    buka(`${judul}<p>Vitalitasmu ${Math.round(p.vit)} dari ${Math.round(p.vitMaks)}.${p.vit < 30 ? ' Di bawah 30, misi jauh lebih berbahaya.' : ''}</p><div class="daftar">${btn('berobat', 'Berobat', 'Vitalitas +34', `${A.biayaKlinik(G)} ${ISTILAH.uang}`, n || p.ryo < A.biayaKlinik(G) || p.vit >= p.vitMaks)}</div>`);
  } else if (id === 'rumah') {
    const s0 = orang(G, p.pasangan), s = s0?.desa === p.desa ? s0 : null, kecil = N.diRumah(G);
    buka(`${judul}${p.umur >= 12 ? `<p>Biaya hidup ${biayaHidup(G)} ${ISTILAH.uang} per musim${p.buron ? '' : `, tunjangan pangkat ${p.pangkat * 10}`}.${s0 && !s ? ` ${esc(s0.nama)} masih di ${DESA[s0.desa].nama}. Kabar darinya datang lewat pedagang.` : ''}</p>` : '<p>Bau nasi hangat dan suara hujan di atap.</p>'}<div class="daftar">${btn('istirahat', 'Istirahat', 'Stress turun, vitalitas naik sedikit', '', n)}${p.buron ? btn('pindah', 'Pindah persembunyian', 'Menurunkan nilai buruan', `-${Math.min(kuatSembunyi(p), p.buron.nilai - 50)}`, n || p.buron.nilai <= 50) : ''}${s ? btn('pasangan', `Bersama ${esc(s.nama)}`, 'Stress -14, peluang punya anak naik', '', n) : ''}${btn('pusaka', 'Pusaka keluarga', K.dipakai(G) ? `Kamu memakai ${esc(K.dipakai(G).nama)}` : K.milik(G).length ? 'Ada pusaka yang belum dipakai' : 'Benda turun-temurun yang memberi bonus kecil', K.milik(G).length ? `${K.milik(G).length} dari ${MAKS_PUSAKA}` : '')}</div>${kecil.length ? `<h3>Anak</h3><div class="daftar">${kecil.map(o => btn('anak:' + o.id, esc(o.nama), `${umurBulat(o)} tahun. ${o.sifat.length ? o.sifat.map(s => SIFAT[s].nama).join(', ') : 'Sifatnya belum terbentuk'}`, `Dekat<br>${N.asuh(G, o).dekat}`)).join('')}</div>` : ''}`);
  }
}

const sebabKhusus = j => (j.musim != null ? `Hanya di ${MUSIM[j.musim].toLowerCase()}` : j.desa ? `Khas ${DESA[j.desa].nama}` : { perang: 'Hanya selama perang', wabah: 'Hanya selama wabah', paceklik: 'Hanya selama paceklik', turnamen: 'Hanya selama turnamen' }[j.dunia]);
function kartuMisi(m, i, mati) {
  const p = pemain(G), d = A.dataMisi(m), kunci = m.id, pk = jurusPakai[kunci] ?? p.jurus.slice().sort((a, b) => A.bonusJurus(G, m, b) - A.bonusJurus(G, m, a)).find(j => !G.jurus[j].terlarang) ?? '';
  jurusPakai[kunci] = pk;
  const o = A.peluangMisi(G, m, pk), s = x => Math.round(x * 100), tiga = bertahap(m), berat = tiga && beratMisi(G, m);
  return `<article class="misi ${m.ujian ? 'ujian' : ''}"><div class="muka-misi"><div class="kecil">${lukis(m.ujian ? m.id : `misi_${m.id}`)}</div><div><header><b>${d.nama}</b><span>${m.ujian ? 'Ujian' : 'Rank ' + d.rank}</span></header>${d.jika ? `<p class="khusus">${sebabKhusus(d.jika)}</p>` : ''}<p>${d.teks}${m.musuh ? ` Lawan: <b>${DESA[m.musuh].nama}</b>.` : ''}</p></div></div>
  ${p.jurus.length ? `<fieldset class="chip" data-misi="${kunci}"><legend>${tiga ? 'Jurus yang dibawa' : 'Jurus'} (cocok: ${FUNGSI[d.fungsi].nama.toLowerCase()})</legend>${['', ...p.jurus].map(j => `<label><input type="radio" name="j-${kunci}" value="${j}" ${j === pk ? 'checked' : ''}><span>${j ? `${esc(G.jurus[j].nama)} +${Math.round(A.bonusJurus(G, m, j))}` : 'Tanpa jurus'}</span></label>`).join('')}</fieldset>` : ''}
  ${tiga ? '' : `<div class="odds" role="img" aria-label="Sukses ${s(o.sukses)} persen, bencana ${s(1 - o.selamat)} persen"><i style="width:${s(o.sempurna)}%;background:#2f7d5b"></i><i style="width:${s(o.sukses - o.sempurna)}%;background:#8cc3a5"></i><i style="width:${s(o.selamat - o.sukses)}%;background:#e3b45c"></i><i style="flex:1;background:#c8243f"></i></div>`}
  <div class="kaki"><span>${tiga ? `<b class="berat ${berat.toLowerCase()}">${berat}</b>, 3 babak` : `<b>${s(o.sukses)}% sukses</b>${o.selamat < 0.995 ? `, ${s(1 - o.selamat)}% bencana` : ''}`}<br>${ATRIBUT[d.utama].nama} dan ${ATRIBUT[d.kedua].nama}${m.ujian ? '' : `, ${A.bayarMisi(m)} ${ISTILAH.uang}, ${m.buron ? `<b>buruan sekitar +${d.buruan}</b>` : `jasa ${RANK[d.rank].jasa}`}`}</span><button class="utama" data-a="misi:${i}" ${mati ? 'disabled' : ''}>${m.ujian ? 'Ikut ujian' : 'Berangkat'}</button></div></article>`;
}

// Angka dari mata-mata ditampilkan apa adanya. Pemain harus menilai sendiri apakah itu benar.
const teksIntel = (i, n) => `${i.sumber === 'mata' || i.akurat ? '' : 'sekitar '}${angka(n)}`;
const asalIntel = i => `${i.sumber === 'mata' ? ' menurut mata-mata' : ''}${G.hitung - i.kapan >= 4 ? ', kabar lama' : ''}`;
function bagianMata(n) {
  const j = M.jabatan(G), k = M.kas(G), punya = G.mata || {};
  if (!j) return '';
  return `<h3>Mata-mata</h3><p class="redup">Laporan datang tiap musim, tetapi <b>tidak selalu benar</b>. Mata-mata yang gugup sering keliru, dan yang lama di luar bisa berbalik jadi agen ganda. Uji kesetiaannya sebelum mengambil keputusan besar.</p>
  ${M.sasaran(G).map(d => { const m = punya[d], i = G.intel[d]; return m
    ? `<h3 class="negeri">${DESA[d].nama}</h3><p>${i ? `Militer <b>${teksIntel(i, i.militer)}</b>, kas <b>${teksIntel(i, i.kas)}</b>. ` : ''}<span class="redup">Mata-mata ini ${M.keandalan(G, m)}, ${G.hitung - m.sejak < 1 ? "baru tiba" : `${G.hitung - m.sejak} musim di sana`}.</span></p><div class="daftar">${btn('uji:' + d, 'Uji kesetiaan', 'Memastikan ia bukan agen ganda dan laporannya benar', `Intrik<br>${M.peluangUji(G)}%`, n)}${btn('tarik:' + d, 'Tarik pulang', 'Tanpa biaya dan tanpa aksi')}</div>`
    : ''; }).join('')}
  <div class="daftar sela">${M.sasaran(G).filter(d => !punya[d]).map(d => btn('tanam:' + d, `Tanam di ${DESA[d].nama}`, k < M.BIAYA_MATA ? `${M.NAMA_KAS[j]} butuh ${M.BIAYA_MATA}` : 'Memakai satu aksi', `Kas<br>-${M.BIAYA_MATA}`, n || k < M.BIAYA_MATA)).join('')}
  ${M.pasanganAdu(G).map(([a, b]) => btn(`adu:${a}:${b}`, `Adu domba ${DESA[a].nama} dan ${DESA[b].nama}`, k < M.BIAYA_ADU ? `${M.NAMA_KAS[j]} butuh ${M.BIAYA_ADU}` : 'Kabar palsu merusak hubungan mereka. Gagal: mata-matamu hilang', `${M.peluangAdu(G)}%<br>Kas -${M.BIAYA_ADU}`, n || k < M.BIAYA_ADU)).join('')}</div>`;
}

function layarSindikat(judul, n) {
  const p = pemain(G), g = S.geng(G), k = S.ketuaLembah(G);
  if (!S.isKetua(G)) {
    const t = S.tungguKetua(G), cukup = p.buron.nilai >= S.syaratKetua(G);
    return buka(`${judul}<p>Siapa pun yang duduk di kursi ujung meja memegang seluruh lembah: setoran, pembagian kerja, dan siapa yang boleh tidur nyenyak.</p>${k ? kartu(k, `Ketua Sindikat, ${umurBulat(k)} tahun. Kekuatan ${kuasa(k)}, kekuatanmu ${kuasa(p)}`) : ''}
    <h3>Jadi Ketua Sindikat</h3><dl class="data hitung"><dt class="${cukup ? '' : 'belum'}">Nilai buruan ${S.syaratKetua(G)}</dt><dd class="${cukup ? '' : 'belum'}">${cukup ? 'Terpenuhi' : `Baru ${angka(p.buron.nilai)}`}</dd></dl>
    <button class="utama" data-a="tantangketua" ${n || !cukup || t || !k ? 'disabled' : ''}>Tantang ${k ? esc(k.nama) : 'ketua'}</button><p class="redup">${t ? `Kamu baru saja mencoba. Tunggu ${t} musim lagi.` : `<b>Duelnya bisa mematikan.</b> Memakai satu aksi. Kalau gagal atau mundur, tunggu ${S.JEDA_KETUA} musim sebelum mencoba lagi.`}</p>
    <p class="redup">Ketua mendapat ${S.TUNJANGAN_KETUA} ${ISTILAH.uang} per musim, kas sindikat, dan pemburu bayaran lebih jarang datang. Jabatan ini tidak diwariskan.</p>`);
  }
  const bisa = S.bisaMemimpin(G), tombol = (x, d) => { const t = S.kunciGeng(G, x, d); return btn(`pimpin:${x.id}${d ? ':' + d : ''}`, x.nama, t || x.ket, x.cek ? `${x.cek(G, d)}%` : x.kas ? `Kas<br>-${x.kas}` : '', !!t); };
  buka(`${judul}<p>Kamu memimpin Lembah Tanpa Nama. Tunjangan ${S.TUNJANGAN_KETUA} ${ISTILAH.uang} per musim.</p>
  <dl class="data hitung"><dt>Kas sindikat</dt><dd>${angka(g.kas)}</dd><dt>Anggota</dt><dd>${S.anggota(G).length}</dd><dt>Kekuatan sindikat</dt><dd>${angka(S.kuatGeng(G))}</dd></dl>
  <div class="batang terang lebar">${bar('Kesetiaan', g.setia, 100, g.setia < 25 ? 'bahaya' : g.setia < 45 ? 'waspada' : '')}</div><p class="redup">Di bawah 50, anak buah terkuat mulai mengincar kursimu. Kesetiaan turun pelan kalau dibiarkan.</p>
  <h3>Keputusan musim ini</h3>${bisa ? `<p class="redup">Pilih satu, di dalam lembah atau ke desa lain. Tidak memakai aksimu.</p><div class="daftar">${S.KEPUTUSAN_GENG.map(x => tombol(x)).join('')}</div>${DESA_UTAMA.map(d => { const i = G.intel[d], s = statusDesa(d); return `<h3 class="negeri">${DESA[d].nama} <span class="status ${s}">${NAMA_STATUS[s]}</span></h3>${i ? `<p class="redup">Militer ${teksIntel(i, i.militer)}${asalIntel(i)}.</p>` : ''}<div class="daftar">${S.KEPUTUSAN_DESA.map(x => tombol(x, d)).join('')}</div>`; }).join('')}` : '<p class="redup">Keputusan musim ini sudah diambil. Berikutnya musim depan.</p>'}
  ${bagianMata(n)}<h3>Turun</h3><div class="daftar">${btn('mundurketua', 'Serahkan kursi ketua', 'Kamu tetap buronan biasa')}</div>`);
}

const setiaMurid = n => (n < SETIA_KHIANAT ? 'bahaya' : n < 45 ? 'waspada' : '');
const NASIB = { lulus: 'Sudah lulus', khianat: 'Berkhianat', putus: 'Berhenti di tengah jalan', wafat: 'Sudah wafat' };
function daftarLulusan() {
  const a = D.lulusan(G).slice().reverse();
  return a.length ? `<h3>Murid terdahulu</h3>${a.map(r => { const t = `${NASIB[r.status]}${r.status === 'lulus' ? `, kesetiaan ${r.setia}${r.lampau ? ', sudah melampauimu' : ''}` : ''}`; return r.o?.hidup ? kartu(r.o, `${t}<br>${namaPangkat(r.o)}, ${umurBulat(r.o)} tahun, kekuatan ${kuasa(r.o)}`) : `<p class="redup">${esc(r.nama)}. ${t}.</p>`; }).join('')}` : '';
}
let anakKini = null;
const warnaDekat = n => (n >= 75 ? '' : n < 30 ? 'bahaya' : n < 50 ? 'waspada' : '');
function layarAnak() {
  latarNanti = 't_anak';
  tempat = 'anak';
  const o = orang(G, anakKini), n = A.sisaAksi(G) < 1, a = N.asuh(G, o), t = N.tahapAnak(o), g = N.gayaKuat(o), arah = N.arahSifat(o), usia = N.umurSifat(o), isi = N.teksBekal(G, o);
  buka(`<h2>${esc(o.nama)}</h2>${habisAksi()}${petunjuk('anak')}${kartu(o, `${umurBulat(o)} tahun. ${o.sifat.length ? o.sifat.map(s => SIFAT[s].nama).join(', ') : 'Sifatnya belum terbentuk'}<br>${ATR.map(x => `${ATRIBUT[x].nama} ${Math.floor(o.atr[x])}`).join(', ')}`)}
  <div class="batang terang">${bar('Kedekatan', a.dekat, 100, warnaDekat(a.dekat))}</div>
  <p>${g ? `Didikanmu paling terasa <b>${GAYA[g].nama.toLowerCase()}</b>.${usia && arah ? ` Kalau berlanjut, di usia ${usia} ia tumbuh jadi anak yang <b>${SIFAT[arah].nama}</b>.` : ''}` : 'Belum ada didikan yang membekas. Temani ia dulu.'}</p>${usia && arah ? `<p class="redup">${SIFAT[arah].nama}: ${SIFAT[arah].ket}</p>` : ''}
  <h3>Luangkan waktu</h3><div class="daftar">${Object.entries(GAYA).map(([k, x]) => btn('asuh:' + k, x.tahap[t].nama, `Didikan ${x.nama.toLowerCase()}. ${x.atribut.map(y => ATRIBUT[y].nama).join(' dan ')} naik`, `Dekat<br>${x.dekat > 0 ? '+' : ''}${x.dekat}`, n)).join('')}</div>${a.terakhir === G.hitung && a.kini ? '<p class="redup">Waktu berikutnya di musim yang sama hasilnya berkurang.</p>' : ''}
  <h3>Kalau ia jadi pewaris</h3>${isi.length ? `<ul class="ubah">${isi.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="redup">Belum ada bekal khusus. Kedekatan dan didikan yang kuat akan menambahnya.</p>'}
  <button class="kedua" data-a="tempat:rumah">Kembali ke rumah</button>`);
}
function layarMurid() {
  latarNanti = 't_murid';
  tempat = 'murid';
  const p = pemain(G), n = A.sisaAksi(G) < 1, d = p.didik, o = D.murid(G), kembali = '<button class="kedua" data-a="tempat:lapangan">Kembali ke lapangan latihan</button>';
  if (!d) {
    const c = D.calonMurid(G);
    return buka(`<h2>Angkat murid</h2>${habisAksi()}${petunjuk('murid')}<p>Kamu membimbing satu anak desa sampai usia ${UMUR_LULUS}. Cara mendidikmu menentukan apakah ia kelak jadi teman, melampauimu, atau berkhianat.</p>
    ${c.map(x => kartu(x, `${umurBulat(x)} tahun, ${namaKlan(x)}${x.sifat.length ? `<br>${x.sifat.map(s => SIFAT[s].nama).join(', ')}` : ''}<br>Paling berbakat di ${ATRIBUT[ATR.slice().sort((a, b) => x.atr[b] - x.atr[a])[0]].nama}`, `<button class="utama" data-a="angkat:${x.id}" ${n ? 'disabled' : ''}>Angkat</button>`)).join('') || '<p class="redup">Belum ada anak usia 8 sampai 13 di desa ini. Coba lagi musim depan.</p>'}
    <p class="redup">Murid tidak bisa meneruskan permainan, tetapi murid yang setia bisa menolongmu di misi dan membimbing pewarismu.</p>${daftarLulusan()}${kembali}`);
  }
  const sf = D.sifatWaris(G), kunciJ = d.jurus ? '' : o.umur < 12 ? 'Dibuka saat ia berusia 12 tahun' : d.setia < SETIA_JURUS ? `Butuh kesetiaan ${SETIA_JURUS}` : '', kunciS = d.sifat || d.setia >= SETIA_SIFAT ? '' : `Butuh kesetiaan ${SETIA_SIFAT}`;
  buka(`<h2>${esc(o.nama)}</h2>${habisAksi()}${kartu(o, `${umurBulat(o)} tahun, ${namaKlan(o)}. Lulus di usia ${UMUR_LULUS}<br>${o.sifat.map(s => SIFAT[s].nama).join(', ') || 'Sifatnya belum terbentuk'}`)}
  <div class="batang terang">${bar('Kesetiaan', d.setia, 100, setiaMurid(d.setia))}</div><p class="redup">Turun kalau kamu tidak melatihnya selama 3 musim. Kalau di bawah ${SETIA_KHIANAT} saat ia dewasa, ia bisa berkhianat.</p>
  <h3>Latih</h3><fieldset class="chip" id="atrmurid"><legend>Yang diajarkan</legend>${ATR.map(a => `<label><input type="radio" name="atrmurid" value="${a}" ${a === atrMurid ? 'checked' : ''}><span>${ATRIBUT[a].nama} ${Math.floor(o.atr[a])}</span></label>`).join('')}</fieldset>
  <div class="daftar">${Object.entries(DIDIK).map(([k, c]) => btn('didik:' + k, c.nama, c.ket, `Setia<br>${c.setia > 0 ? '+' : ''}${c.setia}`, n)).join('')}</div>${d.terakhir === G.hitung && d.kini ? '<p class="redup">Latihan berikutnya di musim yang sama hasilnya berkurang.</p>' : ''}
  <h3>Wariskan jurus</h3>${d.jurus ? `<p>${esc(o.nama)} menguasai <b>${esc(G.jurus[d.jurus]?.nama || 'jurusmu')}</b>.</p>` : kunciJ ? `<p class="redup">${kunciJ}.</p>` : p.jurus.length ? `<p class="redup">Hanya satu. Kalau ia berkhianat, jurus ini ikut bocor ke desa lain.</p><div class="daftar">${p.jurus.map(j => btn('warisjurus:' + j, esc(G.jurus[j].nama), 'Kesetiaan +8, Teknik muridmu +5', 'Aksi', n)).join('')}</div>` : '<p class="redup">Kamu belum punya jurus sendiri.</p>'}
  <h3>Wariskan sifat</h3>${d.sifat ? `<p>${esc(o.nama)} mewarisi sifat <b>${SIFAT[d.sifat].nama}</b> darimu.</p>` : kunciS ? `<p class="redup">${kunciS}.</p>` : sf.length ? `<p class="redup">Hanya satu, jadi pilih yang benar-benar ingin kamu tinggalkan.</p><div class="daftar">${sf.map(s => btn('warissifat:' + s, SIFAT[s].nama, EFEK_SIFAT[s], 'Aksi', n)).join('')}</div>` : '<p class="redup">Tidak ada sifatmu yang belum ia miliki.</p>'}
  ${daftarLulusan()}${kembali}`);
}

function kartuPusaka(x, n) {
  const p = pemain(G), aku = p.pusaka?.id === x.id, l = K.legenda(x), h = x.hilang, g = K.generasi(x);
  const di = h && (h.cara === 'sita' ? `Disita di gudang ${DESA[h.desa].nama}` : 'Dicuri. Belum jelas siapa yang menyimpannya');
  return `<article class="pusaka">${gambarPusaka(x.jenis, { legenda: l, hilang: !!h })}<div><b>${esc(x.nama)}</b><p>${h ? di : K.ketBonus(x)}</p><p class="redup">${l ? 'Legenda keluarga, bonusnya dua kali lipat' : `Sudah menemani ${g} dari ${GENERASI_LEGENDA} generasi menuju legenda`}</p></div>
  <div class="kaki">${h ? `<button class="utama" data-a="lacak:${x.id}" ${n || p.umur < 14 || (h.cara !== 'sita' && p.ryo < BIAYA_LACAK) ? 'disabled' : ''}>${p.umur < 14 ? 'Cari mulai usia 14' : h.cara === 'sita' ? 'Datangi gudangnya' : `Lacak, ${BIAYA_LACAK} ${ISTILAH.uang}, peluang ${K.peluangLacak(G)}%`}</button>` : aku ? '<button class="kedua" data-a="lepaspusaka">Sedang dipakai. Lepas</button>' : `<button class="utama" data-a="pakai:${x.id}" ${p.umur < UMUR_PAKAI ? 'disabled' : ''}>${p.umur < UMUR_PAKAI ? `Pakai mulai usia ${UMUR_PAKAI}` : 'Pakai'}</button>`}</div>
  <details><summary>Riwayat (${x.riwayat.length})</summary><ol>${x.riwayat.map(r => `<li><small>Tahun ${r.t}</small>${esc(r.teks)}</li>`).join('')}</ol></details></article>`;
}
function layarPusaka() {
  latarNanti = 't_pusaka';
  tempat = 'pusaka';
  const p = pemain(G), n = A.sisaAksi(G) < 1, a = K.milik(G).sort((x, y) => (p.pusaka?.id === y.id) - (p.pusaka?.id === x.id)), h = K.hilang(G);
  const tempa = p.umur < UMUR_TEMPA ? `<p class="redup">Mulai usia ${UMUR_TEMPA} kamu bisa memesan satu pusaka baru seharga ${BIAYA_TEMPA} ${ISTILAH.uang}.</p>` : p.tempa ? '<p class="redup">Kamu sudah menempa satu pusaka. Yang berikutnya giliran anakmu.</p>' : K.penuh(G) ? `<p class="redup">Keluarga hanya bisa menjaga ${MAKS_PUSAKA} pusaka, termasuk yang sedang hilang.</p>`
    : `<p class="redup">Hanya sekali seumur hidup, jadi pilih baik-baik. Memakai satu aksi.</p><form id="tempa" class="isi" style="padding:0"><fieldset class="pilihjenis"><legend>Jenis</legend>${Object.entries(PUSAKA).map(([k, v], i) => `<label><input type="radio" name="jenis" value="${k}" ${i ? '' : 'checked'}><span>${gambarPusaka(k)}<i style="font-style:normal"><b>${v.nama}</b>${K.ketBonus({ jenis: k, pemakai: [] })}</i></span></label>`).join('')}</fieldset><label for="npusaka"><b>Nama pusaka</b><input class="teks" id="npusaka" maxlength="28" autocomplete="off" placeholder="Kosongkan untuk nama dari pembuatnya"></label><button class="utama" ${n || p.ryo < BIAYA_TEMPA ? 'disabled' : ''}>Tempa, ${BIAYA_TEMPA} ${ISTILAH.uang}</button>${p.ryo < BIAYA_TEMPA ? `<p class="redup">Uangmu baru ${angka(p.ryo)} ${ISTILAH.uang}.</p>` : ''}</form>`;
  buka(`<h2>Pusaka keluarga</h2>${habisAksi()}${petunjuk('pusaka')}<p>Hanya satu yang bisa dipakai, sisanya tinggal di rumah. Semuanya turun ke pewarismu, dan pusaka yang dipakai ${GENERASI_LEGENDA} generasi, minimal setahun tiap orang, jadi <b>legenda</b>.</p>
  ${a.map(x => kartuPusaka(x, n)).join('') || '<p class="redup">Keluargamu belum punya pusaka. Pusaka bisa ditemukan di misi Rank A dan S, direbut dalam duel mematikan, atau ditempa sendiri.</p>'}
  ${h.length ? `<h3>Yang hilang</h3>${h.map(x => kartuPusaka(x, n)).join('')}` : ''}<h3>Tempa pusaka baru</h3>${tempa}<button class="kedua" data-a="tempat:rumah">Kembali ke ${namaTempat('rumah').toLowerCase()}</button>`);
  const f = $('#tempa');
  if (f) f.onsubmit = e => { e.preventDefault(); lakukan(K.tempa(G, new FormData(f).get('jenis'), $('#npusaka').value)); };
}

// Balai Dewan punya tiga wajah: warga yang mencari suara, Kepala Klan, dan Okashira.
function layarDewan(judul, n) {
  const p = pemain(G), D = DESA[p.desa].nama, oka = O.okashira(G), aku = P.kepalaKlan(G), d = p.dukungan || 0, pem = orang(G, G.desa[p.desa].pemimpin), kep = p.klan && orang(G, G.klan[p.klan].kepala);
  const ceklis = a => `<dl class="data hitung">${a.map(s => `<dt class="${s.ada ? '' : 'belum'}">${s.nama}</dt><dd class="${s.ada ? '' : 'belum'}">${s.ada ? 'Terpenuhi' : 'Belum'}</dd>`).join('')}</dl>`;
  const meter = (nama, v, batas = 25) => bar(nama, v, 100, v < batas ? 'bahaya' : v < batas + 20 ? 'waspada' : '');
  const ambil = '<p class="redup">Keputusan musim ini sudah diambil. Berikutnya musim depan.</p>';
  let isi;
  if (oka) {
    const perintah = (k, x) => { const t = O.kunciPerintah(G, k, x); return btn(`perintah:${k.id}${x ? ':' + x : ''}`, k.nama, t || O.ketKeputusan(G, k, x), k.cek ? `${k.cek(G, x)}%<br>Kas -${k.kas}` : k.kas ? `Kas<br>-${k.kas}` : '', !!t); };
    const bisa = O.bisaMemerintah(G);
    isi = `<p>Kamu memimpin ${D}. Tunjangan ${O.TUNJANGAN_OKASHIRA} ${ISTILAH.uang} per musim.${p.janji != null ? ` <b>Janji pajakmu jatuh tempo ${Math.max(0, p.janji - G.hitung)} musim lagi.</b>` : ''}</p>
    <dl class="data hitung"><dt>Kas desa</dt><dd>${angka(G.desa[p.desa].kas)}</dd><dt>Pajak misi</dt><dd>${O.pajakDesa(G, p.desa)}%</dd><dt>Kekuatan militer</dt><dd>${angka(militer(G, p.desa))}</dd></dl>
    <div class="batang terang lebar">${meter('Dukungan', d)}${O.klanDesa(p.desa).map(k => meter(`Klan ${KLAN[k].nama}`, G.klan[k].puas, 18)).join('')}</div><p class="redup">Klan yang kepuasannya di bawah 16 bisa melakukan kudeta.</p>
    <h3>Dalam negeri</h3>${bisa ? `<p class="redup">Pilih satu keputusan musim ini, dalam atau luar negeri. Tidak memakai aksimu.</p><div class="daftar">${O.DALAM.filter(k => !k.tampil || k.tampil(G)).map(k => perintah(k)).join('')}</div>` : ambil}
    ${bisa ? DESA_UTAMA.filter(x => x !== p.desa).map(x => { const s = O.statusHub(G, x), i = G.intel[x]; return `<h3 class="negeri">${DESA[x].nama} <span class="status ${s}">${NAMA_STATUS[s]}</span></h3><p class="redup">${i ? `Militer ${teksIntel(i, i.militer)}${asalIntel(i)}. Punyamu ${angka(militer(G, p.desa))}.` : 'Kekuatannya belum diketahui. Cari kabar di Kedai atau tanam mata-mata sebelum memutuskan perang.'}</p><div class="daftar">${O.LUAR.map(k => perintah(k, x)).join('')}</div>`; }).join('') : ''}`;
  } else if (aku) {
    const puas = G.klan[p.klan].puas;
    isi = `${pem ? kartu(pem, `${ISTILAH.pemimpin} ${D}, ${umurBulat(pem)} tahun, ${namaKlan(pem)}`) : ''}<div class="batang terang">${meter('Dukungan', d)}${meter('Puas', puas)}</div><p class="redup">Dukungan: seberapa klan percaya padamu. Puas: seberapa klan puas pada ${ISTILAH.pemimpin}. Kalau terlalu rendah, mereka menuntutmu bertindak.</p>
    <p>Kas klan <b>${angka(P.kasKlan(G))}</b>. Tunjangan jabatan ${P.TUNJANGAN_KEPALA} ${ISTILAH.uang} per musim.${d < 45 ? ' <b>Dukunganmu tipis. Penantang bisa muncul kapan saja.</b>' : ''}</p>
    <h3>Keputusan musim ini</h3>${P.bisaMemutuskan(G) ? `<p class="redup">Satu keputusan, tidak memakai aksimu.</p><div class="daftar">${P.KEPUTUSAN.map(k => { const t = P.kunciKeputusan(G, k); return btn('putuskan:' + k.id, k.nama, t || k.ket, k.cek ? `Karisma<br>${k.cek(G)}%` : k.kas ? `Kas<br>-${k.kas}` : '', !!t); }).join('')}</div>` : ambil}`;
  } else isi = `${pem ? kartu(pem, `${ISTILAH.pemimpin} ${D}, ${umurBulat(pem)} tahun, ${namaKlan(pem)}`) : ''}${kep ? kartu(kep, `Kepala Klan ${KLAN[p.klan].nama}, ${umurBulat(kep)} tahun. Kekuatan ${kuasa(kep)}`) : ''}<div class="batang terang">${meter(p.klan ? 'Dukungan' : 'Rakyat', d, 15)}</div>`;
  isi += `<h3>${oka || aku ? 'Jaga dukungan' : 'Cari dukungan'}</h3><div class="daftar">${btn('lobi', p.klan ? 'Temui para tetua' : 'Dengarkan warga', 'Karisma tinggi lebih berpengaruh', 'Aksi', n)}${btn('bantu', p.klan ? 'Bantu keluarga klan' : 'Bantu keluarga miskin', 'Dukungan dan reputasi naik', `${P.BIAYA_BANTU} ${ISTILAH.uang}`, n || p.ryo < P.BIAYA_BANTU)}${btn('latihmuda', p.klan ? 'Latih anggota muda' : 'Latih anak-anak', 'Dukungan naik, dua anak makin kuat', 'Aksi', n)}</div>`;
  if (p.klan && !aku && !oka) { const s = P.syaratKepala(G); isi += `<h3>Jadi Kepala Klan</h3>${ceklis(s)}<button class="utama" data-a="tantang" ${n || !kep || s.some(x => !x.ada) ? 'disabled' : ''}>Tantang ${kep ? esc(kep.nama) : 'kepala klan'}</button><p class="redup">Peluang menang suara sekarang ${P.peluangSuara(G, kep)}%. Duel kehormatan juga bisa. Kalau kursinya kosong, kamu bisa mengajukan diri tanpa menantang.</p>`; }
  if (!oka) {
    const s = O.syaratOkashira(G), tunggu = O.tungguMosi(G);
    isi += `<h3>Jadi ${ISTILAH.pemimpin}</h3>${ceklis(s)}${p.pangkat >= 3 ? `<p>Suara yang kira-kira kamu dapat kalau pemilihan digelar hari ini:</p><div class="batang terang lebar">${O.blokSuara(G, pem).map(x => bar(x.nama, x.nilai, 100)).join('')}</div>
    <div class="daftar">${O.klanDesa(p.desa).filter(k => k !== p.klan).map(k => btn('temui:' + k, `Bertamu ke Klan ${KLAN[k].nama}`, 'Suara klan itu naik', 'Aksi', n)).join('')}${btn('mosi', 'Ajukan mosi tidak percaya', tunggu ? `Tunggu ${tunggu} musim` : `Kalau berhasil, ${pem ? esc(pem.nama) : 'pemimpin'} jatuh dan pemilihan digelar`, `${O.peluangMosi(G)}%`, n || !pem || !!tunggu || s.some(x => !x.ada))}</div>` : ''}<p class="redup">Pemilihan juga digelar saat ${ISTILAH.pemimpin} wafat. Peluang menang melawan pejabat sementara sekitar ${O.peluangPemilu(G, pem)}%. Jabatan tidak diwariskan.</p>`;
  }
  buka(judul + isi + bagianMata(n));
}

const AKIBAT = { intel: k => `Militer ${DESA[k.klien].nama} menguat`, sabotase: () => `Kas ${DESA[pemain(G).desa].nama} -150, Bara Konflik naik`, singkir: () => 'Keluarga target akan mencarimu' };
function kartuGelap(k, i, mati) {
  const p = pemain(G), d = dataGelap(k), o = peluangGelap(G, k), s = x => Math.round(x * 100), t = orang(G, k.target);
  return `<article class="misi gelap"><header><b>${d.nama}</b><span>${bayarGelap(G, d)} ${ISTILAH.uang}</span></header><p>${esc(teksGelap(G, k))}</p>${t ? kartu(t, `${namaPangkat(t)}, ${umurBulat(t)} tahun, ${DESA[t.desa].nama}, ${namaKlan(t)}. Kekuatan ${kuasa(t)}`) : ''}
  <div class="odds" role="img" aria-label="Sukses ${s(o.sukses)} persen, kepergok ${s(1 - o.selamat)} persen"><i style="width:${s(o.mulus)}%;background:#2f7d5b"></i><i style="width:${s(o.sukses - o.mulus)}%;background:#8cc3a5"></i><i style="width:${s(o.selamat - o.sukses)}%;background:#e3b45c"></i><i style="flex:1;background:#c8243f"></i></div>
  <div class="kaki"><span><b>${s(o.sukses)}% sukses</b>${o.selamat < 0.995 ? `, ${s(1 - o.selamat)}% kepergok` : ''}<br>${ATRIBUT[d.utama].nama} dan ${ATRIBUT[d.kedua].nama}, <b>kecurigaan sekitar +${curigaKontrak(p, d)}</b>${d.akibat ? `<br>${AKIBAT[d.akibat](k)}` : ''}</span><button class="utama" data-a="gelap:${i}" ${mati ? 'disabled' : ''}>Ambil</button></div></article>`;
}

function daftarJurus(aksi, mati) {
  const p = pemain(G);
  return p.jurus.map(id => { const j = G.jurus[id], ek = Object.entries(j.eksposur).filter(([, n]) => n); return `<article class="misi"><header><b>${esc(j.nama)}</b><span>${Math.round(A.dayaJurus(G, j))}</span></header><p>${ELEMEN[j.elemen]}, ${FUNGSI[j.fungsi].nama.toLowerCase()}${j.terlarang ? ', <b>terlarang</b>' : ''}. ${ek.length ? 'Eksposur: ' + ek.map(([d, n]) => `${DESA[d].nama} ${n}%${n >= 100 ? ' (terbaca, daya setengah)' : ''}`).join(', ') + '.' : 'Belum dikenal musuh.'}</p>${aksi ? `<div class="kaki"><button class="kedua" data-a="ubahjurus:${id}" ${mati || p.ryo < A.BIAYA_UBAH || !ek.length ? 'disabled' : ''}>Modifikasi, ${A.BIAYA_UBAH} ${ISTILAH.uang}</button><button class="kedua" data-a="lupakan:${id}">Lepas</button></div>` : ''}</article>`; }).join('');
}

function bukaProfil() {
  const p = pemain(G), keluarga = [[p.pasangan, 'Pasangan'], ...p.anak.map(i => [i, 'Anak']), ...p.ortu.map(i => [i, 'Orang tua'])].map(([i, h]) => [orang(G, i), h]).filter(([o]) => o);
  buka(`<h2>${esc(p.nama)}</h2>${targetProfil()}<h3>Trait</h3>${p.sifat.length ? `<dl class="data sifat">${p.sifat.map(s => `<dt>${SIFAT[s].nama}</dt><dd>${SIFAT[s].ket}</dd>`).join('')}</dl>` : '<p class="redup">Kepribadianmu belum terbentuk. Pilihan di akademi akan menentukannya.</p>'}
  ${K.dipakai(G) ? `<h3>Pusaka</h3><div class="pusaka">${gambarPusaka(K.dipakai(G).jenis, { legenda: K.legenda(K.dipakai(G)) })}<div><b>${esc(K.dipakai(G).nama)}</b><p>${K.ketBonus(K.dipakai(G))}${K.dipakai(G).pemakai.length > 1 ? `. Pernah dipakai ${K.dipakai(G).pemakai.filter(o => o.id !== p.id).map(o => esc(o.nama)).join(', ')}` : ''}</p></div></div>` : ''}${ceritaProfil()}${G.gema.length ? `<h3>Yang masih diingat</h3><ul class="babak-lalu">${ringkasGema(G).map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="redup">Akibatnya datang suatu hari nanti. Kalau bukan kepadamu, kepada pewarismu.</p>` : ''}<h3>Keluarga</h3>${keluarga.length ? keluarga.map(([o, h]) => kartu(o, `${h}, ${o.hidup ? `${umurBulat(o)} tahun, ${pangkatKeluarga(o)}${o.desa !== p.desa ? `, di ${DESA[o.desa].nama}` : ''}` : `wafat di usia ${o.mati.umur}, ${esc(o.mati.sebab)}`}`)).join('') : '<p class="redup">Kamu tumbuh tanpa keluarga.</p>'}
  ${!p.anak.some(i => orang(G, i)?.hidup) ? '<p class="peringatan">Kamu belum punya anak kandung. Kalau karaktermu wafat sekarang, permainan berakhir.</p>' : ''}
  ${p.didik ? `<h3>Murid</h3>${kartu(D.murid(G), `${umurBulat(D.murid(G))} tahun. Kesetiaan ${p.didik.setia}`)}` : ''}${daftarLulusan()}
  ${p.dendam.length ? `<h3>Benang Dendam</h3><dl class="data">${p.dendam.map(d => `<dt>${esc(d.nama)}, ${DESA[d.desa].nama}</dt><dd>${esc(d.sebab)}</dd>`).join('')}</dl>` : ''}<button class="utama" data-a="kisah">Kisah keluarga</button>`);
}
function bukaRegu() {
  latarNanti = 't_regu';
  const p = pemain(G), lain = Object.entries(p.relasi).map(([i, r]) => [orang(G, i), r]).filter(([o, r]) => o?.hidup && !G.regu.includes(o.id) && o.id !== p.pasangan && !p.anak.includes(o.id) && (r.trust > 30 || r.rival > 20)).sort((a, b) => b[1].trust - a[1].trust).slice(0, 6);
  const k = (o, r) => kartu(o, `${namaPangkat(o)}, ${umurBulat(o)} tahun, ${namaKlan(o)}. Kekuatan ${kuasa(o)}<br>${G.regu.includes(o.id) ? `<b>${peran(o)}</b>${o.cedera > G.hitung ? `, cedera ${o.cedera - G.hitung} musim lagi` : ''}. ` : ''}Trust ${r.trust}, Rivalitas ${r.rival}${r.trust < 25 && r.rival > 50 ? '. <b>Rawan membangkang</b>' : ''}`);
  buka(`<h2>${p.buron ? 'Komplotan' : 'Regu'} dan relasi</h2>${G.regu.length ? G.regu.map(i => k(orang(G, i), rel(p, i))).join('') : '<p>Regu tiga orang dibentuk saat kamu lulus akademi di usia 12.</p>'}${lain.length ? `<h3>Orang yang mengenalmu</h3>${lain.map(([o, r]) => k(o, r)).join('')}` : ''}<p class="redup">Trust tinggi membuat rekan menolongmu saat misi berubah jadi bencana. Rivalitas tinggi mempercepat latihan bersama. Di misi Rank B ke atas, rekan dengan Trust 30 ke atas bisa diserahi satu babak.</p>`);
}
function bukaInfo(d) {
  latarNanti = `d_${d}`;
  const p = pemain(G), D = DESA[d];
  if (D.netral) {
    const b = hidup(G).filter(o => o.desa === 'lembah' && o.umur >= 16 && o.id !== p.id && o.id !== p.pasangan && !p.anak.includes(o.id)).sort((a, c) => kuasa(c) - kuasa(a)).slice(0, 5);
    return buka(`<h2>${D.nama}</h2><p>${D.ket} ${D.konflik}</p><dl class="data"><dt>Bara Konflik</dt><dd>${Math.round(G.bara)} dari 100${G.sindikat ? ', sindikat aktif' : ''}</dd><dt>Ketua Sindikat</dt><dd>${S.isKetua(G) ? 'Kamu' : esc(S.ketuaLembah(G)?.nama || 'Belum ada')}</dd></dl><h3>${ISTILAH.buron}</h3>${p.buron ? kartu(p, `Kamu. Nilai buruan ${angka(p.buron.nilai)} ${ISTILAH.uang}. Pemburu yang datang berkekuatan sekitar ${kuatPemburu(p)}`) : ''}${b.map(o => kartu(o, `${umurBulat(o)} tahun, dulu ${namaKlan(o)}. Ancaman ${kuasa(o)}`)).join('')}`);
  }
  const milik = d === p.desa, i = milik ? { militer: militer(G, d), kas: G.desa[d].kas, kapan: G.hitung, akurat: true } : G.intel[d], tua = i && G.hitung - i.kapan, pem = orang(G, G.desa[d].pemimpin);
  const n = v => (!i ? '?' : `${teksIntel(i, v)}${i.sumber === 'mata' ? ' (mata-mata)' : ''}${tua >= 4 ? ' (usang)' : ''}`);
  buka(`<h2>${D.nama}</h2><p>${D.arti}. ${D.ket}</p>${pem ? kartu(pem, `${ISTILAH.pemimpin}, ${umurBulat(pem)} tahun, ${namaKlan(pem)}`) : ''}
  <dl class="data"><dt>Ekonomi</dt><dd>${D.ekonomi}</dd><dt>Kekuatan militer</dt><dd>${n(i?.militer)}</dd><dt>Kas desa</dt><dd>${n(i?.kas)}</dd>${DESA_UTAMA.filter(x => x !== d).map(x => `<dt>Dengan ${DESA[x].nama}</dt><dd>${NAMA_STATUS[hub(G, x, d).aliansi ? 'aliansi' : hub(G, x, d).status]}</dd>`).join('')}${milik ? Object.keys(KLAN).filter(k => KLAN[k].desa === d).map(k => { const q = G.klan[k].puas; return `<dt>Klan ${KLAN[k].nama}</dt><dd>${q < 25 ? 'Gelisah, rawan kudeta' : q < 45 ? 'Tidak puas' : 'Tenang'}</dd>`; }).join('') : ''}</dl>${milik || i ? '' : '<p class="redup">Cari kabar di Kedai untuk membuka informasi ini.</p>'}`);
}
function bukaKejadian() {
  latarNanti = B.sedangTurnamen(G) ? 'turnamen_undangan' : G.krisis?.jenis === 'paceklik' ? 'paceklik_mulai' : 'wabah_mulai';
  const p = pemain(G), k = G.krisis, t = G.turnamen, daftar = a => `<ul class="ubah">${a.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>`;
  if (B.sedangTurnamen(G)) return buka(`<h2>Turnamen Lima Tahunan</h2><p>Musim ini tiga desa menurunkan senjata dan bertanding di ${DESA[t.tuan].nama}. Semua perang berhenti sampai turnamen selesai.</p><dl class="data"><dt>Juara</dt><dd>${t.juara ? esc(t.juara === p.nama ? 'Kamu' : t.juara) : 'Belum ada'}</dd><dt>Gelar juaramu</dt><dd>${p.juara || 0}</dd><dt>Berikutnya</dt><dd>Tahun ${G.tahun + 5}, di ${DESA[B.tuanTurnamen(G.tahun + 5)].nama}</dd></dl><p class="redup">Peserta minimal berusia 15 tahun dan sudah lulus akademi. Ada tiga babak duel, dan tidak ada yang mematikan.</p>`);
  if (!k) return;
  if (k.jenis === 'paceklik') return buka(`<h2>Paceklik</h2><p>Panen gagal di semua desa. Biasanya berakhir dalam setahun sampai satu setengah tahun.</p>${daftar(['Biaya hidup hampir dua kali lipat', 'Bayaran misi 15% lebih kecil', 'Kas desa terkuras dan klan makin gelisah', O.okashira(G) && `Sebagai ${ISTILAH.pemimpin}, kamu bisa membuka lumbung desa`])}`);
  const disini = B.krisisDi(G) === 'wabah';
  buka(`<h2>Wabah</h2><p>${disini ? 'Wabah ada di tempatmu.' : 'Wabah belum sampai ke tempatmu.'}${k.korban ? ` Sejauh ini ${k.korban} orang meninggal.` : ''}</p><dl class="data">${Object.keys(DESA).map(d => `<dt>${DESA[d].nama}</dt><dd>${k.kena[d] ? 'Terjangkit' : k.sembuh.includes(d) ? 'Sudah reda' : k.tutup.includes(d) ? 'Gerbang ditutup' : 'Aman'}</dd>`).join('')}</dl>${disini ? daftar(['Biaya Klinik dua kali lipat', p.kebal === k.sejak ? 'Kamu sudah pernah sakit, jadi tidak akan tertular lagi' : 'Kamu bisa tertular sekali, dan itu mengurangi vitalitas', p.lindung === k.sejak ? 'Keluargamu aman' : (p.pasangan || p.anak.length) && 'Pasangan dan anakmu bisa sakit', O.okashira(G) && `Sebagai ${ISTILAH.pemimpin}, kamu bisa mengerahkan tabib atau menutup gerbang`]) : ''}`);
}
function bukaPanduan() {
  buka(`<h2>Cara bermain</h2><p>Kamu enam tahun. Setiap tahun di akademi kamu punya <b>3 aksi</b>. Ketuk bangunan di peta untuk memakainya, lalu tekan <b>Tahun berikutnya</b>.</p><p>Di usia 12 kamu mendapat regu, misi, dan jurus sendiri, dan waktu berjalan per musim. Di usia 14 <b>Pasar Gelap</b> terbuka: kerja ilegal dengan bayaran besar, asal tidak ketahuan desa.</p><p>Satu aturan keras: hanya <b>anak kandung</b> yang bisa meneruskan permainan setelah karaktermu wafat.</p><button class="utama" data-a="tutup">Kembali bermain</button><h3>Arti istilah</h3><dl class="kamus">${Object.entries(KAMUS).map(([k, t]) => `<dt>${k}</dt><dd>${t}</dd>`).join('')}</dl>`);
}
function sambutan() {
  latarNanti = 't_akademi';
  if (!G.tutor.akademi) return bukaPanduan();
  buka(`<h2>Selamat datang, ${esc(pemain(G).nama)}</h2><p>Kamu enam tahun, dan hari ini hari pertamamu di akademi ${DESA[pemain(G).desa].nama}.</p><p>Tiap tahun ada satu pelajaran singkat di <b>kotak kuning</b>. Tempat yang perlu kamu buka juga menyala kuning. Kata yang bergaris titik-titik bisa diketuk untuk melihat artinya.</p><button class="utama" data-a="tutup">Mulai hari pertama</button>`);
}
function bukaMenu() {
  buka(`<h2>Menu</h2><p>Permainan tersimpan otomatis di ${Pasang.status.terpasang ? 'perangkat' : 'browser'} ini setiap kali kamu bertindak.${Pasang.status.luring ? ' Sudah siap dimainkan tanpa internet.' : ''}</p><p class="redup">Versi 0.9: Gambar baru di seluruh permainan. ${era(G).nama}.</p><div class="daftar">${btn('panduan', 'Cara bermain')}${btn('kisah', 'Kisah keluarga', 'Semua generasi, dan gambar untuk dibagikan')}${btn('target', 'Target hidup', T.kini(G) ? T.kini(G).nama : 'Pilih yang ingin kamu capai')}${btn('suara:musik', `Musik: ${Bunyi.setelan.musik ? 'nyala' : 'mati'}`)}${btn('suara:efek', `Efek suara: ${Bunyi.setelan.efek ? 'nyala' : 'mati'}`)}${btn('teks', `Ukuran teks: ${UKURAN[ukuranKini()][0].toLowerCase()}`, 'Ketuk untuk mengganti')}${btn('petunjuk', `Petunjuk tempat baru: ${G.tutor.petunjuk ? 'nyala' : 'mati'}`, G.tutor.petunjuk ? 'Ketuk untuk mematikan' : 'Ketuk untuk menampilkannya lagi dari awal')}${Pasang.status.luring && !Pasang.status.terpasang ? btn('pasang', 'Pasang di layar utama', 'Terbuka seperti aplikasi, tanpa bilah browser') : ''}${btn('ekspor', 'Salin simpanan', G.cadangan ? `Terakhir disalin ${G.hitung - G.cadangan} musim lalu` : 'Untuk pindah perangkat atau cadangan')}${btn('impor', 'Muat simpanan', 'Dari berkas atau teks')}${btn('ulangtanya', 'Mulai hidup baru', 'Menghapus permainan yang sekarang')}</div>`);
}

// ---------- Alur aksi, event, kematian ----------
function lakukan(h) {
  if (h.galat) { const e = pop.querySelector('.galat'); if (e) e.textContent = h.galat; else pop.querySelector('.isi h2').insertAdjacentHTML('afterend', `<p class="galat" role="alert">${esc(h.galat)}</p>`); pop.scrollTop = 0; return; }
  const kembali = tempat;
  petunjukKini = null; selesaiBelajar(aksiKini); T.cekTarget(G);
  simpan(G); gambar();
  bunyiHasil(h);
  buka(`<h2>${esc(h.judul)}</h2>${capJabatan(h)}${h.tingkat ? `<h3>${h.tingkat}</h3>` : ''}<p>${esc(h.teks)}</p>${daftarUbah(h.ubah)}<button class="utama" data-a="lanjut:${kembali || ''}" autofocus>Lanjut</button>`, true, gambarKini);
}
// Misi bertahap: lanjut ke babak berikutnya, atau tampilkan hasil akhirnya.
function langkah(h) {
  if (!h.mulai) return lakukan(h);
  simpan(G); gambar();
  if (G.duel) { const r = G.duel.riwayat.at(-1); if (r) bunyiRonde(r); else Bunyi.efek('beduk'); layarDuel(); }
  else { if (G.misi?.lalu) Bunyi.efek(G.misi.lalu.ok ? 'cukup' : 'gagal'); layarBabak(); }
}
const bunyiRonde = r => Bunyi.efek(r.diaKena > 1 ? 'telak' : r.akuKena ? 'kena' : r.diaKena ? 'pukul' : 'tangkis');
// Satu bunyi per hasil, dipilih dari yang paling penting.
function bunyiHasil(h) {
  const ada = p => h.ubah.some(t => p.test(t)), t = h.tingkat || '';
  Bunyi.efek(G.gugur ? 'bencana' : ada(/^(Pangkat|Jabatan) baru/) ? 'naik' : ada(/ (gugur|tewas|berkhianat)$/) ? 'duka' : /^(Bencana|Kepergok)/.test(t) ? 'bencana' : /^(Gagal|Kalah|Mundur)/.test(t) ? 'gagal' : /^(Sukses sempurna|Menang|Tanpa jejak)/.test(t) ? 'sukses' : /^(Sukses|Berhasil)/.test(t) ? 'cukup' : ada(/^Menikah|^Pusaka baru|ke tanganmu$|bimbinganmu$|bergabung$/) || h.judul.startsWith('Menikah') ? 'senang' : 'catat');
}
// Cap merah untuk pangkat dan jabatan baru.
function capJabatan(h) { const m = h.ubah.map(t => t.match(/^(?:Pangkat|Jabatan) baru: (.*)$/)).find(Boolean); return m ? `<div class="cap" aria-hidden="true"><b>${esc(m[1])}</b></div>` : ''; }
function layarDuel() {
  const d = G.duel, p = pemain(G), l = d.lawan, r = d.riwayat.at(-1), y = yakin(G), mati = JENIS[d.jenis].mati;
  const tenaga = (n, maks, nama) => `<span class="tenaga" role="img" aria-label="Tenaga ${nama} ${n} dari ${maks}">${Array.from({ length: maks }, (_, i) => `<i class="${i < n ? '' : 'habis'}"></i>`).join('')}</span>`;
  const tebas = n => (n ? `<svg class="tebas ${n > 1 ? 'telak' : ''}" viewBox="0 0 100 100" aria-hidden="true"><path d="M4 92Q38 58 97 6Q56 60 4 92Z"/>${n > 1 ? '<path d="M6 10Q50 40 95 94Q44 60 6 10Z"/>' : ''}</svg><i class="luka">-${n}</i>` : '');
  const sisi = (o, n, maks, k) => `<div class="sisi ${k} ${r && (k === 'aku' ? r.akuKena : r.diaKena) ? 'kena' : r && (k === 'aku' ? r.diaKena : r.akuKena) ? 'maju' : ''}"><div class="wajah">${muka(o)}${r ? tebas(k === 'aku' ? r.akuKena : r.diaKena) : ''}</div><b>${esc(o.nama)}</b>${tenaga(n, maks, esc(o.nama))}</div>`;
  const gerak = Object.entries(GERAK).map(([id, g]) => `<button class="gerak" data-a="duel:${id}"><b>${g.nama}</b><span>${ATRIBUT[g.atribut].nama} ${Math.floor(p.atr[g.atribut])}</span><small>Mengalahkan ${GERAK[g.kalahkan].nama}</small></button>`).join('');
  const ronde = r ? `${GERAK[r.aku] ? `<b>${GERAK[r.aku].nama}</b> lawan <b>${GERAK[r.dia].nama}</b>. ` : ''}${esc(r.teks)} ${r.diaKena === 2 ? '<b>Telak!</b>' : r.diaKena ? '<b>Kena.</b>' : r.akuKena === 2 ? '<b>Kamu kena telak.</b>' : r.akuKena ? '<b>Kamu kena.</b>' : r.seri ? '' : '<b>Tertangkis.</b>'}` : `${esc(l.nama)} ${KEBIASAAN[d.gaya].ket[0].toLowerCase()}${KEBIASAAN[d.gaya].ket.slice(1)}`;
  buka(`<h2>Ronde ${d.ronde} dari ${MAKS_RONDE}</h2>${petunjuk('duel')}<div class="arena">${lukis(`duel_${d.jenis}`)}${sisi(p, d.tenaga.aku, d.maks.aku, 'aku')}${sisi(l, d.tenaga.dia, d.maks.dia, 'dia')}${r && !r.akuKena && !r.diaKena ? '<svg class="tangkis" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2L57 40L96 30L62 52L90 90L52 63L22 97L38 58L3 48L41 41Z"/></svg>' : ''}</div>
  <div class="lalu ${r ? (r.diaKena > r.akuKena ? 'baik' : r.akuKena ? 'buruk' : 'netral') : 'netral'}"><p>${ronde}</p></div>
  <p>${d.tanda.teks} Sepertinya ia akan <b>${GERAK[d.tanda.gerak].nama}</b>. <span class="redup">Kamu ${y}% yakin.</span></p>
  <div class="gerakan">${gerak}</div>
  <div class="daftar">${jurusDuel(G).map(x => btn(`duel:jurus:${x.id}`, `Pakai ${esc(G.jurus[x.id].nama)}`, `Sekali per duel, kena telak kalau berhasil${G.jurus[x.id].terlarang ? '. Vitalitas maks -3' : ''}`, `Jurus<br>${x.persen}%`)).join('')}${mati ? btn('duel:menyerah', 'Kabur', 'Kalau gagal, kamu kena sekali', `Intrik<br>${peluangKabur(G)}%`) : btn('duel:menyerah', 'Menyerah', 'Dihitung kalah, tanpa bahaya')}</div>
  <p class="redup">${mati ? `<b>Duel ini bisa mematikan.</b> Vitalitasmu ${Math.round(p.vit)}.` : JENIS[d.jenis].ket}</p>`, true);
}
function layarBabak() {
  const b = lihatBabak(G), n = b.situasi;
  const tombol = (x, i) => btn(`babak:${i}`, esc(x.teks), esc(x.ket), x.kunci ? '' : `${x.atribut}<br>${x.jenis === 'duel' ? 'Duel' : `${x.persen}%`}`, !!x.kunci);
  const grup = (judul, f) => { const a = b.pilihan.map((x, i) => [x, i]).filter(([x]) => f(x.jenis)); return a.length ? `${judul ? `<h3>${judul}</h3>` : ''}<div class="daftar">${a.map(([x, i]) => tombol(x, i)).join('')}</div>` : ''; };
  tempat = 'markas';
  buka(`<h2>${b.nama}</h2>${petunjuk('babak')}<ol class="langkah">${BABAK.map((t, i) => `<li class="${i < b.babak ? 'lewat' : i === b.babak ? 'kini' : ''}" ${i === b.babak ? 'aria-current="step"' : ''}>${t}</li>`).join('')}</ol>
  ${b.lalu ? `<div class="lalu ${b.lalu.ok ? 'baik' : 'buruk'}"><p>${esc(b.lalu.teks)}</p>${daftarUbah(b.lalu.ubah)}</div>` : ''}
  <p>${b.narasi}</p>
  <div class="situasi" role="img" aria-label="Situasi: ${namaSituasi(n)}"><span>Situasi</span><i>${[-3, -2, -1, 0, 1, 2, 3].map(x => `<u class="${x === n ? 'sini' : ''} ${x < 0 ? 'minus' : x > 0 ? 'plus' : ''}"></u>`).join('')}</i><b>${namaSituasi(n)}</b></div>
  ${grup('', j => j !== 'rekan')}${grup('Serahkan ke regu', j => j === 'rekan')}
  <button class="kedua" data-a="babak:mundur">Mundur, semua pulang selamat</button>`, true, G.misi.m.ujian ? `ujian${G.misi.m.ujian}` : `misi_${G.misi.m.id}`);
}
// Setelah hasil ditutup: kematian dulu, lalu event yang mengantre, lalu kembali ke tempat semula.
function lanjut(id) {
  if (G.gugur) return layarGugur();
  if (G.duel) return layarDuel();
  if (G.misi) return layarBabak();
  const e = bukaEvent(G);
  simpan(G);
  if (e) return layarEvent(e, id);
  // Tempat bisa hilang di tengah jalan, misalnya gerbang setelah diampuni.
  if (id === 'pusaka') return layarPusaka();
  if (id === 'anak') return N.diRumah(G).some(o => o.id === anakKini) ? layarAnak() : bukaTempat('rumah');
  if (id === 'murid') return D.bisaDidik(pemain(G)) ? layarMurid() : tutup();
  if (!id && T.perluTarget(G) && !pemain(G).tawaran) return layarTarget();
  if (id && TEMPAT[id] && (TEMPAT[id].boleh?.(pemain(G)) ?? true)) bukaTempat(id); else tutup();
}
// Judul cerita, letak bab, dan apa yang dipilih keluarga di bab sebelumnya.
const lewatCerita = () => C.ringkasCerita(G).map(b => `<li>${esc(b.teks)}</li>`).join('');
function babCerita({ kunci, bab }) {
  return `<p class="bab">Cerita ${C.namaCerita(kunci)}: ${C.ceritaKini(G).judul}. <b>Bab ${bab} dari 3</b></p>${bab > 1 ? `<ul class="babak-lalu">${lewatCerita()}</ul>` : ''}${bab === 3 ? '<p class="bab">Pilihan terakhir ini jadi warisan untukmu dan semua pewarismu.</p>' : ''}`;
}
function ceritaProfil() {
  const p = pemain(G), k = C.kunciCerita(p), n = C.babSelesai(G), w = G.cerita?.warisan;
  if (fase(p) === 'akademi' && !n) return '';
  return `<h3>Cerita ${C.namaCerita(k)}${n ? `: ${C.ceritaKini(G).judul}` : ''}</h3>${n ? `<ul class="babak-lalu">${lewatCerita()}</ul>` : ''}${w ? `<p class="capaian">Warisan keluarga: ${w.nama}. ${C.ketWarisan(w)}.</p>` : `<p class="redup">${p.buron ? 'Cerita ini menunggu kamu atau pewarismu pulang ke desa.' : n ? `Bab ${n + 1} dari 3 datang beberapa tahun lagi. Kalau kamu wafat lebih dulu, pewarismu yang meneruskan.` : 'Belum dimulai. Bab pertama datang setelah usia 16.'}</p>`}`;
}
function layarEvent(e, id) {
  Bunyi.efek('kartu');
  const t = orang(G, e.ctx.target);
  const kp = e.ctx.temu || G.pusaka[e.ctx.pusaka];
  buka(`<h2>${e.kartu.judul}</h2>${e.kartu.cerita ? babCerita(e.kartu.cerita) : e.kartu.gema?.jejak ? `<p class="bab">Akibat dari pilihan lama</p><ul class="babak-lalu"><li>${esc(asalGema(G, e.kartu))}</li></ul>` : ''}${kp ? `<div class="pusaka">${gambarPusaka(kp.jenis, { legenda: !!kp.pemakai && K.legenda(kp) })}<div><b>${esc(kp.nama)}</b><p>${K.ketBonus({ pemakai: [], ...kp })}</p></div></div>` : ''}${[t, orang(G, e.ctx.saudara)].filter(Boolean).map(o => kartu(o, `${namaPangkat(o)}, ${umurBulat(o)} tahun, ${DESA[o.desa].nama}`)).join('')}<p>${esc(e.narasi)}</p><div class="daftar">${e.pilihan.map(x => btn(`jawab:${x.i}:${id || ''}`, esc(x.teks), x.kunci || x.ket, x.duel ? `Duel<br>${x.duel}` : x.cek ? `${x.cek.atribut}<br>${x.cek.persen}%` : '', !!x.kunci)).join('')}</div>`, true, e.kartu.id);
}
function layarGugur() {
  latarNanti = 'gugur';
  Bunyi.efek('wafat', 0.2);
  const o = orang(G, G.gugur.id), c = calonPewaris(G);
  buka(`${muka(o).replace('class="potret ', 'style="width:120px;filter:grayscale(1)" class="potret ')}<h2>${esc(o.nama)}, ${umurBulat(o)} tahun</h2><p>${esc(o.nama)} ${esc(G.gugur.sebab)}.</p>${c.length ? `<h3>Siapa yang melanjutkan?</h3>${c.map(k => kartu(k, `${umurBulat(k)} tahun, ${pangkatKeluarga(k)}. ${ATR.map(a => `${ATRIBUT[a].nama} ${Math.floor(k.atr[a])}`).join(', ')}${k.sifat.length ? `<br>${k.sifat.map(s => SIFAT[s].nama).join(', ')}` : ''}<br>${N.sebutDekat(N.asuh(G, k).dekat)}${N.teksBekal(G, k).length ? `. ${N.teksBekal(G, k).join(', ')}` : ''}`, `<button class="utama" data-a="waris:${k.id}">Lanjutkan</button>`)).join('')}<p class="redup">Pewaris menerima Ryo, gulungan jurus, pusaka, sebagian reputasi, dan Benang Dendam keluarga.${C.babSelesai(G) && !G.cerita.warisan ? ` Cerita ${C.namaCerita(G.cerita.kunci)} yang belum selesai juga diteruskan.` : ''}${o.buron ? ` Status buronan tidak diwariskan: ia pulang ke ${DESA[o.buron.asal].nama} dan hidup normal.` : ''}</p>` : '<p><b>Tidak ada anak kandung yang tersisa.</b> Nama keluarga ini berhenti di sini.</p><button class="utama" data-a="tamat">Lihat kisah keluarga</button>'}`, true);
}
function layarTamat() {
  latarNanti = 'tamat';
  buka(`<h2>Akhir sebuah nama</h2>${htmlKisah(G)}<button class="utama" data-a="gambarkisah">Simpan sebagai gambar</button><button class="kedua" data-a="ulang">Mulai hidup baru</button>`, true);
}

function layarKisah() {
  if (G.tamat) return layarTamat();
  buka(`<h2>Kisah keluarga</h2>${htmlKisah(G)}<button class="utama" data-a="gambarkisah">Simpan sebagai gambar</button><button class="kedua" data-a="profil">Kembali ke profil</button>`);
}
let berkasKisah = null;
async function layarGambar() {
  buka('<h2>Menggambar kisahmu</h2><p>Tunggu sebentar.</p>', true);
  try {
    const kanvas = await gambarKisah(G), nama = `kisah-keluarga-${(G.silsilah[0]?.nama || pemain(G).nama).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    const blob = await new Promise(ok => kanvas.toBlob(ok, 'image/png')), url = kanvas.toDataURL('image/png');
    berkasKisah = new File([blob], nama, { type: 'image/png' });
    const bagi = !!navigator.canShare?.({ files: [berkasKisah] });
    buka(`<h2>Gambar kisah keluarga</h2><p>${bagi ? 'Bagikan langsung, unduh, atau tekan lama gambarnya untuk menyimpan.' : 'Unduh, atau tekan lama gambarnya untuk menyimpan.'}</p><div class="tombol2">${bagi ? '<button class="utama" data-a="bagikan">Bagikan</button>' : ''}<a class="${bagi ? 'kedua' : 'utama'}" download="${nama}" href="${url}">Unduh</a></div><img class="gambarjadi" src="${url}" width="${kanvas.width}" height="${kanvas.height}" alt="Kisah keluarga dalam satu gambar"><button class="kedua" data-a="kisah">Kembali</button>`, true);
  } catch { buka('<h2>Gambar gagal dibuat</h2><p>Browser ini tidak bisa menggambarnya. Coba tangkapan layar dari halaman kisah.</p><button class="utama" data-a="kisah">Kembali</button>', true); }
}

const AKSI = {
  kisah: () => layarKisah(), gambarkisah: () => layarGambar(), bagikan: () => navigator.share({ files: [berkasKisah], title: 'Kisah keluarga, Shinobi Life Sim' }).catch(() => {}),
  kejadian: () => bukaKejadian(), tempat: id => bukaTempat(id), info: d => { belajarLihat('info'); bukaInfo(d); }, profil: () => { belajarLihat('profil'); bukaProfil(); },
  arti: k => { artiPop.innerHTML = `<div class="isi"><h2>${k}</h2><p>${KAMUS[k]}</p><button class="utama" data-a="tutuparti">Mengerti</button></div>`; if (!artiPop.open) artiPop.showModal(); }, tutuparti: () => artiPop.close(),
  latihanduel: () => { const h = mulaiLatihanDuel(G); if (!h.galat) { simpan(G); lanjut(''); } }, lewatitutor: () => { lewati(G); ingatTutorial(); simpan(G); gambar(); },
  suara: j => { Bunyi.ubahSetelan(j); const y = pop.scrollTop; bukaMenu(); pop.scrollTop = y; if (j === 'efek') Bunyi.efek('catat', 0.05); },
  target: () => layarTarget(), pilihtarget: id => { if (T.pilihTarget(G, id).ok) { simpan(G); tutup(); } }, tanpatarget: () => { T.tanpaTarget(G); simpan(G); tutup(); },
  petunjuk: () => { const t = G.tutor; t.petunjuk = !t.petunjuk; if (t.petunjuk) t.lihat = {}; simpan(G); bukaMenu(); }, regu: bukaRegu, menu: bukaMenu, panduan: bukaPanduan, tutup, lanjut,
  jurus: () => buka(`<h2>Jurus</h2>${pemain(G).jurus.length ? daftarJurus(false) : '<p>Kamu belum punya jurus sendiri. Racik di Balai Gulungan setelah usia 12.</p>'}<p class="redup">Saksi yang lolos menaikkan eksposur di desa lawan. Di 70% lahir julukan, di 100% jurusmu terbaca dan dayanya tinggal setengah di sana.</p>`),
  mode: m => { mode = m; gambar(); }, wajah: () => { baru.nama = $('#nama').value; baru.rupa = 1 + Math.floor(Math.random() * 1e6); layarAwal(); $('[data-a=wajah]').focus(); },
  latih: a => lakukan(A.latih(G, a, G.rekanLatih)), misi: i => { const m = G.papan[i]; if (m) gambarKini = m.ujian ? m.id : `misi_${m.id}`; langkah(berangkat(G, +i, jurusPakai[m?.id] || null)); }, babak: i => langkah(jawabBabak(G, i === 'mundur' ? i : +i)),
  pelajari: j => lakukan(A.pelajariGulungan(G, j)), ubahjurus: j => lakukan(A.ubahJurus(G, j)), lupakan: j => lakukan(A.lupakanJurus(G, j)),
  nongkrong: () => lakukan(A.nongkrong(G)), main: i => lakukan(A.bermain(G, i)), rumor: d => lakukan(A.dengarRumor(G, d)), dekati: i => lakukan(A.dekati(G, i)), lamar: i => lakukan(A.lamar(G, i)),
  berobat: () => lakukan(A.berobat(G)), istirahat: () => lakukan(A.istirahat(G)), pasangan: () => lakukan(A.waktuPasangan(G)), anak: i => { anakKini = i; layarAnak(); }, asuh: g => lakukan(N.bersamaAnak(G, anakKini, g)), bakar: () => lakukan(A.bakarUmur(G)), gelap: i => lakukan(jalankanGelap(G, +i)), bersih: () => lakukan(bersihkanJejak(G)), pindah: () => lakukan(A.pindahSembunyi(G)), ampun: () => lakukan(A.ajukanAmpun(G)),
  lobi: () => lakukan(P.lobi(G)), bantu: () => lakukan(P.bantuKeluarga(G)), latihmuda: () => lakukan(P.latihMuda(G)), putuskan: k => lakukan(P.putuskan(G, k)), perintah: (k, d) => {
    if (k !== 'perang') return lakukan(O.perintahkan(G, k, d));
    const h = hub(G, pemain(G).desa, d), i = G.intel[d];
    buka(`<h2>Perang dengan ${DESA[d].nama}?</h2><p>${h.aliansi ? '<b>Kalian bersekutu.</b> Memutus aliansi dengan perang menjatuhkan reputasimu 18 poin. ' : ''}Perang berjalan minimal setahun, menguras kas tiap musim, dan bisa menewaskan keluarga serta regumu.</p><dl class="data hitung"><dt>Militer ${DESA[pemain(G).desa].nama}</dt><dd>${angka(militer(G, pemain(G).desa))}</dd><dt>Militer ${DESA[d].nama}</dt><dd>${i ? `${teksIntel(i, i.militer)}${asalIntel(i)}` : 'Tidak diketahui'}</dd></dl><div class="tombol2"><button class="kedua" data-a="tempat:dewan">Batal</button><button class="utama" data-a="perang:${d}">Nyatakan perang</button></div>`);
    tempat = 'dewan';
  }, perang: d => lakukan(O.perintahkan(G, 'perang', d)), temui: k => lakukan(O.temuiKlan(G, k)), mosi: () => lakukan(O.ajukanMosi(G)),
  tantang: () => { const h = P.tantang(G); if (h.galat) return lakukan(h); simpan(G); gambar(); lanjut('dewan'); },
  murid: () => layarMurid(), angkat: i => { const h = D.angkat(G, i); if (!h.mulai) return lakukan(h); simpan(G); gambar(); lanjut('murid'); }, didik: c => lakukan(D.didik(G, c, atrMurid)), warisjurus: j => lakukan(D.wariskanJurus(G, j)), warissifat: s => lakukan(D.wariskanSifat(G, s)),
  pusaka: () => layarPusaka(), pakai: id => { const h = K.pakai(G, id); if (h.galat) return lakukan(h); simpan(G); gambar(); layarPusaka(); }, lepaspusaka: () => { K.simpanPusaka(G); simpan(G); gambar(); layarPusaka(); },
  lacak: id => { const h = K.lacak(G, id); if (!h.mulai) return lakukan(h); simpan(G); gambar(); lanjut('pusaka'); },
  pimpin: (k, d) => lakukan(S.pimpin(G, k, d)), tanam: d => lakukan(M.tanam(G, d)), uji: d => lakukan(M.uji(G, d)), tarik: d => lakukan(M.tarik(G, d)), adu: (a, b) => lakukan(M.aduDomba(G, a, b)),
  tantangketua: () => { const h = S.tantangKetua(G); if (h.galat) return lakukan(h); simpan(G); gambar(); lanjut('sindikat'); },
  mundurketua: () => { buka('<h2>Serahkan kursi ketua?</h2><p>Jaringan mata-matamu ikut bubar, dan kas sindikat tinggal di sini. Kamu bisa menantang lagi setelah dua tahun.</p><div class="tombol2"><button class="kedua" data-a="tempat:sindikat">Batal</button><button class="utama" data-a="lepasketua">Serahkan</button></div>'); tempat = 'sindikat'; },
  lepasketua: () => lakukan({ judul: 'Kursi yang kosong', teks: 'Kamu meletakkan kuncinya di meja. Sebelum kamu sampai di pintu, kursi itu sudah ada yang menduduki.', ubah: S.turunKetua(G) }),
  kaburtanya: () => buka(`<h2>Tinggalkan ${DESA[pemain(G).desa].nama}?</h2><p>${esc(ringkasIkut(G))}</p><p>Di Lembah Tanpa Nama tidak ada tunjangan dan ujian pangkat, dan tabib dua kali lebih mahal. Kontraknya besar, tanpa potongan, dan pemburu bayaran akan mencarimu. Pasangan ikut kalau Trust-nya ${TRUST_IKUT} ke atas.</p><div class="tombol2"><button class="kedua" data-a="tempat:gang">Batal</button><button class="utama" data-a="kabur">Kabur malam ini</button></div>`),
  kabur: () => { tempat = null; const ubah = kabur(G); G.antre.unshift({ id: 'pelarian', ctx: {} }); lakukan({ judul: 'Tidak ada yang menoleh', teks: 'Kamu keluar lewat pintu belakang dengan satu tas dan tanpa pamit.', ubah }); },
  jawab: (i, id) => { tempat = id || null; langkah(jawabEvent(G, +i)); }, duel: (g, j) => langkah(jawabDuel(G, g, j)),
  musim: () => { if (pop.open) pop.close(); const dulu = lukisanLama(), berita = G.jurnal[0]; musimBerikutnya(G); jurusPakai = {}; gambar(); peralihan(dulu, berita); if (pelajaran(G)) scrollTo(0, 0); sesudahMusim(); $('.jurnal')?.scrollTo(0, 0); },
  waris: id => { lanjutPewaris(G, id); simpan(G); mode = 'desa'; tutup(); buka(`<h2>${esc(pemain(G).nama)}</h2><p>Kamu sekarang ${umurBulat(pemain(G))} tahun dan membawa nama keluarga. Beberapa orang akan menyambutmu karena itu, dan beberapa akan mencarimu karena itu juga.</p>${pemain(G).warisanTarget ? `<p>Orang masih membicarakan apa yang dicapai keluargamu: <b>${esc(pemain(G).warisanTarget)}</b>. Reputasi awalmu +${BONUS_PEWARIS}.</p>` : ''}${K.dipakai(G) ? `<div class="pusaka">${gambarPusaka(K.dipakai(G).jenis, { legenda: K.legenda(K.dipakai(G)) })}<div><b>${esc(K.dipakai(G).nama)}</b><p>Sekarang kamu yang memakainya. ${K.ketBonus(K.dipakai(G))}</p></div></div>` : K.milik(G).length ? `<p>${esc(K.milik(G).map(x => x.nama).join(', '))} menunggumu di rumah.</p>` : ''}<button class="utama" data-a="tutup">Mulai</button>`); },
  tamat: () => { akhiri(G); simpan(G); layarTamat(); },
  ulangtanya: () => buka('<h2>Mulai hidup baru?</h2><p>Permainan yang sekarang akan terhapus dari browser ini. Salin simpanannya dulu kalau masih mau dilanjutkan nanti.</p><div class="tombol2"><button class="kedua" data-a="menu">Batal</button><button class="utama" data-a="ulang">Hapus dan mulai baru</button></div>'),
  ulang: () => { hapus(); G = null; pop.close(); baru.nama = ''; layarAwal(); },
  ekspor: () => {
    const f = berkasSimpanan(), bagi = Pasang.status.terpasang || Pasang.iphone ? !!navigator.canShare?.({ files: [f] }) : false;
    buka(`<h2>Salin simpanan</h2><p>Simpan salah satu di tempat yang aman, misalnya di catatan atau kirim ke dirimu sendiri. Muat lagi lewat <b>Menu, Muat simpanan</b>.</p><div class="tombol2">${bagi ? '<button class="utama" data-a="kirimberkas">Bagikan berkas</button>' : `<a class="utama" id="unduh" download="${f.name}" href="${URL.createObjectURL(f)}">Unduh berkas</a>`}<button class="kedua" data-a="salin">Salin teks</button></div><textarea class="teks" id="eks" rows="4" readonly aria-label="Teks simpanan">${keTeks(G)}</textarea>`);
    const u = $('#unduh'); if (u) u.onclick = () => sudahDisalin();
  },
  kirimberkas: async () => { try { await navigator.share({ files: [berkasSimpanan()], title: 'Simpanan Shinobi Life Sim' }); sudahDisalin(); } catch { /* dibatalkan */ } },
  teks: () => { ingat('shinobi.teks', (ukuranKini() + 1) % 3); pasangUkuran(); const y = pop.scrollTop; bukaMenu(); pop.scrollTop = y; },
  pasang: async () => {
    if (Pasang.status.ajakan) { await Pasang.pasang(); return tutup(); }
    buka(Pasang.iphone ? '<h2>Pasang di iPhone atau iPad</h2><ol class="langkahpasang"><li><b>Salin simpananmu dulu.</b> Aplikasi di layar utama punya tempat simpan sendiri, terpisah dari Safari.</li><li>Di Safari, ketuk tombol <b>Bagikan</b>.</li><li>Pilih <b>Tambah ke Layar Utama</b>, lalu <b>Tambah</b>.</li><li>Buka game dari ikon barunya, ketuk <b>Muat simpanan</b>, lalu masukkan simpanan tadi.</li></ol><button class="utama" data-a="ekspor">Salin simpanan</button>'
      : '<h2>Pasang di layar utama</h2><ol class="langkahpasang"><li>Buka menu browser, biasanya tiga titik di pojok layar.</li><li>Pilih <b>Pasang aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li><li>Buka game dari ikon barunya.</li></ol><p class="redup">Kalau pilihannya tidak ada, buka situs ini lewat Chrome.</p><button class="kedua" data-a="menu">Kembali</button>');
  },
  salin: async () => { const t = $('#eks'), b = $('[data-a=salin]'); t.select(); try { await navigator.clipboard.writeText(t.value); b.textContent = 'Tersalin'; sudahDisalin(); } catch { b.textContent = 'Tekan Ctrl+C untuk menyalin'; } },
  impor: () => { buka(`<h2>Muat simpanan</h2><p>Pilih berkas simpanan, atau tempel teksnya.${G ? ' <b>Permainan yang sekarang akan diganti.</b>' : ''}</p><label class="kedua berkas">Pilih berkas<input type="file" id="berkas" accept=".txt,text/plain"></label><textarea class="teks" id="imp" rows="5" aria-label="Teks simpanan" placeholder="Atau tempel teksnya di sini"></textarea><button class="utama" data-a="muatteks">Muat</button>`); $('#berkas').onchange = async e => { const f = e.target.files[0]; if (f) { $('#imp').value = await f.text(); AKSI.muatteks(); } }; },
  muatteks: () => { const g = dariTeks($('#imp').value); if (!g) return lakukan({ galat: 'Ini bukan simpanan yang utuh. Pilih berkas lain atau salin ulang seluruh teksnya.' }); G = g; simpan(G); tutup(); lanjut(''); if (G.tamat) layarTamat(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [a, ...x] = b.dataset.a.split(':'); aksiKini = a; Bunyi.bangunkan(); if (DIAM.has(a)) Bunyi.efek('ketuk'); AKSI[a]?.(...x); });
// Tombol yang tidak punya bunyi hasil sendiri cukup berbunyi ketukan pelan.
const DIAM = new Set(['tempat', 'info', 'profil', 'regu', 'menu', 'panduan', 'tutup', 'lanjut', 'jurus', 'mode', 'wajah', 'arti', 'tutuparti', 'target', 'pilihtarget', 'tanpatarget', 'pusaka', 'murid', 'kisah', 'petunjuk', 'suara', 'teks', 'pasang', 'ekspor', 'impor', 'salin', 'pakai', 'lepaspusaka', 'kaburtanya', 'lewatitutor']);
pop.addEventListener('change', e => {
  if (e.target.name === 'atrmurid') atrMurid = e.target.value;
  if (e.target.name === 'rekan') G.rekanLatih = e.target.value || null;
  const f = e.target.closest('[data-misi]');
  if (f) { jurusPakai[f.dataset.misi] = e.target.value; const y = pop.scrollTop; bukaTempat('markas'); pop.scrollTop = y; pop.querySelector(`[name="${e.target.name}"]:checked`)?.focus({ preventScroll: true }); }
});

G = muat();
gambar();
if (G) { if (G.tamat) layarTamat(); else lanjut(''); }
