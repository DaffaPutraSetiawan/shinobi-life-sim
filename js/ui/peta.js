// Pemandangan desa dan peta dunia, digambar sebagai SVG bergaya cetak balok kayu.
import { DESA, DESA_UTAMA } from '../data/dunia.js';
import { orangKecil } from './adegan.js';

const T = '#1c2138';
const G = (d, isi, w = 2.6, x = '') => `<path d="${d}" fill="${isi}" stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;

const PALET = [
  { langit: ['#3f7fb8', '#8cc3dc', '#f3d9df', '#fdeee6'], jauh: '#9db9cf', tengah: '#7fa98c', tanah: '#b4cd8d', tanah2: '#9dbb78', daun: ['#f3b1c4', '#e98fab'], jalan: '#ecdcb8', gugur: '#f7c3d2', surya: '#fff4ee' },
  { langit: ['#1f6fb0', '#5fb4dc', '#bfe6ec', '#eef6e6'], jauh: '#7fb0c6', tengah: '#4f9468', tanah: '#8cbc63', tanah2: '#74a651', daun: ['#4b9b57', '#37814a'], jalan: '#ecdcae', gugur: '#f5e58a', surya: '#fffbe0' },
  { langit: ['#8a4656', '#d9785a', '#f3b678', '#fbe6bb'], jauh: '#c79d8b', tengah: '#a8834e', tanah: '#d3b262', tanah2: '#bd994b', daun: ['#dd5f31', '#e89c36'], jalan: '#f1ddb0', gugur: '#dd5f31', surya: '#d93a2f' },
  { langit: ['#4f6d94', '#8fabc6', '#cfdde8', '#f1f5f8'], jauh: '#b3c4d4', tengah: '#8ea6b4', tanah: '#edf2f5', tanah2: '#d7e1e8', daun: ['#f4f8fa', '#cfdce4'], jalan: '#cdd7dd', gugur: '#ffffff', surya: '#fff' },
];
// Lembah Tanpa Nama: tanah lebih gersang dari desa mana pun.
const LEMBAH = [['#bdb58a', '#a79f77'], ['#aab077', '#949a62'], ['#bd9b62', '#a68450'], ['#dde2e8', '#c6ced8']];
export const WARNA_LANGIT = PALET.map(m => m.langit[0]), WARNA_LAUT = '#2b6296';
export const WARNA_MUSIM = ['#d9658a', '#2f8a56', '#cf5a2a', '#4f7ea8'];

const bulatan = (x, y, s, m) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="4" cy="2" rx="30" ry="6" fill="#14243a" opacity=".2"/>${G('M-7 0Q-3-18-10-38L12-40Q3-18 7 0Z', '#5b4034')}${G('M-36-38C-48-44-46-60-32-62C-32-78-14-82-6-74C4-86 24-80 24-66C38-68 44-52 34-44C28-34 12-32 4-38C-8-28-28-28-36-38Z', m.daun[1])}<path d="M-32-48C-38-56-32-62-24-60C-24-72-10-76-2-68C6-78 20-72 18-62C8-68 0-60-4-56C-14-62-24-58-32-48Z" fill="${m.daun[0]}"/><path d="M-26-36Q-8-42 4-38Q18-44 32-46Q24-34 4-38Q-10-30-26-36Z" fill="${T}" opacity=".16"/><g fill="${m.daun[0]}"><circle cx="-14" cy="-46" r="2.6"/><circle cx="12" cy="-52" r="2.6"/><circle cx="24" cy="-54" r="2.2"/><circle cx="2" cy="-46" r="2.2"/></g></g>`;
const cemara = (x, y, s, w, salju) => `<g transform="translate(${x} ${y}) scale(${s})">${G('M-5 0V-14H5V0Z', '#4a342c', 2)}${G('M0-112L22-66H14L30-38H20L36-10Q0-2-36-10L-20-38H-30L-14-66H-22Z', w, 2.4)}<path d="M0-108L20-67H12L28-39H18L33-12Q18-7 0-7Z" fill="#0d2430" opacity=".24"/>${salju ? '<path d="M0-110L17-76Q8-70 0-78Q-8-70-17-76ZM14-66L27-43Q14-36 0-46Q-14-36-27-43L-14-66Q0-58 14-66Z" fill="#fff" opacity=".95"/>' : `<path d="M-14-68L-3-92M-20-40L-6-62M-26-14L-10-36" stroke="#fff" stroke-opacity=".22" stroke-width="2.4" stroke-linecap="round"/>`}</g>`;

