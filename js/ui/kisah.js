// Halaman Kisah Keluarga dan versi gambarnya (PNG) untuk disimpan atau dibagikan.
import { ERA } from '../data/era.js';
import { ISTILAH } from '../data/dunia.js';
import { potret } from './potret.js';
import { gambarPusaka } from './pusaka.js';
import { pemandangan, WARNA_LANGIT } from './peta.js';
import { ketWarisan } from '../mesin/cerita.js';
import { barisKisah, julukanKeluarga, angkaKisah, akhirHidup, namaDesa } from '../mesin/kisah.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wajah = s => potret({ ...s.o, umur: Math.min(s.o.umur, s.umur), nama: esc(s.nama) }, '', { jabatan: { [ISTILAH.pemimpin]: 'okashira', 'Kepala Klan': 'kepala', 'Ketua Sindikat': 'ketua' }[s.sebutan] || null });
const keluarga = s => [s.pasangan && `Menikah dengan ${s.pasangan}`, s.anak?.length && `Anak: ${s.anak.join(', ')}`].filter(Boolean).join('. ');

export function htmlKisah(G) {
  const a = barisKisah(G);
  return `<div class="buku"><p class="julukan">${julukanKeluarga(G, a)}</p><p>Keluarga ${esc(a[0].nama)} dari ${namaDesa(a[0])}, ${ERA[G.era].nama}.</p><dl class="angka">${angkaKisah(G, a).map(([n, t]) => `<div><dt>${t}</dt><dd>${n.toLocaleString('id')}</dd></div>`).join('')}</dl>${G.cerita?.warisan ? `<p class="capaian">Warisan keluarga: ${esc(G.cerita.warisan.nama)}. ${ketWarisan(G.cerita.warisan)}.</p>` : ''}</div>
  <ol class="pohon">${a.map(s => `<li class="${s.kini ? 'kini' : ''}"><div class="muka">${wajah(s)}</div><div><h3>${esc(s.nama)}</h3><p><b>${esc(s.sebutan)}</b>${s.lahir != null ? `, lahir tahun ${s.lahir}` : ''}</p><p class="redup">${esc(akhirHidup(s))}.${keluarga(s) ? ` ${esc(keluarga(s))}.` : ''}</p>
    ${s.capaian?.length ? `<p class="capaian">Target tercapai: ${s.capaian.map(t => esc(t)).join(', ')}</p>` : ''}
    ${s.kisah.length ? `<ul>${s.kisah.map(k => `<li><small>${k.u} tahun</small>${esc(k.teks)}</li>`).join('')}</ul>` : '<p class="redup">Kisah hidupnya belum tercatat. Catatan dimulai sejak versi 0.5.</p>'}
    ${s.benda ? `<p class="benda-kisah">${gambarPusaka(s.benda.jenis, { legenda: s.benda.legenda })}<span>${esc(s.benda.nama)}</span></p>` : ''}</div></li>`).join('')}</ol>`;
}

