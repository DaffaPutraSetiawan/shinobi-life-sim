// Potret modular: wajah dirakit dari lapisan SVG berdasarkan benih rupa, umur, klan, dan bekas luka.
import { klanDari } from '../data/dunia.js';

const KULIT = ['#f3d3b5', '#eac3a0', '#ddb08a', '#c99770', '#b07d58'];
const RAMBUT = ['#1c1a24', '#2a2022', '#3b2923', '#563828', '#1f2a3c', '#6b4a35'];
const campur = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

export function potret(o, kelas = '') {
  let b = o.rupa; const r = n => { b = (b * 16807 + 11) % 2147483647; return b % n; };
  r(7);
  const kulit = KULIT[r(5)], gaya = r(5), alis = r(3), mataW = ['#2b2430', '#3a2b20', '#24405e', '#3f5a3a', '#5a3550'][r(5)];
  const tua = Math.max(0, Math.min(1, (o.umur - 38) / 28)), ubanRata = tua;
  const rambut = campur(RAMBUT[r(6)], '#d9dde2', ubanRata), bay = campur(rambut, '#0c0c14', 0.3), gelap = campur(kulit, '#7a3f2c', 0.28);
  const klan = klanDari(o.klan).warna, anak = o.umur < 12, balita = o.umur < 6;
  const P = o.jk === 'P', dy = 0, l = anak ? 36 : P ? 32 : 34, dagu = anak ? 125 : P ? 131 : 135;
  const cy = anak ? 95 : 88, ms = balita ? 9 : anak ? 8 : P ? 5.2 : 4.4; // ukuran mata
  const belakang = [
    P ? `M80 34C40 34 38 78 40 120C42 150 36 160 34 168H126C124 160 118 150 120 120C122 78 120 34 80 34Z` : `M80 36C44 36 42 66 45 98H115C118 66 116 36 80 36Z`,
    P ? `M80 34C42 34 40 70 43 112L52 122H108L117 112C120 70 118 34 80 34Z` : `M80 33C40 34 40 70 44 104L36 116L54 110H106L124 116L116 104C120 70 120 34 80 33Z`,
    `M80 36C44 36 42 66 45 98H115C118 66 116 36 80 36ZM72 34C66 14 94 14 88 34Z`,
    P ? `M80 34C42 34 40 70 43 100H117C120 70 118 34 80 34ZM112 52C146 60 138 120 128 150C132 116 124 92 108 78Z` : `M80 33C44 33 41 66 45 96L38 92L44 108H116L122 92L115 96C119 66 116 33 80 33Z`,
    `M80 35C43 35 41 70 44 106C46 116 50 120 54 122H106C110 120 114 116 116 106C119 70 117 35 80 35Z`,
  ][gaya];
  const depan = [
    'M46 84C44 48 62 38 80 38C100 38 116 50 114 84C108 74 104 64 100 58C92 70 66 72 56 62C52 70 49 76 46 84Z',
    'M45 86C42 50 58 37 80 37C104 37 118 52 115 86L108 66L100 78L92 60L82 76L72 60L62 78L54 64Z',
    'M46 80C46 52 60 40 80 40C100 40 114 52 114 80C110 64 100 56 80 56C60 56 50 64 46 80Z',
    'M45 88C42 48 62 36 84 37C106 39 118 56 115 88C110 72 98 62 86 54C80 68 62 76 45 88Z',
    'M46 78C44 50 60 38 80 38C100 38 116 50 114 78H106L104 70H56L54 78Z',
  ][gaya];
  const mata = x => `<path d="M${x - ms - 2.5} ${cy}Q${x} ${cy - ms * 1.25} ${x + ms + 2.5} ${cy}Q${x} ${cy + ms * 0.75} ${x - ms - 2.5} ${cy}Z" fill="#fff"/><circle cx="${x}" cy="${cy - 0.6}" r="${ms * 0.72}" fill="${mataW}"/><circle cx="${x + 1.3}" cy="${cy - 2}" r="1.2" fill="#fff"/><path d="M${x - ms - 3.5} ${cy + 0.5}Q${x} ${cy - ms * 1.5} ${x + ms + 3.5} ${cy - (P ? 1.5 : 0)}" fill="none" stroke="#1d1620" stroke-width="${P || anak ? 2.4 : 2}" stroke-linecap="round"/>`;
  const tegang = o.stress > 65 && !anak, y = cy - ms - (anak ? 5 : 7);
  const alisD = (x, s) => `<path d="M${x - 9 * s} ${y + (tegang ? -2 : alis === 1 ? 2 : 0)}Q${x} ${y - 4} ${x + 9 * s} ${y + (tegang ? 4 : alis === 2 ? 3 : 1)}" fill="none" stroke="${bay}" stroke-width="${anak ? 1.8 : P ? 2 : 3.2}" stroke-linecap="round"/>`;
  const mulut = tegang ? 'M71 115Q80 111 89 115' : anak ? 'M74 113Q80 118 86 113' : o.rep > 25 ? 'M70 111Q80 119 90 111' : 'M72 113Q80 115 88 113';
  const keriput = o.umur > 46 ? `<g fill="none" stroke="${gelap}" stroke-width="1.5" stroke-linecap="round"><path d="M54 ${cy + 11}q6 3 12 1M94 ${cy + 12}q6 2 12-1M66 104q-3 6-1 11M94 104q3 6 1 11"/>${o.umur > 56 ? '<path d="M66 66q14-4 28 0M68 72q12-3 24 0"/>' : ''}</g>` : '';
  const janggut = !P && o.umur > 52 && alis ? `<path d="M62 116Q80 108 98 116L92 ${dagu + 4}Q80 ${dagu + 18} 68 ${dagu + 4}Z" fill="${rambut}"/><path d="${mulut}" fill="none" stroke="#5b2a2a" stroke-width="2"/>` : '';
  const luka = o.sifat.includes('luka') ? `<path d="M98 70L106 104M98 80l6-1M100 90l6-1" stroke="#a8413c" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : '';
  const syal = o.pangkat >= 1 && !anak ? `<path d="M46 140Q80 160 114 140L120 156Q80 178 40 156Z" fill="${klan}"/><path d="M46 140Q80 160 114 140L115 145Q80 165 45 145Z" fill="#fff" opacity=".22"/>` : '';
  return `<svg class="potret ${kelas}" viewBox="0 0 160 180" role="img" aria-label="Potret ${o.nama}">
  <rect width="160" height="180" fill="${campur(klan, '#ffffff', 0.62)}"/><circle cx="80" cy="84" r="62" fill="${campur(klan, '#ffffff', 0.4)}"/>
  <g transform="translate(0 ${dy})"><path d="${belakang}" fill="${bay}"/>
  <g transform="${anak ? 'translate(20 24) scale(.75 .85)' : ''}"><path d="M68 110H92V150H68Z" fill="${gelap}"/>
  <path d="M8 190C10 158 40 150 66 144L80 158L94 144C120 150 150 158 152 190Z" fill="#22304e"/><path d="M94 144C120 150 150 158 152 190H110Z" fill="#182340"/>
  <path d="M62 143L84 190H72L54 147ZM98 143L70 190H82L106 147Z" fill="${klan}"/></g>
  <ellipse cx="${80 - l - 1}" cy="92" rx="5" ry="8" fill="${gelap}"/><ellipse cx="${80 + l + 1}" cy="92" rx="5" ry="8" fill="${gelap}"/>
  <path d="M${80 - l} 78C${80 - l} 48 ${80 + l} 48 ${80 + l} 78C${80 + l} 104 ${80 + l * 0.72} ${dagu - 8} 80 ${dagu}C${80 - l * 0.72} ${dagu - 8} ${80 - l} 104 ${80 - l} 78Z" fill="${kulit}"/>
  <path d="M${80 + l} 78C${80 + l} 104 ${80 + l * 0.72} ${dagu - 8} 80 ${dagu}C98 ${dagu - 18} 102 100 ${72 + l} 66Z" fill="${gelap}" opacity=".35"/>
  ${mata(66)}${mata(94)}${alisD(66, 1)}<g transform="translate(160 0) scale(-1 1)">${alisD(66, 1)}</g>
  ${anak ? `<g fill="#e2736b" opacity=".35"><ellipse cx="56" cy="107" rx="7" ry="4"/><ellipse cx="104" cy="107" rx="7" ry="4"/></g>` : ''}<path d="${anak ? 'M78 106h4' : `M80 ${cy + 4}l-3 10h5`}" fill="none" stroke="${gelap}" stroke-width="1.8" stroke-linecap="round"/>
  <path d="${mulut}" fill="none" stroke="#8c3f3c" stroke-width="2.4" stroke-linecap="round"/>${keriput}${janggut}${luka}
  <path d="${depan}" fill="${rambut}"/>${syal}</g></svg>`;
}