// Rumah Jepang: badan kayu + atap melengkung. n = jumlah lantai.
function rumah(x, y, w, n, atap, m, musim, hias = '') {
  let g = '', yy = y, ww = w;
  for (let i = 0; i < n; i++) {
    const h = w * (i ? 0.27 : 0.36), a = ww * 0.3, e = ww * 0.68, t = yy - h, sel = ww * 0.2;
    g += `<rect x="${x - ww / 2}" y="${t}" width="${ww}" height="${h}" fill="#f6ecd6" stroke="${T}" stroke-width="2.4"/><rect x="${x + ww * 0.06}" y="${t + 2}" width="${ww * 0.44 - 2}" height="${h - 3}" fill="#c9b08a" opacity=".45"/>`;
    // Jendela kisi yang menyala hangat, dan pintu dengan tirai.
    for (const u of i ? [-0.3, 0, 0.3] : [-0.32, 0.32]) g += `<rect x="${x + ww * u - sel / 2}" y="${t + h * 0.26}" width="${sel}" height="${h * 0.5}" fill="${musim > 1 ? '#ffd98a' : '#fffaf0'}" stroke="${T}" stroke-width="1.8"/><path d="M${x + ww * u} ${t + h * 0.26}v${h * 0.5}M${x + ww * u - sel / 2} ${t + h * 0.51}h${sel}" stroke="${T}" stroke-width="1.3"/>`;
    if (!i) g += `<rect x="${x - ww * 0.12}" y="${yy - h * 0.72}" width="${ww * 0.24}" height="${h * 0.72}" fill="#33232a" stroke="${T}" stroke-width="2"/><rect x="${x - w * 0.54}" y="${y - 4}" width="${w * 1.08}" height="7" rx="2" fill="#a9a49c" stroke="${T}" stroke-width="2"/>`;
    else g += `<path d="M${x - ww * 0.56} ${yy - 2}H${x + ww * 0.56}M${x - ww * 0.56} ${yy - h * 0.2}H${x + ww * 0.56}" stroke="#7d3b2f" stroke-width="3.4"/>`;
    g += `<path d="M${x - e * 0.86} ${t + 4}H${x + e * 0.86}L${x + ww / 2} ${t + 13}H${x - ww / 2}Z" fill="${T}" opacity=".35"/>`;
    g += G(`M${x - e - 2} ${t + 4}Q${x - ww * 0.42} ${t - a * 0.1} ${x - ww * 0.26} ${t - a}H${x + ww * 0.26}Q${x + ww * 0.42} ${t - a * 0.1} ${x + e + 2} ${t + 4}L${x + e - 4} ${t + 9}Q${x} ${t + 2} ${x - e + 4} ${t + 9}Z`, atap);
    const gn = Math.round(ww / 12); let garis = '';
    for (let k = 1; k < gn; k++) { const u = k / gn * 2 - 1; garis += `M${(x + u * ww * 0.26).toFixed(1)} ${(t - a + 3).toFixed(1)}Q${(x + u * ww * 0.4).toFixed(1)} ${(t - a * 0.3).toFixed(1)} ${(x + u * e * 0.95).toFixed(1)} ${(t + 1).toFixed(1)}`; }
    g += `<path d="${garis}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/><path d="M${x} ${t - a}H${x + ww * 0.26}Q${x + ww * 0.42} ${t - a * 0.1} ${x + e} ${t + 4}Q${x + e / 2} ${t} ${x} ${t + 1}Z" fill="#0d1626" opacity=".22"/>`;
    if (musim === 3) g += `<path d="M${x - ww * 0.4} ${t - a * 0.3}Q${x - ww * 0.3} ${t - a * 0.8} ${x - ww * 0.27} ${t - a - 4}H${x + ww * 0.27}Q${x + ww * 0.3} ${t - a * 0.8} ${x + ww * 0.4} ${t - a * 0.3}Q${x + ww * 0.28} ${t - a * 0.62} ${x + ww * 0.15} ${t - a * 0.36}Q${x + ww * 0.06} ${t - a * 0.6} ${x - ww * 0.06} ${t - a * 0.34}Q${x - ww * 0.2} ${t - a * 0.64} ${x - ww * 0.4} ${t - a * 0.3}Z" fill="#fff" stroke="${T}" stroke-opacity=".35" stroke-width="1.6"/>`;
    else g += `<rect x="${x - ww * 0.29}" y="${t - a - 5}" width="${ww * 0.58}" height="7" rx="3" fill="${T}"/><path d="M${x - ww * 0.29} ${t - a - 2}l-5-8M${x + ww * 0.29} ${t - a - 2}l5-8" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`;
    yy = t - a * 0.72; ww *= 0.68;
  }
  return `<ellipse cx="${x + 8}" cy="${y + 4}" rx="${w * 0.7}" ry="${w * 0.1}" fill="#14243a" opacity=".22"/>${g}${hias}`;
}

export const ATAP = { kirimori: '#34566b', tetsugake: '#7a2f2c', kuroshio: '#2b3a63', lembah: '#4d4358' };
const TITIK = {
  markas: [455, 196], balai: [262, 262], akademi: [652, 268], klinik: [226, 420], kedai: [668, 428], gang: [392, 402], sindikat: [392, 402], gerbang: [652, 268], dewan: [652, 268], rumah: [338, 566], lapangan: [560, 566],
};
export const titikDesa = id => { const [x, y] = TITIK[id]; return [x / 9, y / 6.4]; };

// Pasar Gelap: dua gubuk gelap berhimpitan dengan satu lampion ungu di celahnya.
function gang(x, y, musim) {
  const gubuk = (dx, w, h, a) => `<rect x="${x + dx}" y="${y - h}" width="${w}" height="${h}" fill="#4b4258"/><path d="M${x + dx} ${y - h * 0.66}h${w}M${x + dx} ${y - h * 0.33}h${w}" stroke="#332c40" stroke-width="3"/><path d="M${x + dx - 9} ${y - h + 4}L${x + dx + w * a} ${y - h - 22}L${x + dx + w + 9} ${y - h + 4}Z" fill="#2a2438"/>${musim === 3 ? `<path d="M${x + dx + w * a - 20} ${y - h - 9}L${x + dx + w * a} ${y - h - 23}L${x + dx + w * a + 18} ${y - h - 9}Q${x + dx + w * a} ${y - h - 13} ${x + dx + w * a - 20} ${y - h - 9}Z" fill="#fff"/>` : ''}`;
  return `<ellipse cx="${x + 4}" cy="${y + 2}" rx="52" ry="8" fill="#14243a" opacity=".22"/><rect x="${x - 10}" y="${y - 40}" width="22" height="40" fill="#15111f"/>${gubuk(-46, 36, 38, 0.45)}${gubuk(12, 32, 46, 0.55)}<path d="M${x - 10} ${y - 36}h22" stroke="#5a3b2e" stroke-width="3"/><circle cx="${x + 1}" cy="${y - 24}" r="13" fill="#b58be0" opacity=".3"/><ellipse cx="${x + 1}" cy="${y - 25}" rx="6" ry="8" fill="#b58be0"/><path d="M${x + 30} ${y}v-13h15v13Z" fill="#7a5540"/>`;
}