// ---------- Gambar ----------
const muatSvg = (svg, w, h) => new Promise((ok, gagal) => {
  const i = new Image();
  i.onload = () => ok(i); i.onerror = gagal;
  i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/^\s*<svg /, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `));
});
const L = 1080, TEPI = 72, MAKS_GEN = 8, MAKS_MOMEN = 5;
const JUDUL = '"Potta One", sans-serif', ISI = '"Zen Kaku", sans-serif';

export async function gambarKisah(G) {
  await Promise.all([document.fonts.load(`40px ${JUDUL}`), document.fonts.load(`400 28px ${ISI}`), document.fonts.load(`700 28px ${ISI}`), document.fonts.load(`900 28px ${ISI}`)]);
  const semua = barisKisah(G), lewat = Math.max(0, semua.length - MAKS_GEN);
  // Kalau terlalu panjang: leluhur pertama dan generasi-generasi terakhir.
  const a = lewat ? [semua[0], ...semua.slice(-(MAKS_GEN - 1))] : semua;
  const desa = semua[0].desa in { kirimori: 1, tetsugake: 1, kuroshio: 1 } ? semua[0].desa : 'kirimori', musim = G.musim;
  const latar = await muatSvg(pemandangan(desa, musim, true, null, true), 1080, 768);
  const muka = await Promise.all(a.map(s => muatSvg(wajah(s), 320, 336)));
  const benda = await Promise.all(a.map(s => (s.benda ? muatSvg(gambarPusaka(s.benda.jenis, { legenda: s.benda.legenda }), 128, 128) : null)));
  const kanvas = document.createElement('canvas'); let c = kanvas.getContext('2d');
  const tulis = (t, x, y, lebar, font, warna, tinggi, gambar) => {
    c.font = font; c.fillStyle = warna;
    let baris = '';
    for (const k of String(t).split(' ')) { const coba = baris ? `${baris} ${k}` : k; if (baris && c.measureText(coba).width > lebar) { if (gambar) c.fillText(baris, x, y); y += tinggi; baris = k; } else baris = coba; }
    if (gambar) c.fillText(baris, x, y);
    return y + tinggi;
  };
  // Dijalankan dua kali: pertama untuk mengukur tinggi, kedua untuk menggambar.
  const susun = g => {
    const puncak = 560;
    if (g) {
      c.fillStyle = '#fff'; c.fillRect(0, 0, L, kanvas.height);
      c.fillStyle = WARNA_LANGIT[musim]; c.fillRect(0, 0, L, puncak);
      c.save(); c.beginPath(); c.rect(0, 0, L, puncak); c.clip(); c.drawImage(latar, 0, -60, L, 768);
      const gr = c.createLinearGradient(0, 130, 0, puncak); gr.addColorStop(0, '#152a4e00'); gr.addColorStop(0.75, '#152a4eee'); gr.addColorStop(1, '#152a4e'); c.fillStyle = gr; c.fillRect(0, 0, L, puncak); c.restore();
    }
    const j = julukanKeluarga(G, semua);
    c.font = `76px ${JUDUL}`;
    const dua = c.measureText(j).width > L - TEPI * 2;
    tulis(j, TEPI, dua ? 350 : 436, L - TEPI * 2, `76px ${JUDUL}`, '#fff', 86, g);
    tulis(`Keluarga ${semua[0].nama} dari ${namaDesa(semua[0])}, ${ERA[G.era].nama}`, TEPI, 502, L - TEPI * 2, `400 32px ${ISI}`, '#dbe5f2', 40, g);
    if (g) { c.fillStyle = '#152a4e'; c.fillRect(0, puncak, L, 150); }
    angkaKisah(G, semua).forEach(([n, t], i) => { const x = TEPI + i * 240; if (!g) return; c.fillStyle = '#fff'; c.font = `60px ${JUDUL}`; c.fillText(n.toLocaleString('id'), x, puncak + 64); c.fillStyle = '#b9c9de'; c.font = `400 28px ${ISI}`; c.fillText(t, x, puncak + 106); });
    let y = puncak + 150 + 70;
    const garis = [];
    a.forEach((s, i) => {
      if (i === 1 && lewat) { y = tulis(`${lewat} generasi berikutnya ada di dalam game`, 340, y + 14, 660, `400 28px ${ISI}`, '#54627a', 40, g) + 40; }
      const atas = y, x = 340, lebar = L - x - TEPI;
      if (g) { c.save(); c.beginPath(); if (c.roundRect) c.roundRect(TEPI, atas, 210, 220, 8); else c.rect(TEPI, atas, 210, 220); c.clip(); c.drawImage(muka[i], TEPI, atas, 210, 220); c.restore(); }
      let t = tulis(s.nama, x, atas + 44, lebar, `48px ${JUDUL}`, '#16213a', 54, g);
      t = tulis(`${s.sebutan}${s.lahir != null ? `, lahir tahun ${s.lahir}` : ''}`, x, t - 4, lebar, `900 30px ${ISI}`, '#1f3a68', 40, g);
      t = tulis(`${akhirHidup(s)}.`, x, t, lebar, `400 28px ${ISI}`, '#54627a', 38, g) + 14;
      if (s.capaian?.length) t = tulis(`Target tercapai: ${s.capaian.join(', ')}`, x, t - 8, lebar, `700 28px ${ISI}`, '#2f7d5b', 38, g) + 10;
      const m = s.kisah.filter(k => !k.teks.startsWith('Mencapai target')).slice().sort((p, q) => q.b - p.b).slice(0, MAKS_MOMEN).sort((p, q) => p.n - q.n);
      for (const k of m) { if (g) { c.fillStyle = '#54627a'; c.font = `400 26px ${ISI}`; c.fillText(`${k.u} th`, x, t); } t = tulis(k.teks, x + 88, t, lebar - 88, `400 29px ${ISI}`, '#16213a', 39, g) + 5; }
      if (s.benda) { if (g) c.drawImage(benda[i], x, t - 16, 64, 64); t = tulis(s.benda.nama, x + 82, t + 26, lebar - 82, `700 28px ${ISI}`, '#16213a', 38, g) + 14; }
      const bawah = Math.max(t, atas + 236);
      garis.push([atas + 220, bawah + 56]);
      y = bawah + 56;
    });
    if (g) { c.fillStyle = '#c8243f'; garis.slice(0, -1).forEach(([p, q]) => c.fillRect(TEPI + 101, p, 8, q - p)); c.fillStyle = '#152a4e'; c.fillRect(0, y, L, 96); c.fillStyle = '#fff'; c.font = `34px ${JUDUL}`; c.fillText('Shinobi Life Sim', TEPI, y + 60); c.fillStyle = '#b9c9de'; c.font = `400 24px ${ISI}`; c.textAlign = 'right'; c.fillText('daffaputrasetiawan.github.io/shinobi-life-sim', L - TEPI, y + 58); c.textAlign = 'left'; }
    return y + 96;
  };
  kanvas.width = L; kanvas.height = 10; c = kanvas.getContext('2d');
  const tinggi = susun(false);
  kanvas.height = Math.ceil(tinggi); c = kanvas.getContext('2d');
  susun(true);
  return kanvas;
}
