// Potret modular bergaya cetak balok kayu: garis tinta, corak kain klan, dan pakaian menurut pangkat.
// Wajah dirakit dari benih rupa, jadi orang yang sama selalu punya wajah yang sama.
import { klanDari } from '../data/dunia.js';

const T = '#1c2138';
const KULIT = ['#f6d8bb', '#ecc6a3', '#dfb28b', '#c99770', '#ad7a55'];
const RAMBUT = ['#1f1d2b', '#2d2326', '#432c25', '#623d2a', '#22314a', '#7a5238'];
const MATA = ['#4a3b52', '#6b4a2f', '#2f6796', '#4f7a48', '#7d4a78'];
const campur = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const G = (d, isi, w = 2.2, x = '') => `<path d="${d}" fill="${isi}" stroke="${T}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
let urut = 0;

// Corak kain tiap klan, satu ubin yang diulang.
const CORAK = {
  akar: [24, 42, 'M12 0V42M0 7L24 35M24 7L0 35M0 21H24'], bayang: [14, 14, 'M0 14L14 0M-4 4L4-4M10 18L18 10'], daun: [26, 26, 'M13 3Q22 10 13 23Q4 10 13 3ZM13 7V20'],
  bara: [24, 21, 'M0 21L12 0L24 21Z'], batu: [36, 21, 'M0 10.5H6L12 0H24L30 10.5H36M6 10.5L12 21H24L30 10.5'], bumi: [24, 24, 'M0 0H12V12H0ZM12 12H24V24H12Z'],
  cermin: [28, 28, 'M14 0A14 14 0 0 1 14 28A14 14 0 0 1 14 0M0-14A14 14 0 0 1 0 14A14 14 0 0 1 0-14M28-14A14 14 0 0 0 28 14M0 14A14 14 0 0 1 0 42M28 14A14 14 0 0 0 28 42'],
  arus: [32, 16, 'M0 16A16 16 0 0 1 32 16M5 16A11 11 0 0 1 27 16M10 16A6 6 0 0 1 22 16M-16 8A16 16 0 0 1 16 8M16 8A16 16 0 0 1 48 8'], elang: [24, 32, 'M0 8L12 0V24L0 32ZM12 0L24 8V32L12 24Z'],
  warga: [20, 20, 'M0 10H20M10 0V20'],
};
const PENUH = new Set(['bara', 'bumi', 'elang']);

export function potret(o, kelas = '', { jabatan = null } = {}) {
  let b = o.rupa; const r = n => { b = (b * 16807 + 11) % 2147483647; return b % n; };
  r(7);
  const kulit = KULIT[r(5)], gaya = r(5), alis = r(3), iris = MATA[r(5)];
  const tua = Math.max(0, Math.min(1, (o.umur - 38) / 28)), warna = RAMBUT[r(6)];
  const rambut = campur(warna, '#dfe3e8', tua), bay = campur(rambut, '#10121f', 0.34), kilau = campur(rambut, '#ffffff', 0.2);
  const hias = r(5), bintik = r(6) === 0, kumis = r(4), klan = klanDari(o.klan).warna, anak = o.umur < 12, balita = o.umur < 6, P = o.jk === 'P', id = `p${++urut}`;
  const bayang = campur(kulit, '#8a4a3a', 0.3), pipi = campur(kulit, '#e2604f', 0.4), liar = o.desa === 'lembah' || !!o.buron, sifat = o.sifat || [];
  const l = anak ? 36 : P ? 31.5 : 34, dagu = anak ? 125 : P ? 130 : 136, cy = anak ? 96 : 89, ms = balita ? 9.4 : anak ? 8.6 : P ? 6.6 : 5.6;
  const lelah = o.stress > 65 && !anak, senang = !lelah && (anak || o.rep > 25), [cw, ch, cd] = CORAK[o.klan] || CORAK.warga;

  // ---------- Rambut ----------
  const belakang = [
    P ? 'M80 32C38 32 36 78 38 120C40 150 32 164 30 176H130C128 164 120 150 122 120C124 78 122 32 80 32Z' : 'M80 34C42 34 40 66 43 100H117C120 66 118 34 80 34Z',
    P ? 'M80 32C40 32 38 70 41 112L38 130L54 122H106L122 130L119 112C122 70 120 32 80 32Z' : 'M80 31C38 32 38 70 42 102L30 118L50 112L46 124L62 114H98L114 124L110 112L130 118L118 102C122 70 122 32 80 31Z',
    'M80 34C42 34 40 66 43 98H117C120 66 118 34 80 34ZM68 32C60 10 100 10 92 32Z',
    P ? 'M80 32C40 32 38 70 41 100H119C122 70 120 32 80 32ZM110 48C150 54 144 122 132 158C126 146 134 118 124 96C120 84 112 78 104 74Z' : 'M80 31C42 31 38 66 42 96L30 90L38 108L34 112H50H110H126L122 108L130 90L118 96C122 66 118 31 80 31Z',
    'M80 33C41 33 38 70 41 106C42 120 47 126 52 128H108C113 126 118 120 119 106C122 70 119 33 80 33Z',
  ][gaya];
  const depan = [
    'M45 86C42 46 60 36 80 36C102 36 118 48 115 86C110 76 105 64 100 57C96 64 92 67 88 68C90 63 91 59 91 56C82 66 68 70 56 62C52 70 48 78 45 86Z',
    'M44 88C40 48 57 35 80 35C105 35 120 50 116 88L109 66L101 80L93 60L83 78L73 60L63 80L54 64Z',
    'M45 82C44 50 60 38 80 38C100 38 116 50 115 82C111 64 100 55 80 55C60 55 49 64 45 82Z',
    'M44 90C40 46 62 34 84 35C108 37 120 54 116 90C111 72 99 61 87 53C82 66 74 74 62 77C66 72 69 67 70 62C62 72 50 78 44 90Z',
    'M45 80C42 48 60 36 80 36C100 36 118 48 115 80H107L104 71L98 76L92 70L86 76L80 70L74 76L68 70L62 76L56 71L53 80Z',
  ][gaya];
  const helai = `<g fill="none" stroke="${kilau}" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M58 52Q68 42 82 41M94 43Q106 50 110 64"/></g><g fill="none" stroke="${bay}" stroke-width="1.5" stroke-linecap="round" opacity=".7"><path d="M80 38Q74 46 72 56M92 40Q96 48 97 56M64 43Q57 52 54 62"/></g>`;
  const pita = P && !liar ? [`<g transform="translate(112 58)">${G('M0 0L14-12L18-4L6 4L16 10L10 18L-1 4Z', klan, 1.8)}<circle r="4" fill="#f4d469" stroke="${T}" stroke-width="1.6"/></g>`, `<path d="M46 74Q80 44 114 74" stroke="${klan}" stroke-width="5" fill="none"/><path d="M46 74Q80 44 114 74" stroke="${T}" stroke-width="1" fill="none" transform="translate(0 -3)"/>`, `<g transform="translate(50 56)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-6" rx="4" ry="6" transform="rotate(${a})" fill="#fbe3ea" stroke="${T}" stroke-width="1.2"/>`).join('')}<circle r="3" fill="#f4b942"/></g>`, '', ''][hias] : '';
  const ikat = !P && hias === 1 && !anak && o.umur < 50 ? `${G('M45 72Q80 56 115 72L115 81Q80 65 45 81Z', klan, 1.8)}${G('M115 74Q128 74 134 84Q126 84 128 92Q120 84 114 81Z', klan, 1.8)}` : '';

  // ---------- Wajah ----------
  const mata = (x, s) => `<g transform="translate(${x} ${cy}) scale(${s} 1)"><path d="M${-ms - (anak ? 1 : 2.6)} 1Q${-ms * 0.2} ${-ms * 1.35} ${ms + 3} ${P ? -2 : -0.5}Q${ms * 0.6} ${ms * 0.85} ${-ms * 0.4} ${ms * 0.8}Q${-ms * 1.1} ${ms * 0.6} ${-ms - (anak ? 1 : 2.6)} 1Z" fill="#fffdf8"/><ellipse cx="0" cy="-.4" rx="${ms * 0.66}" ry="${ms * 0.8}" fill="${iris}"/><ellipse cx="0" cy="-1.4" rx="${ms * 0.62}" ry="${ms * 0.5}" fill="${campur(iris, '#0c0d18', 0.55)}"/><circle cx="0" cy="-.2" r="${ms * 0.32}" fill="#10121f"/><circle cx="${ms * 0.26 * s}" cy="${-ms * 0.36}" r="${ms * 0.2}" fill="#fff"/>
  <path d="M${-ms - (anak ? 0.6 : 2.6)} ${anak ? 0 : 1.2}Q${-ms * 0.3} ${-ms * 1.6} ${ms + 3.6} ${P ? -2.6 : -0.6}" fill="none" stroke="${T}" stroke-width="${anak ? 2.8 : P ? 3 : 2.6}" stroke-linecap="round"/>${P && !anak ? `<path d="M${ms + 3} -2.4l4-3M${ms + 1.4} -3.6l2.6-3.6" stroke="${T}" stroke-width="1.6" stroke-linecap="round"/>` : ''}<path d="M${-ms * 0.5} ${ms * 0.95}Q${ms * 0.3} ${ms * 1.1} ${ms * 0.9} ${ms * 0.5}" fill="none" stroke="${bayang}" stroke-width="1.3" stroke-linecap="round"/>${lelah || o.umur > 50 ? `<path d="M${-ms * 0.7} ${ms * 1.5}Q${ms * 0.2} ${ms * 1.9} ${ms} ${ms * 1.2}" fill="none" stroke="${bayang}" stroke-width="1.6" stroke-linecap="round"/>` : ''}</g>`;
  const ay = cy - ms - (anak ? 7 : 8.5), lekuk = lelah ? [-1, 5] : [[1, 0], [3.4, 0.6], [-1, 1.6]][alis];
  const alisD = s => `<g transform="translate(${s > 0 ? (anak ? 97 : 95) : anak ? 63 : 65} ${ay}) scale(${s} 1)"><path d="M${-9} ${lekuk[1]}Q0 ${-5 + lekuk[0]} 10 ${lekuk[0] - 1}Q1 ${-1 + lekuk[0]} -9 ${lekuk[1] + (anak ? 1.6 : P ? 2 : 3.6)}Z" fill="${bay}" stroke="${bay}" stroke-width="1.2" stroke-linejoin="round"/></g>`;
  const mulut = lelah ? 'M72 116Q80 112 88 116' : senang ? 'M70 112Q80 121 90 112' : 'M72 114Q80 117 88 113.5';
  const bibir = P && !anak ? `<path d="M73 113.5Q77 110.5 80 112.5Q83 110.5 87 113.5Q80 121 73 113.5Z" fill="#c4544f" opacity=".85"/>` : '';
  const keriput = o.umur > 44 ? `<g fill="none" stroke="${bayang}" stroke-width="1.7" stroke-linecap="round"><path d="M65 103q-4 7-2 13M95 103q4 7 2 13"/>${o.umur > 54 ? `<path d="M64 65q16-5 32 0M68 71.5q12-3.5 24 0M${80 - l + 3} ${cy + 1}l5 2M${80 - l + 3} ${cy + 6}l5-1M${80 + l - 3} ${cy + 1}l-5 2M${80 + l - 3} ${cy + 6}l-5-1"/>` : ''}</g>` : '';
  const jenggot = P || anak ? '' : o.umur > 50 && alis ? G(`M58 108Q62 122 72 121Q80 115 88 121Q98 122 102 108Q103 ${dagu} 92 ${dagu + 8}Q80 ${dagu + 24} 68 ${dagu + 8}Q57 ${dagu} 58 108Z`, rambut, 1.8) + `<path d="M74 ${dagu}q2 8 5 13M86 ${dagu}q-2 8-4 12" stroke="${bay}" stroke-width="1.5" fill="none"/>`
    : o.umur > 28 && kumis === 0 ? G('M68 110Q74 104 80 108Q86 104 92 110Q86 111 80 110Q74 111 68 110Z', rambut, 1.2) : o.umur > 24 && kumis === 1 ? `<path d="M56 108Q60 ${dagu - 2} 80 ${dagu}Q100 ${dagu - 2} 104 108Q98 120 80 122Q62 120 56 108Z" fill="${warna}" opacity=".2"/>` : '';
  const luka = `${sifat.includes('luka') ? '<path d="M98 72L107 106M97 83l8-2M101 95l8-2" stroke="#a8413c" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : ''}${sifat.includes('retak') ? '<path d="M52 98l6 5-3 5 7 5M55 103l-5 4" stroke="#4fb3d9" stroke-width="2" fill="none" stroke-linecap="round"/>' : ''}${sifat.includes('veteran') && !sifat.includes('luka') ? '<g transform="rotate(-14 100 106)"><rect x="92" y="102" width="17" height="8" rx="2" fill="#f7efe0" stroke="' + T + '" stroke-width="1.4"/><path d="M98 102v8M103 102v8" stroke="#cdbf9f" stroke-width="1.4"/></g>' : ''}`;
  const perban = o.vit != null && o.vit < 30 && !anak ? `${G('M45 70Q80 52 115 70L114 80Q80 62 46 80Z', '#f7efe0', 1.8)}<path d="M52 74L70 62M74 68L94 62" stroke="#cdbf9f" stroke-width="1.8"/>` : '';

  // ---------- Pakaian ----------
  const nila = '#2b3a63', nila2 = '#1f2b4c', kerah = w => `${G('M60 142L84 186H70L51 148Z', w, 1.8)}${G('M100 142L74 186H90L109 148Z', w, 1.8)}`, bahu = (a, c) => `${G('M4 190C6 160 36 150 64 142L80 158L96 142C124 150 154 160 156 190Z', a)}<path d="M96 142C124 150 154 160 156 190H112Z" fill="${c}"/>`;
  const mon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="8" fill="#fff"/><circle r="5" fill="${klan}"/><circle r="1.8" fill="#fff"/></g>`;
  const syal = `${G('M44 138Q80 160 116 138L124 156Q80 182 36 156Z', klan)}<path d="M46 142Q80 163 114 142" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/><path d="M58 153q8 8 18 10M102 153q-6 6-12 8" fill="none" stroke="${T}" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>`;
  const baju = jabatan === 'okashira' ? `${bahu('#f4ecd8', '#ddcfae')}${G('M4 190C6 160 34 151 58 144L70 190Z', klan)}${G('M156 190C154 160 126 151 102 144L90 190Z', campur(klan, T, 0.2))}<path d="M58 144L70 190M102 144L90 190" stroke="#e6b93f" stroke-width="4"/>${mon(34, 172)}${mon(126, 172)}${G('M62 142L80 166L98 142L92 138H68Z', '#fff', 1.8)}`
    : jabatan === 'ketua' ? `${bahu('#2a1c2a', '#1b111d')}${G('M40 146Q80 176 120 146L132 160Q80 196 28 160Z', '#8d1f33')}<path d="M36 156Q80 188 124 156" fill="none" stroke="#e6b93f" stroke-width="2.4"/>`
    : jabatan === 'kepala' ? `${bahu(campur(klan, T, 0.35), campur(klan, T, 0.55))}${kerah('#fff')}${mon(32, 170)}${mon(128, 170)}`
    : liar && !anak ? `${bahu('#6b5548', '#523f37')}${G('M30 152Q80 184 130 150L142 166L128 172L132 184L112 178L100 188L84 180L68 188L56 178L38 184L40 172L22 168Z', '#8a6f5a')}<path d="M52 166q14 8 24 8M112 164q-10 7-18 9" stroke="${T}" stroke-opacity=".5" stroke-width="1.8" fill="none"/>`
    : anak ? `${bahu(campur(klan, '#ffffff', 0.18), klan)}${kerah('#fdf6e3')}`
    : o.pangkat >= 3 ? `${bahu(nila, nila2)}${[[-1, 30], [1, 130]].map(([s, x]) => `<g transform="translate(${x} 160) scale(${s} 1)">${G('M-16-6Q0-16 20-4L28 32H-14Z', campur(klan, T, 0.12))}<path d="M-14 6Q4-4 22 8M-13 16Q4 6 24 19M-12 26Q6 16 26 30" stroke="${T}" stroke-width="1.8" fill="none"/><path d="M-6 2v24M6-2v26M16 2v26" stroke="#f4d469" stroke-width="1.8" stroke-dasharray="3 4"/></g>`).join('')}${syal}`
    : o.pangkat === 2 ? `${bahu(nila, nila2)}${G('M36 150L62 144L72 190H26Z', '#58705f')}${G('M124 150L98 144L88 190H134Z', '#465b4d')}<path d="M40 160L66 154M38 172L69 166M120 160L94 154M122 172L91 166" stroke="${T}" stroke-opacity=".55" stroke-width="1.8"/>${G('M104 168h16v13h-16Z', '#58705f', 1.6)}${syal}`
    : o.pangkat === 1 ? `${bahu(nila, nila2)}${syal}` : `${bahu('#7d6a55', '#64543f')}${kerah('#e9ddbf')}`;
  const topengS = jabatan === 'ketua' ? `<g transform="translate(120 60) rotate(28) scale(.62)">${G('M-18-24Q0-32 18-24Q22 4 0 18Q-22 4-18-24Z', '#fbf6ea', 3)}<path d="M-11-11l9 4M11-11l-9 4" stroke="#c8332f" stroke-width="4" stroke-linecap="round"/></g>` : '';
  const surya = jabatan === 'okashira' ? `<g fill="${campur(klan, '#ffffff', 0.55)}">${Array.from({ length: 16 }, (_, i) => `<path d="M80 84L${80 + 130 * Math.cos((i - 0.24) * Math.PI / 8)} ${84 + 130 * Math.sin((i - 0.24) * Math.PI / 8)}L${80 + 130 * Math.cos((i + 0.24) * Math.PI / 8)} ${84 + 130 * Math.sin((i + 0.24) * Math.PI / 8)}Z"/>`).join('')}</g>` : '';

  return `<svg class="potret ${kelas}" viewBox="0 0 160 180" role="img" aria-label="Potret ${o.nama}">
  <defs><pattern id="${id}" width="${cw}" height="${ch}" patternUnits="userSpaceOnUse"><path d="${cd}" fill="${PENUH.has(o.klan) ? campur(klan, '#ffffff', 0.5) : 'none'}" stroke="${campur(klan, '#ffffff', 0.42)}" stroke-width="${PENUH.has(o.klan) ? 0 : 1.6}"/></pattern><linearGradient id="${id}b" x2="0" y2="1"><stop stop-color="${campur(klan, '#ffffff', liar ? 0.35 : 0.5)}"/><stop offset="1" stop-color="${campur(klan, '#ffffff', 0.78)}"/></linearGradient><clipPath id="${id}c"><rect width="160" height="180"/></clipPath></defs>
  <g clip-path="url(#${id}c)"><rect width="160" height="180" fill="url(#${id}b)"/>${surya || `<rect width="160" height="180" fill="url(#${id})" opacity=".75"/>`}<circle cx="80" cy="82" r="60" fill="${campur(klan, '#ffffff', liar ? 0.6 : 0.86)}"/>
  ${G(belakang, bay)}
  <g transform="${anak ? 'translate(18 26) scale(.78 .86)' : ''}">${G(`M67 108V146Q80 160 93 146V108Z`, kulit, 2)}<path d="M67 ${anak ? 116 : 126}Q82 ${anak ? 132 : 142} 93 ${anak ? 118 : 128}V146Q80 160 67 146Z" fill="${bayang}" opacity=".75"/>${baju}</g>
  ${[-1, 1].map(s => `<g transform="translate(${80 + s * (l + 1)} 93) scale(${s} 1)">${G('M-3-9Q7-12 7-1Q6 9-3 9Z', kulit, 2)}<path d="M1-4Q4-3 2 3" fill="none" stroke="${bayang}" stroke-width="1.5"/></g>`).join('')}
  ${G(`M${80 - l} 76C${80 - l} 46 ${80 + l} 46 ${80 + l} 76C${80 + l} 103 ${80 + l * 0.74} ${dagu - 8} 80 ${dagu}C${80 - l * 0.74} ${dagu - 8} ${80 - l} 103 ${80 - l} 76Z`, kulit)}
  <path d="M${80 + l - 1} 74C${80 + l} 103 ${80 + l * 0.72} ${dagu - 9} 81 ${dagu - 1}C96 ${dagu - 16} 104 104 ${80 + l - 9} 70Z" fill="${bayang}" opacity=".42"/><path d="M${80 - l + 1} 76Q80 ${gaya === 2 ? 58 : 70} ${80 + l - 1} 76L${80 + l - 2} 70Q80 46 ${80 - l + 2} 70Z" fill="${bayang}" opacity=".5"/>
  ${anak || (P && o.umur < 40) ? `<g fill="${pipi}" opacity=".5"><ellipse cx="57" cy="${cy + 13}" rx="8" ry="4.6"/><ellipse cx="103" cy="${cy + 13}" rx="8" ry="4.6"/></g>` : ''}${bintik ? `<g fill="${bayang}">${[[54, 11], [59, 14], [64, 11], [96, 11], [101, 14], [106, 11]].map(([x, y]) => `<circle cx="${x}" cy="${cy + y}" r="1.2"/>`).join('')}</g>` : ''}
  ${mata(anak ? 62.5 : 65, -1)}${mata(anak ? 97.5 : 95, 1)}${alisD(-1)}${alisD(1)}
  ${anak ? `<path d="M78 ${cy + 11}q2 2 4 0" fill="none" stroke="${bayang}" stroke-width="2" stroke-linecap="round"/>` : `<path d="M82 ${cy + 1}Q86 ${cy + 11} 85 ${cy + 14}Q81 ${cy + 17} 77 ${cy + 14.5}" fill="none" stroke="${bayang}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`}
  ${jenggot}${bibir}<path d="${mulut}" fill="none" stroke="#7a3230" stroke-width="2.4" stroke-linecap="round"/>${keriput}${luka}
  ${G(depan, rambut)}${helai}${ikat}${perban}${pita}${topengS}${lelah ? '<path d="M112 70q5 8 0 11t-4-4q0-3 4-7Z" fill="#a9d7ea" stroke="' + T + '" stroke-width="1.4"/>' : ''}</g></svg>`;
}