// Markas Sindikat: rumah gelap dengan dua panji merah tua, lambang topeng, dan obor yang menyala siang malam.
const sindikat = (x, y, R) => `${R}<path d="M${x - 62} ${y}V${y - 92}M${x + 62} ${y}V${y - 92}" stroke="#2a2230" stroke-width="5"/><path d="M${x - 60} ${y - 90}h24v44l-12 9l-12-9ZM${x + 36} ${y - 90}h24v44l-12 9l-12-9Z" fill="#8d1f33"/><g fill="#f4ead6"><circle cx="${x - 48}" cy="${y - 66}" r="7"/><circle cx="${x + 48}" cy="${y - 66}" r="7"/></g><path d="M${x - 52} ${y - 67}h8M${x + 44} ${y - 67}h8" stroke="#2a2230" stroke-width="2.5"/>${[-24, 24].map(d => `<path d="M${x + d} ${y + 4}v-16" stroke="#3a2a2a" stroke-width="4"/><circle cx="${x + d}" cy="${y - 16}" r="10" fill="#ffb347" opacity=".35"/><path d="M${x + d} ${y - 28}q8 8 0 17q-8-9 0-17Z" fill="#ff8a2b"/>`).join('')}`;

// Reruntuhan: ngarai di kiri-kanan, tembok kastil runtuh, dan patung tanpa kepala.
function reruntuhan(salju) {
  const bata = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 26} ${y + (i % 2) * 12}h18" stroke="#6b6478" stroke-width="4"/>`).join('');
  return `<path d="M-10 320V60L60 40L120 90L150 170L210 210L230 320Z" fill="#7d6a6b"/><path d="M60 40L120 90L150 170L210 210L230 320H120L90 180Z" fill="#5e4e54"/><path d="M910 320V50L850 30L790 80L770 160L700 200L680 320Z" fill="#7d6a6b"/><path d="M850 30L910 50V320H800L830 170Z" fill="#5e4e54"/><path d="M-10 130L96 116M-10 200L130 190M780 150L910 136M716 220L910 204" stroke="#a08c88" stroke-width="5" opacity=".5"/>${salju ? '<path d="M-10 60L60 40L120 90L104 96L66 66L30 78L-10 84ZM790 80L850 30L910 50V76L856 58L812 96Z" fill="#fff"/>' : ''}
  <path d="M330 300V196H352V176H372V196H392V150L420 138V300ZM500 300V170H524V190H544V170H560L584 214V300Z" fill="#8b8396"/><path d="M392 150L420 138V300H396ZM560 170L584 214V300H562Z" fill="#665f74"/>${bata(338, 216, 2)}${bata(338, 246, 3)}${bata(506, 208, 2)}${bata(506, 240, 3)}
  <path d="M356 196q8-14 18-4M520 190q10-12 22-2" stroke="${salju ? '#fff' : '#6f8f5a'}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
}
// Gerbang perbatasan: torii batu retak dengan surat-surat permohonan.
const gerbang = (x, y) => `<ellipse cx="${x}" cy="${y + 2}" rx="74" ry="11" fill="#14243a" opacity=".2"/><path d="M${x - 50} ${y}L${x - 44} ${y - 104}H${x - 28}L${x - 32} ${y}ZM${x + 32} ${y}L${x + 28} ${y - 104}H${x + 44}L${x + 50} ${y}Z" fill="#a8443d"/><path d="M${x + 38} ${y}L${x + 37} ${y - 104}H${x + 44}L${x + 50} ${y}Z" fill="#7b2c2c"/><path d="M${x - 74} ${y - 128}Q${x} ${y - 108} ${x + 74} ${y - 128}L${x + 68} ${y - 106}Q${x} ${y - 92} ${x - 68} ${y - 106}Z" fill="#2c2536"/><rect x="${x - 54}" y="${y - 84}" width="108" height="11" fill="#a8443d"/><g fill="#fff">${[-22, -8, 6, 20].map((d, i) => `<path d="M${x + d - 4} ${y - 73}h9v${18 + (i % 2) * 8}h-9Z"/>`).join('')}</g>`;

function ciriDesa(desa, m, musim) {
  const snow = musim === 3;
  if (desa === 'lembah') return reruntuhan(snow);
  if (desa === 'tetsugake') return `<path d="M-10 300L40 120L110 96L150 40L230 60L262 150L330 190L340 320H-10Z" fill="#8f5a4a"/><path d="M110 96L150 40L230 60L262 150L330 190L340 320H190L170 180Z" fill="#6e3f38"/><path d="M20 190L170 178M0 240L185 235M190 130L262 150M180 210L336 222" stroke="#b98570" stroke-width="5" opacity=".6"/><path d="M910 310V70L850 50L790 92L760 80L700 170L640 190L610 320Z" fill="#8f5a4a"/><path d="M910 310V70L850 50L820 140L840 320Z" fill="#6e3f38"/><path d="M650 220L820 208M690 170L812 150" stroke="#b98570" stroke-width="5" opacity=".6"/>${snow ? '<path d="M110 96L150 40L230 60L246 104L200 84L160 92L132 120ZM760 80L790 92L850 50L910 70V100L850 84L800 120Z" fill="#fff"/>' : ''}<rect x="78" y="196" width="40" height="46" rx="18" fill="#2a1d22"/><path d="M96 190C84 160 118 150 100 120C92 104 112 96 108 78" stroke="#fff" stroke-width="12" fill="none" opacity=".35" stroke-linecap="round"/>`;
  if (desa === 'kuroshio') return `<rect x="-10" y="216" width="920" height="120" fill="#2b5c94"/><rect x="-10" y="216" width="920" height="26" fill="#5f95bd"/>${[[40, 262], [190, 250], [360, 266], [520, 252], [690, 268], [830, 254], [110, 290], [600, 292], [770, 296]].map(([x, y]) => `<path d="M${x} ${y}q14-14 28 0q14-14 28 0" stroke="#e9f4fa" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}<path d="M20 310C40 250 70 236 96 200C120 236 150 260 170 310Z" fill="#2d3550"/><path d="M96 200C120 236 150 260 170 310H110Z" fill="#1e2440"/><g transform="translate(590 226)"><path d="M-40 8Q0 28 44 6L34 24H-30Z" fill="#4a2f2a"/><path d="M0 8V-58M4-54Q36-30 6-4Z" fill="#f7efe0" stroke="#4a2f2a" stroke-width="3"/></g><g transform="translate(770 232) scale(.6)"><path d="M-40 8Q0 28 44 6L34 24H-30Z" fill="#4a2f2a"/><path d="M0 8V-58M4-54Q36-30 6-4Z" fill="#f7efe0" stroke="#4a2f2a" stroke-width="3"/></g>`;
  const hijau = snow ? '#5d7f86' : musim === 2 ? '#4d6b4a' : '#2d6a55';
  let t = '';
  for (let i = 0; i < 17; i++) t += cemara(i * 58 - 14, 300 + (i % 3) * 8, 1.15 + ((i * 7) % 5) * 0.14, i % 2 ? hijau : '#3f7d66', snow);
  return t;
}

// Balai Dewan: pilar merah, tangga batu, dan lambang besar di bawah atap. Menggantikan akademi di peta orang dewasa.
const dewan = (x, y, warna, R) => `${R}<g fill="#b3263a">${[-58, -34, 26, 50].map(d => `<rect x="${x + d}" y="${y - 45}" width="9" height="45"/>`).join('')}</g><circle cx="${x}" cy="${y - 62}" r="15" fill="#fff"/><circle cx="${x}" cy="${y - 62}" r="9" fill="${warna}"/><path d="M${x - 36} ${y}h72l8 8h-88ZM${x - 46} ${y + 8}h92l8 8h-108Z" fill="#b9b4ac"/><path d="M${x - 46} ${y + 8}h92v3h-92Z" fill="#8f8a83"/>`;

const campur = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
// Peta disusun berlapis: gambar diam digambar sekali, benda bergerak punya lapisan kecil sendiri yang tinggal digeser.
// Dengan begitu HP tidak perlu menggambar ulang seluruh desa tiap kali sehelai daun jatuh. "satu" untuk gambar yang disimpan.
const PETAK = 'viewBox="0 0 900 640" preserveAspectRatio="none"';
const susunan = satu => ({
  diam: isi => (satu ? isi : `<svg ${PETAK}>${isi}</svg>`),
  gerak: (kelas, x, y, w, h, isi, gaya = '') => (satu ? `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${isi}</svg>` : `<svg class="g-${kelas}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none" style="left:${(x / 9).toFixed(2)}%;top:${(y / 6.4).toFixed(2)}%;width:${(w / 9).toFixed(2)}%;height:${(h / 6.4).toFixed(2)}%;${gaya}">${isi}</svg>`),
  bungkus: isi => (satu ? `<svg ${PETAK}>${isi}</svg>` : `<div class="lukisan" aria-hidden="true">${isi}</div>`),
});
const tunda = d => `animation-delay:${d.toFixed(1)}s;`;
const rumputan = (m, musim) => `<g stroke="${campur(m.tanah2, T, musim === 3 ? 0.12 : 0.26)}" stroke-width="2.6" stroke-linecap="round" fill="none">${Array.from({ length: 34 }, (_, i) => { const x = (i * 137 + 20) % 890, y = 300 + (i * 83) % 330; return x > 400 && x < 560 ? '' : `<path d="M${x} ${y}l-4-9m4 9l1-12m-1 12l6-8"/>`; }).join('')}</g>`;
const asap = (L, x, y, t) => L.gerak('asap', x - 16, y - 60, 32, 66, `<path d="M${x} ${y}q-9-14 0-27t-2-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`, tunda(t));
const burung = (L, t) => L.gerak('burung', 0, 56, 96, 60, `<g fill="none" stroke="${T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${[[2, 0], [36, 14], [64, -4], [28, 34]].map(([x, y]) => `<path d="M${x} ${70 + y}q8-9 14 0q6-9 14 0"/>`).join('')}</g>`, tunda(t));
const kolam = m => `<ellipse cx="820" cy="562" rx="122" ry="40" fill="#4f93bb" stroke="${T}" stroke-width="2.6"/><ellipse cx="820" cy="556" rx="104" ry="28" fill="#74b3d1"/><path d="M752 552h44M806 572h60M850 548h34" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/><g stroke="${T}" stroke-width="1.8"><path d="M770 562q12-9 24 0q-12 8-24 0l-8-6v12Z" fill="#e2603c"/><path d="M838 562q11-8 22 0q-11 7-22 0l-7-5v10Z" fill="#fbf3e4"/></g><g stroke="${T}" stroke-width="1.6"><ellipse cx="876" cy="574" rx="15" ry="6" fill="#5b9a58"/><ellipse cx="742" cy="572" rx="13" ry="5" fill="#5b9a58"/><circle cx="878" cy="569" r="5" fill="${m.daun[0]}"/></g>`;
// Warga yang lalu-lalang di jalan. Sepi saat wabah dan paceklik, ramai saat turnamen.
function warga(L, liar, musim, kini, warna, t) {
  const a = [[470, 470, -36, 24, 'jalan'], [300, 338, 100, 30, 'topi'], [610, 336, -92, 27, 'jalan'], [262, 452, 120, 34, 'tua'], [600, 462, -70, 22, 'anak'], [500, 610, -44, 26, 'jalan'], [366, 604, 34, 31, 'anak']];
  const n = kini === 'wabah' ? 1 : kini === 'paceklik' ? 2 : liar ? 4 : musim === 3 ? 4 : 7;
  return a.slice(0, n).map(([x, y, dx, d, pose], i) => L.gerak('warga', x - 26, y - 52, 52, 58, `<ellipse cx="${x}" cy="${y}" rx="11" ry="3" fill="#14243a" opacity=".25"/><g transform="translate(${x} ${y}) scale(${dx < 0 ? -0.42 : 0.42} .42)">${orangKecil(liar && i % 2 ? 'topeng' : pose, i % 3 ? null : warna, i)}</g>`, `--dx:${dx};animation-duration:${d}s;${tunda(t - i * 5)}`)).join('');
}

// ---------- Kejadian besar ----------
// Kain merah di pintu, tenda tabib, dan asap dupa.
function wabah() {
  const kain = (id, w, dy = 0) => { const [x, y] = TITIK[id], h = w * 0.27, a = w * 0.13; return `<path d="M${x - a} ${y - h + dy}h${a * 2}v8h-${a * 2}Z" fill="#d11f3a"/><path d="M${x + a - 9} ${y - h + dy}h9l4 ${h * 0.72}l-7-6l-7 5Z" fill="#a8142c"/>`; };
  const tenda = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="2" rx="38" ry="6" fill="#14243a" opacity=".2"/><path d="M-34 0L-24-28H24L34 0Z" fill="#f6f2e8"/><path d="M0-28H24L34 0H8Z" fill="#cfc7b4"/><path d="M-8 0L0-24L8 0Z" fill="#4a3a35"/><circle cx="-17" cy="-13" r="5" fill="#3d8f5e"/></g>`;
  const asap = (x, y) => `<path d="M${x} ${y}q-16-26 0-50t-2-54q-6-22 8-40" stroke="#eef0ea" stroke-width="13" fill="none" stroke-linecap="round" opacity=".5"/>`;
  return `${kain('rumah', 104)}${kain('kedai', 100, 6)}${kain('klinik', 96)}${kain('balai', 84)}${tenda(318, 462, 1)}${tenda(150, 500, 0.9)}${tenda(334, 498, 0.8)}${asap(292, 380)}${asap(742, 372)}${asap(424, 520)}`;
}
// Tanah retak dan gerobak kosong.
const paceklik = () => `<g stroke="#8a6a3c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"><path d="M60 372l34 14l-8 26l30 16M94 386l30-12M116 428l-26 20"/><path d="M742 330l28 20l34-8l18 24M770 350l-10 26"/><path d="M596 480l30 12l28-10l24 18M626 492l-6 22l22 12"/><path d="M118 562l34-8l22 20l36-6M174 574l-8 26"/><path d="M764 552l28 14l36-12l30 18M792 566l-8 22M828 554l8-16"/><path d="M330 356l24 14l28-6M354 370l-6 18"/></g><g transform="translate(560 398)"><path d="M-30-18H26l-6 16H-24Z" fill="#8a5f3c"/><path d="M26-16l26-8" stroke="#5a3b2e" stroke-width="5"/><circle cx="-4" cy="0" r="11" fill="none" stroke="#4a3027" stroke-width="5"/></g>`;
// Untaian bendera, dan arena di desa tuan rumah.
function pesta(tuan) {
  const W = ['#c8243f', '#f2b632', '#2f6b57', '#fff', '#2d4d86'];
  const tali = (a, b, c) => { let g = `<path d="M${a}Q${b} ${c}" stroke="#4a3530" stroke-width="2.5" fill="none"/>`; for (let i = 1; i < 9; i++) { const t = i / 9, [x, y] = [0, 1].map(k => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]); g += `<path d="M${x - 9} ${y}h18l-9 20Z" fill="${W[i % 5]}"/>`; } return g; };
  const [x, y] = TITIK.lapangan, kerumunan = Array.from({ length: 26 }, (_, i) => { const s = Math.PI * (0.94 + i / 25 * 1.12); return `<circle cx="${x + Math.cos(s) * 122}" cy="${y - 18 + Math.sin(s) * 46}" r="9" fill="${['#e9c39b', '#3a2a2a', '#f0d3b0', '#5a3b2e'][i % 4]}"/><path d="M${x + Math.cos(s) * 122 - 11} ${y + 4 + Math.sin(s) * 46}q11-22 22 0Z" fill="${W[(i * 3) % 5]}"/>`; }).join('');
  const arena = `${kerumunan}<ellipse cx="${x}" cy="${y + 12}" rx="112" ry="34" fill="#8a5f3c"/><ellipse cx="${x}" cy="${y}" rx="112" ry="34" fill="#e8cf9c"/><ellipse cx="${x}" cy="${y}" rx="88" ry="25" fill="none" stroke="#fff" stroke-width="5"/>${DESA_UTAMA.map((d, i) => { const bx = x - 74 + i * 74; return `<path d="M${bx} ${y - 58}v-74" stroke="#3a2a2a" stroke-width="5"/><path d="M${bx + 2} ${y - 130}q18 8 34 0v40q-16 8-34 0Z" fill="${DESA[d].warna}"/><circle cx="${bx + 19}" cy="${y - 108}" r="7" fill="#fff"/>`; }).join('')}`;
  return `${tali([359, 104], [300, 200], [214, 216])}${tali([551, 104], [610, 200], [700, 222])}${tali([232, 384], [420, 470], [660, 392])}${tuan ? arena : ''}`;
}

// kini: 'wabah', 'paceklik', 'turnamen', atau 'arena' (tuan rumah turnamen)
export function pemandangan(desa, musim, dewasa = false, kini = null, satu = false) {
  const liar = desa === 'lembah', kering = kini === 'paceklik' && (musim === 3 ? { tanah: '#e6dcc4', tanah2: '#d3c4a0' } : { tanah: '#d9bf7c', tanah2: '#c5a45f', daun: ['#b08a4a', '#8f6c38'], tengah: '#b09a5e', gugur: '#a8803f' }), m = { ...warnaDasar(liar, musim), ...kering };
  return lukis(desa, musim, dewasa, kini, liar, m, susunan(satu));
}
const warnaDasar = (liar, musim) => (liar ? { ...PALET[musim], tanah: LEMBAH[musim][0], tanah2: LEMBAH[musim][1] } : PALET[musim]);
function lukis(desa, musim, dewasa, kini, liar, m, L) {
  const g = desa + musim, atap = ATAP[desa];
  const R = (id, w, n, hias) => rumah(TITIK[id][0], TITIK[id][1], w, n, atap, m, musim, hias);
  // Waktu dilanjutkan, bukan diulang, setiap kali peta digambar lagi.
  const t = -((globalThis.performance?.now() || 0) / 1000) % 600;
  const awan = (x, y, w, i) => L.gerak('kabut', x - w * 0.14, y, w * 1.14, 34, `<g fill="#fff" opacity="${musim === 3 ? 0.9 : 0.78}"><rect x="${x}" y="${y}" width="${w}" height="15" rx="7.5"/><rect x="${x + w * 0.2}" y="${y + 11}" width="${w * 0.62}" height="15" rx="7.5"/><rect x="${x - w * 0.14}" y="${y + 22}" width="${w * 0.5}" height="12" rx="6"/></g>`, tunda(t - i * 9));
  const ramai = kini === 'turnamen' || kini === 'arena', kepik = ['#c8243f', '#f2b632', '#2f6b57', '#fff'];
  const daun = i => { const x = (i * 83 + 40) % 900, y = (i * 149) % 600; return L.gerak('jatuh', x - 7, y - 5, 14, 10, `<ellipse cx="${x}" cy="${y}" rx="${musim === 3 ? 4 : 6}" ry="${musim === 3 ? 4 : 3}" fill="${ramai ? kepik[i % 4] : m.gugur}"/>`, tunda(t - i * 1.3)); };
  const [lx, ly] = TITIK.lapangan, [kx, ky] = TITIK.kedai, [cx, cy] = TITIK.klinik, [mx] = TITIK.markas;
  return L.bungkus(`${L.diam(`<defs><linearGradient id="l${g}" x2="0" y2="1">${m.langit.map((w, i) => `<stop offset="${[0, 0.34, 0.68, 0.92][i]}" stop-color="${w}"/>`).join('')}</linearGradient><linearGradient id="g${g}" x2="0" y2="1"><stop stop-color="${campur(m.jauh, T, 0.22)}"/><stop offset="1" stop-color="${campur(m.jauh, '#ffffff', 0.35)}"/></linearGradient><linearGradient id="t${g}" x2="0" y2="1"><stop stop-color="${campur(m.tanah, '#ffffff', 0.12)}"/><stop offset="1" stop-color="${m.tanah}"/></linearGradient><linearGradient id="b${g}" x2="0" y2="1"><stop stop-color="${m.tanah2}"/><stop offset="1" stop-color="${campur(m.tanah2, T, 0.14)}"/></linearGradient><pattern id="k${g}" width="180" height="30" patternUnits="userSpaceOnUse"><path d="M0 6Q45 1 90 7T180 6M0 17Q60 22 105 15T180 17M0 26Q35 22 80 27T180 26" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.4"/></pattern></defs>
  <rect width="900" height="340" fill="url(#l${g})"/><circle cx="600" cy="92" r="74" fill="${m.surya}" opacity=".2"/><circle cx="600" cy="92" r="44" fill="${m.surya}"/>
  <path d="M150 300Q270 210 330 122Q352 92 380 90Q408 92 430 122Q490 210 620 300Z" fill="url(#g${g})" stroke="${T}" stroke-opacity=".5" stroke-width="2.4"/><path d="M330 122Q352 92 380 90Q408 92 430 122L446 144L424 136L408 160L390 138L372 164L354 138L334 158L314 146Z" fill="#fff"/>
  <path d="M-10 270Q60 196 130 214T270 236T420 232T560 226T700 208T910 214V340H-10Z" fill="${campur(m.jauh, m.tengah, 0.35)}" stroke="${T}" stroke-opacity=".3" stroke-width="2"/>
  ${ciriDesa(desa, m, musim)}`)}${burung(L, t)}${awan(40, 150, 210, 0)}${awan(660, 190, 200, 1)}${awan(300, 214, 260, 2)}
  ${L.diam(`<path d="M-10 292Q200 250 420 276Q660 300 910 262V650H-10Z" fill="url(#t${g})" stroke="${T}" stroke-opacity=".45" stroke-width="2.4"/><path d="M-10 420Q220 380 470 430Q700 470 910 410V650H-10Z" fill="url(#b${g})"/>${rumputan(m, musim)}
  <path d="M440 200Q470 260 430 320Q392 380 450 440Q500 500 440 650H536Q570 500 506 430Q456 380 492 320Q520 250 474 200Z" fill="${m.jalan}" stroke="${T}" stroke-opacity=".28" stroke-width="2.2"/><path d="M262 264Q360 300 440 310L430 330Q340 320 250 280ZM652 270Q570 310 486 318L492 336Q600 326 668 284ZM226 422Q330 440 450 434L456 452Q320 462 222 436ZM668 430Q600 450 506 444L514 460Q610 470 676 444Z" fill="${m.jalan}"/>
  ${kini === 'paceklik' ? paceklik() : musim === 3 || liar ? '' : kolam(m)}
  ${bulatan(150, 330, 1.1, m)}${bulatan(770, 330, 1.2, m)}${bulatan(356, 300, 0.7, m)}${bulatan(556, 292, 0.7, m)}
  ${R('markas', 130, liar ? 1 : 2, `<path d="M${mx - 96} 200V96M${mx + 96} 200V96" stroke="#3a2a2a" stroke-width="5"/><path d="M${mx - 94} 98q16 8 30 0v52q-14 8-30 0ZM${mx + 98} 98q16 8 30 0v52q-14 8-30 0Z" fill="${DESA[desa].warna}"/><circle cx="${mx - 79}" cy="126" r="8" fill="#fff"/><circle cx="${mx + 113}" cy="126" r="8" fill="#fff"/>`)}
  ${R('balai', 84, liar ? 2 : 3)}${liar ? gerbang(...TITIK.gerbang) : dewasa ? dewan(...TITIK.dewan, DESA[desa].warna, R('dewan', 124, 2)) : R('akademi', 124, 2)}
  ${bulatan(96, 440, 1.3, m)}${R('klinik', 96, 1, `<rect x="${cx - 60}" y="${cy - 60}" width="20" height="46" fill="#fff"/><path d="M${cx - 50} ${cy - 50}q8 10 0 26q-8-16 0-26Z" fill="#3d8f5e"/>`)}
  ${R('kedai', 100, 1, `<path d="M${kx - 26} ${ky - 34}h52v16h-12v-6h-2v6h-11v-6h-2v6h-11v-6h-2v6h-12Z" fill="#c8243f"/><ellipse cx="${kx - 58}" cy="${ky - 22}" rx="9" ry="12" fill="#e2503f"/><ellipse cx="${kx + 58}" cy="${ky - 22}" rx="9" ry="12" fill="#e2503f"/><path d="M${kx - 58} ${ky - 34}v-8M${kx + 58} ${ky - 34}v-8" stroke="#3a2a2a" stroke-width="2"/>`)}
  ${liar ? sindikat(...TITIK.sindikat, rumah(...TITIK.sindikat, 84, 2, '#33283f', m, musim)) : gang(...TITIK.gang, musim)}
  ${bulatan(806, 470, 1.2, m)}${R('rumah', 104, 1)}${bulatan(236, 590, 1.2, m)}
  <ellipse cx="${lx}" cy="${ly}" rx="84" ry="26" fill="${m.jalan}" stroke="${T}" stroke-opacity=".35" stroke-width="2.2"/><g stroke="#5a3b2e" stroke-width="9" stroke-linecap="round"><path d="M${lx - 36} ${ly}v-52M${lx - 54} ${ly - 36}h36M${lx + 34} ${ly + 4}v-52M${lx + 16} ${ly - 32}h36"/></g><circle cx="${lx - 36}" cy="${ly - 58}" r="11" fill="#e8d2a2" stroke="${T}" stroke-width="2.4"/><circle cx="${lx + 34}" cy="${ly - 54}" r="11" fill="#e8d2a2" stroke="${T}" stroke-width="2.4"/>
  ${kini === 'wabah' ? wabah() : kini === 'turnamen' || kini === 'arena' ? pesta(kini === 'arena') : ''}
  ${desa === 'kirimori' ? cemara(30, 650, 2, '#1f5344', musim === 3) + cemara(880, 660, 2.2, '#1f5344', musim === 3) : bulatan(26, 650, 2.1, m) + bulatan(884, 660, 2.2, m)}
  ${kini === 'wabah' ? '<rect width="900" height="650" fill="#4c5a4a" opacity=".2"/>' : ''}
  <rect width="900" height="640" fill="url(#k${g})"/>`)}
  ${asap(L, TITIK.rumah[0] + 30, TITIK.rumah[1] - 72, t)}${asap(L, kx + 26, ky - 70, t - 2)}${warga(L, liar, musim, kini, DESA[desa].warna, t)}${Array.from({ length: 12 }, (_, i) => daun(i)).join('')}`);
}

// ---------- Mode Dunia ----------
const DUNIA = { kirimori: [258, 360], tetsugake: [470, 150], kuroshio: [664, 420], lembah: [464, 340] };
export const titikDunia = id => [DUNIA[id][0] / 9, DUNIA[id][1] / 6.4];
export const GARIS = { 'kirimori|tetsugake': [[258, 360], [300, 190], [470, 150]], 'kuroshio|tetsugake': [[470, 150], [660, 220], [664, 420]], 'kirimori|kuroshio': [[258, 360], [440, 590], [664, 420]] };
export const tengahGaris = k => { const [a, b, c] = GARIS[k]; return [0, 1].map(i => (a[i] + 2 * b[i] + c[i]) / 4 / (i ? 6.4 : 9)); };
export function petaDunia(hub, musim) {
  const L = susunan(false), m = PALET[musim], salju = musim === 3, t = -((globalThis.performance?.now() || 0) / 1000) % 600;
  const gunung = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${G('M-46 0Q-24-28-12-60Q0-74 12-60Q24-28 46 0Q0 8-46 0Z', '#a4715c', 2.6)}<path d="M4-68Q8-66 12-60Q24-28 46 0Q24 4 8 4Q14-30 4-68Z" fill="#6f463f" opacity=".75"/><path d="M-20-42L-12-60Q0-74 12-60L20-42L10-50L2-40L-8-50Z" fill="#fff" stroke="${T}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-26-16l6-12M-12-8l4-14" stroke="${T}" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>`;
  const W = { damai: '#2f7d5b', siaga: '#b9780c', perang: '#c8243f' };
  const benteng = (id, w) => rumah(DUNIA[id][0], DUNIA[id][1], w, id === 'lembah' ? 1 : 3, id === 'lembah' ? '#5b4d69' : ATAP[id], m, musim) + (id === 'lembah' ? '' : `<g transform="translate(${DUNIA[id][0] + w * 0.78} ${DUNIA[id][1]})"><path d="M0 2V-56" stroke="${T}" stroke-width="4" stroke-linecap="round"/></g>`);
  const bendera = id => { const x = DUNIA[id][0] + 58 * 0.78, y = DUNIA[id][1]; return L.gerak('kibar', x, y - 62, 46, 34, `<g transform="translate(${x} ${y})">${G('M2-55Q14-61 24-54T42-55V-34Q32-29 22-34T2-33Z', DESA[id].warna, 2.2)}<circle cx="21" cy="-44" r="5.5" fill="#fff"/></g>`, tunda(t - DUNIA[id][0] / 200)); };
  const PULAU = 'M120 300C90 200 190 150 260 110C340 40 470 30 570 60C680 80 760 170 750 250C800 300 770 360 720 350C760 400 780 470 700 520C620 570 560 520 520 550C420 610 260 590 190 510C120 460 140 380 120 300Z';
  const SUNGAI = 'M470 190C440 270 500 300 470 350C440 400 500 440 523 556';
  const kapal = (x, y, s, w, i) => L.gerak('kapal', x - 40 * s, y - 54 * s, 80 * s, 74 * s, `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-36 12q12-7 24 0t24 0t24 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>${G('M-28-6H28L20 9H-18Z', '#7a4b35', 2.6)}<path d="M0-6V-50" stroke="${T}" stroke-width="3.4"/>${G('M-20-46Q0-40 20-46V-14Q0-8-20-14Z', '#fbf3e4', 2.6)}<path d="M-19-36Q0-30 19-36M-19-25Q0-19 19-25" fill="none" stroke="${T}" stroke-opacity=".4" stroke-width="1.8"/><circle cx="0" cy="-29" r="6" fill="${w}"/></g>`, tunda(t - i * 2.3));
  const pulau = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${G('M-44 6Q-34-14-10-12Q14-24 34-8Q50 0 42 8Q0 20-44 6Z', m.tanah, 3)}${cemara(-10, 2, 0.4, '#2d6a55', salju)}${cemara(12, 4, 0.32, '#3f7d66', salju)}</g>`;
  // Api kecil dan asap di jalur dua desa yang sedang berperang.
  const perang = Object.keys(GARIS).filter(k => hub[k].status === 'perang'), titikApi = k => { const [x, y] = tengahGaris(k); return [x * 9, y * 6.4 + 50]; };
  const bentrok = k => { const [a, b] = titikApi(k); return `<g transform="translate(${a} ${b})"><circle r="26" fill="#ff8a2b" opacity=".28"/>${G('M0 14Q-20 8-12-10Q-8-4-5-6Q-8-22 4-30Q4-18 12-12Q18 6 0 14Z', '#f0592a', 2.4)}<path d="M1 11Q-8 6-3-4Q2 0 4-8Q11 5 1 11Z" fill="#ffd257"/></g>`; };
  return L.bungkus(`${L.diam(`<defs><clipPath id="pantai"><path d="${PULAU}"/></clipPath><linearGradient id="laut" x2="0" y2="1"><stop stop-color="#1f4f82"/><stop offset=".55" stop-color="#2f6f9f"/><stop offset="1" stop-color="#2a6293"/></linearGradient><pattern id="ombak" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 40A40 40 0 0 1 80 40M13 40A27 27 0 0 1 67 40M26 40A14 14 0 0 1 54 40M-40 20A40 40 0 0 1 40 20M40 20A40 40 0 0 1 120 20M-27 20A27 27 0 0 1 27 20M53 20A27 27 0 0 1 107 20" fill="none" stroke="#fff" stroke-opacity=".11" stroke-width="2"/></pattern><linearGradient id="darat" x2="0" y2="1"><stop stop-color="${campur(m.tanah, '#ffffff', 0.16)}"/><stop offset="1" stop-color="${campur(m.tanah, T, 0.06)}"/></linearGradient></defs>
  <rect width="900" height="640" fill="url(#laut)"/><rect width="900" height="640" fill="url(#ombak)"/>
  <path d="${PULAU}" fill="none" stroke="#bfe0ea" stroke-opacity=".28" stroke-width="52" stroke-linejoin="round"/><path d="${PULAU}" fill="none" stroke="#dff1f3" stroke-opacity=".4" stroke-width="28" stroke-linejoin="round"/>
  <path d="${PULAU}" fill="${campur(m.tanah, T, 0.55)}" transform="translate(0 11)"/><path d="${PULAU}" fill="url(#darat)" stroke="${T}" stroke-width="12"/>
  <g clip-path="url(#pantai)"><path d="M250 90C340 0 470 0 590 20C700 40 800 140 800 252C690 262 560 210 470 230C380 240 300 200 250 90Z" fill="${salju ? '#d4dde4' : '#cfae8d'}"/><path d="M80 300C70 210 150 170 240 160C300 220 330 300 320 380C330 460 300 540 240 580C130 540 100 380 80 300Z" fill="${salju ? '#cfdcdc' : m.tanah2}"/></g>
  <path d="${SUNGAI}" stroke="${T}" stroke-opacity=".45" stroke-width="14" fill="none"/><path d="${PULAU}" fill="none" stroke="#f6e7c2" stroke-width="7"/><path d="${SUNGAI}" stroke="#5da5cb" stroke-width="9.5" fill="none"/><path d="M468 250C446 284 494 304 468 350C446 396 490 436 512 520" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="14 18" fill="none" stroke-linecap="round"/>
  ${gunung(392, 100, 0.8)}${gunung(330, 134, 1)}${gunung(580, 134, 1.1)}${gunung(650, 194, 0.9)}${gunung(540, 200, 0.6)}
  ${[[170, 270], [205, 240], [320, 250], [230, 290], [330, 300], [196, 320], [160, 360], [190, 430], [300, 440], [240, 470], [286, 500]].map(([x, y], i) => cemara(x, y, 0.5, i % 2 ? '#2d6a55' : '#3f7d66', salju)).join('')}
  ${[[560, 320], [400, 440], [600, 470], [420, 500], [560, 510]].map(([x, y]) => bulatan(x, y, 0.5, m)).join('')}
  ${pulau(846, 180, 0.8)}${pulau(64, 520, 0.9)}
  ${Object.entries(GARIS).map(([k, [a, b, c]]) => { const s = hub[k].status; return `<path d="M${a}Q${b} ${c}" fill="none" stroke="${T}" stroke-opacity=".5" stroke-width="${s === 'perang' ? 17 : 13}" stroke-linecap="round"/><path d="M${a}Q${b} ${c}" fill="none" stroke="#fff" stroke-width="${s === 'perang' ? 13 : 9}" stroke-linecap="round"/><path d="M${a}Q${b} ${c}" fill="none" stroke="${W[s]}" stroke-width="${s === 'perang' ? 8 : 4}" stroke-dasharray="${s === 'damai' ? '2 10' : s === 'siaga' ? '14 9' : 'none'}" stroke-linecap="round"/>`; }).join('')}
  ${benteng('tetsugake', 58)}${benteng('lembah', 46)}${benteng('kirimori', 58)}${benteng('kuroshio', 58)}
  ${perang.map(bentrok).join('')}`)}
  ${kapal(790, 560, 0.9, DESA.kuroshio.warna, 0)}${kapal(76, 176, 0.7, DESA.kirimori.warna, 1)}${kapal(850, 330, 0.6, DESA.kuroshio.warna, 2)}${DESA_UTAMA.map(bendera).join('')}${perang.map(k => { const [a, b] = titikApi(k); return asap(L, a + 20, b - 24, t); }).join('')}
  ${L.gerak('kabut', 40, 40, 194, 28, '<g fill="#fff" opacity=".7"><rect x="40" y="40" width="170" height="16" rx="8"/><rect x="84" y="52" width="150" height="15" rx="7.5"/></g>', tunda(t))}${L.gerak('kabut', 650, 598, 220, 27, '<g fill="#fff" opacity=".7"><rect x="690" y="598" width="180" height="15" rx="7.5"/><rect x="650" y="610" width="120" height="14" rx="7"/></g>', tunda(t - 20))}`);
}
