// Musik dan efek suara. Semuanya disusun lewat kode dengan Web Audio, tanpa berkas lagu.
const KUNCI = 'shinobi.suara';

// ---------- Lagu ----------
// nada: tangga nada lima nada (midi). Angka di frasa adalah urutan nada itu, 5 berarti satu oktaf di atas. '.' menahan, satu huruf = seperdelapan.
// Di semua tangga nada ini urutan 0 adalah nada dasar dan 3 adalah kuintnya.
export const LAGU = {
  0: { v: 0.7, tempo: 80, nada: [62, 64, 66, 69, 71], akor: [[0, 3, 5, 3], [-1, 2, 4, 2]], utama: 'koto', jawab: 'suling', urut: 'ABADCBCD', frasa: {
    A: '5 . 4 3 . 2 3 . 5 . . 6 5 . . .', B: '3 . 2 1 . 2 0 . 1 . 2 . 3 . . .', C: '5 . 7 . 6 5 4 . 5 . 4 . 3 . . .', D: '2 . 3 . 5 . 3 . 2 . 1 . 0 . . .' } },
  1: { v: 0.6, tempo: 98, nada: [67, 69, 71, 74, 76], akor: [[0, 3, 5, 3], [-1, 2, 4, 2]], utama: 'koto', jawab: 'koto', desir: true, urut: 'ABACABCD', frasa: {
    A: '0 2 3 . 5 . 3 2 3 . 5 . 3 . . .', B: '5 6 5 3 . 2 3 . 2 . 0 . 2 . . .', C: '7 . 6 5 . 3 5 . 6 . 5 . 3 2 3 .', D: '3 2 0 . 2 3 2 0 0 . . . . . . .' } },
  2: { v: 0.82, tempo: 66, nada: [69, 71, 72, 76, 77], akor: [[0, 3, 5, 3], [-1, 2, 4, 2]], utama: 'suling', jawab: 'koto', urut: 'ABACBCAD', frasa: {
    A: '5 . . 4 3 . . . 2 . 3 . 4 . 3 .', B: '3 . . 2 1 . 2 . 0 . . . . . . .', C: '7 . . 5 6 . 5 . 4 . 3 . . . . .', D: '2 . 1 . 0 . -1 . 0 . . . . . . .' } },
  3: { v: 0.95, tempo: 54, nada: [62, 63, 67, 69, 70], akor: [[0, 3, 5, 3], [-3, 0, 2, 0]], utama: 'genta', jawab: 'genta', dengung: true, urut: 'ABACBCAD', frasa: {
    A: '5 . . . 3 . . . 4 . . . 3 . . .', B: '2 . . . 3 . 4 . 3 . . . . . . .', C: '7 . . . 5 . . . 6 . 5 . 3 . . .', D: '2 . . . 1 . . . 0 . . . . . . .' } },
  perang: { v: 0.72, tempo: 92, nada: [62, 63, 67, 69, 72], akor: [[0, 3, 0, 3], [-3, 0, -3, 0]], utama: 'koto', jawab: 'suling', dengung: true, beduk: 'X..x..X.X.xxX...', urut: 'ABACDBCD', frasa: {
    A: '5 . 5 6 5 . 3 . 4 . 3 . 2 . . .', B: '2 . 3 . 5 . 3 2 1 . . . 0 . . .', C: '7 . 5 . 6 5 . 3 5 . . . . . . .', D: '0 . 1 . 2 . 3 . 5 . 6 . 5 . . .' } },
  lembah: { v: 0.76, tempo: 60, nada: [64, 65, 69, 71, 74], akor: [[0, 3, 5, 3], [-3, 0, 2, 0]], utama: 'suling', jawab: 'koto', dengung: true, beduk: 'x...............', urut: 'ABACBCAD', frasa: {
    A: '5 . . . 6 5 . . 4 . . . 3 . . .', B: '2 . . 3 4 . . . 3 . . . . . . .', C: '7 . . 6 5 . . . 6 . . 5 4 . . .', D: '1 . . 2 0 . . . 0 . . . . . . .' } },
  // Wabah dan paceklik
  susah: { v: 0.9, tempo: 52, nada: [62, 64, 65, 69, 70], akor: [[0, 3, 0, 3], [-3, 0, -3, 0]], utama: 'suling', jawab: 'genta', dengung: true, urut: 'ABACBDAD', frasa: {
    A: '5 . . . 4 . 3 . . . . . 2 . . .', B: '3 . . . 2 . 1 . 0 . . . . . . .', C: '7 . . 6 5 . . . 4 . . . 3 . . .', D: '1 . . . 2 . . . 0 . . . . . . .' } },
  // Turnamen Lima Tahunan
  pesta: { v: 0.6, tempo: 116, nada: [62, 64, 67, 69, 71], akor: [[0, 3, 5, 3], [-1, 2, 4, 2]], utama: 'koto', jawab: 'suling', desir: true, beduk: 'X..xX.x.X..xX.xx', urut: 'ABACABDC', frasa: {
    A: '5 . 5 6 7 . 6 5 3 . 5 . 3 2 0 .', B: '3 . 3 5 3 2 0 . 2 . 3 . 5 . . .', C: '7 . 8 7 6 . 5 . 6 5 3 . 5 . . .', D: '5 . 3 . 2 . 3 5 3 2 . . 0 . . .' } },
};
const hz = m => 440 * 2 ** ((m - 69) / 12);
const midi = (nada, i) => nada[((i % 5) + 5) % 5] + 12 * Math.floor(i / 5);

// ---------- Alat musik ----------
// c boleh AudioContext biasa atau OfflineAudioContext, jadi lagu bisa direkam dan diperiksa.
export function buatAlat(c) {
  const senar = {}, sr = c.sampleRate;
  const derau = c.createBuffer(1, sr * 2, sr); { const d = derau.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const gema = c.createConvolver(); { const n = Math.floor(sr * 2.4), b = c.createBuffer(2, n, sr); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * 0.35; d[i] = l * (1 - i / n) ** 3.2; } } gema.buffer = b; }
  const selubung = (t, naik, puncak, turun) => { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(puncak, t + naik); g.gain.exponentialRampToValueAtTime(0.0001, t + naik + turun); return g; };
  const nada = (tipe, f, t, lama, tujuan) => { const o = c.createOscillator(); o.type = tipe; o.frequency.setValueAtTime(f, t); o.connect(tujuan); o.start(t); o.stop(t + lama); return o; };
  const angin = (t, lama, tipe, f, q, tujuan) => { const s = c.createBufferSource(), sar = c.createBiquadFilter(); s.buffer = derau; s.loop = true; sar.type = tipe; sar.frequency.setValueAtTime(f, t); sar.Q.value = q; s.connect(sar).connect(tujuan); s.start(t, Math.random()); s.stop(t + lama); return sar; };
  // Senar petik (Karplus-Strong), dihitung sekali per nada.
  function koto(m, t, keras, ke) {
    const f = hz(m);
    if (!senar[m]) {
      const N = Math.floor(sr / f - 0.5), n = Math.floor(sr * 2.6), b = c.createBuffer(1, n, sr), d = b.getChannelData(0), g = 10 ** (-3 / (f * Math.min(2.6, 420 / f + 1)));
      let rata = 0; for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1;
      for (let k = 0; k < 2; k++) for (let i = 1; i < N; i++) d[i] = (d[i] + d[i - 1]) / 2;
      for (let i = 0; i < N; i++) rata += d[i] / N;
      let maks = 0; for (let i = 0; i < N; i++) { d[i] -= rata; maks = Math.max(maks, Math.abs(d[i])); } for (let i = 0; i < N; i++) d[i] /= maks;
      for (let i = N + 1; i < n; i++) d[i] = g * 0.5 * (d[i - N] + d[i - N - 1]);
      // Petikan awalnya acak, jadi samakan keras tiap nada lewat rata-rata setengah detik pertama.
      let tenaga = 0; const awal = Math.floor(sr / 2); for (let i = 0; i < awal; i++) tenaga += d[i] * d[i]; const rasio = 0.16 / Math.sqrt(tenaga / awal);
      for (let i = 0; i < n; i++) d[i] *= rasio;
      for (let i = 0; i < 400; i++) d[n - 1 - i] *= i / 400;
      senar[m] = { b, laju: f / (sr / (N + 0.5)) };
    }
    const s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter();
    s.buffer = senar[m].b; s.playbackRate.value = senar[m].laju; g.gain.value = keras; l.type = 'lowpass'; l.frequency.value = 1400 + keras * 4200;
    s.connect(l).connect(g).connect(ke); s.start(t);
  }
  function suling(m, t, keras, ke, lama = 1) {
    const f = hz(m), g = c.createGain(), l = c.createBiquadFilter(), a = Math.min(0.14, lama * 0.3), akhir = t + lama + 0.25;
    l.type = 'lowpass'; l.frequency.value = f * 3.2;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(keras * 0.25, t + a); g.gain.linearRampToValueAtTime(keras * 0.18, t + lama); g.gain.linearRampToValueAtTime(0.0001, akhir);
    l.connect(g).connect(ke);
    const o = nada('triangle', f * 0.985, t, akhir - t, l); o.frequency.linearRampToValueAtTime(f, t + 0.09);
    const v = c.createOscillator(), vg = c.createGain(); v.frequency.value = 4.8; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.007, t + Math.min(0.6, lama)); v.connect(vg).connect(o.frequency); v.start(t); v.stop(akhir);
    const n = c.createGain(); n.gain.value = 0.07; n.connect(g); angin(t, akhir - t, 'bandpass', f * 2, 3, n);
  }
  function genta(m, t, keras, ke, lama = 3) { for (const [k, v, u] of [[1, 1, 1], [2.01, 0.32, 0.6], [3.02, 0.14, 0.35], [5.4, 0.06, 0.15]]) { const g = selubung(t, 0.004, keras * 0.42 * v, lama * u); g.connect(ke); nada('sine', hz(m) * k, t, lama * u + 0.1, g); } }
  function beduk(t, keras, ke, f = 92) { const g = selubung(t, 0.003, keras, 0.5); g.connect(ke); nada('sine', f * 1.7, t, 0.6, g).frequency.exponentialRampToValueAtTime(f * 0.62, t + 0.16); const h = selubung(t, 0.002, keras * 0.35, 0.07); h.connect(ke); angin(t, 0.1, 'lowpass', 900, 0.7, h); }
  function dengung(m, t, lama, keras, ke) { for (const [k, v] of [[m, 1], [m + 7, 0.55]]) { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(keras * v, t + lama * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + lama); g.connect(ke); nada('sine', hz(k), t, lama, g); nada('triangle', hz(k) * 1.003, t, lama, g); } }
  function desir(t, keras, ke, lama = 0.09) { const g = selubung(t, 0.01, keras, lama); g.connect(ke); angin(t, lama + 0.05, 'highpass', 6000, 0.6, g); }
  return { c, gema, koto, suling, genta, beduk, dengung, desir, angin, selubung, nada };
}

// Menjadwalkan satu frasa (dua birama). Mengembalikan lamanya dalam detik.
export function mainFrasa(A, L, n, t, ke, acak = Math.random) {
  const q = 60 / L.tempo / 2, huruf = L.urut[n % L.urut.length], f = L.frasa[huruf].split(' '), alat = (huruf === 'C' || huruf === 'D') && n % 4 > 1 ? L.jawab : L.utama;
  f.forEach((x, i) => {
    if (x === '.') return;
    let p = 1; while (f[i + p] === '.') p++;
    if (i % 8 && acak() < 0.08) return; // sesekali satu nada dilewati supaya tidak terdengar seperti mesin
    const saat = t + i * q + acak() * 0.012, m = midi(L.nada, +x), v = (i % 8 ? 0.4 : 0.5) + acak() * 0.08;
    if (alat === 'suling') A.suling(m, saat, v, ke, p * q * 0.92);
    else if (alat === 'genta') A.genta(m, saat, v * 0.75, ke, 3.4);
    else { A.koto(m, saat, v, ke); if (p > 2 && acak() < 0.25) A.koto(midi(L.nada, +x + 1), saat - 0.07, v * 0.4, ke); }
  });
  for (let b = 0; b < 2; b++) L.akor[(n + (b && n % 2 ? 1 : 0)) % L.akor.length].forEach((d, i) => { if (L.tempo < 70 && i % 2) return; A.koto(midi(L.nada, d) - 12, t + (b * 8 + i * 2) * q, i ? 0.17 : 0.24, ke); });
  if (L.beduk) [...L.beduk].forEach((x, i) => { if (x !== '.') A.beduk(t + i * q, x === 'X' ? 0.34 : 0.17, ke, x === 'X' ? 84 : 104); });
  if (L.desir) for (let i = 0; i < 16; i += 2) A.desir(t + (i + 1) * q, 0.022, ke);
  if (L.dengung) A.dengung(L.nada[0] - 24, t, 16 * q + 1.5, 0.05, ke);
  return 16 * q;
}

// ---------- Efek ----------
export const EFEK = {
  beduk: (A, t, ke) => { A.beduk(t, 0.6, ke, 80); A.beduk(t + 0.22, 0.45, ke, 92); },
  ketuk: (A, t, ke) => { const g = A.selubung(t, 0.001, 0.13, 0.05); g.connect(ke); A.nada('sine', 880, t, 0.08, g).frequency.exponentialRampToValueAtTime(520, t + 0.05); },
  kartu: (A, t, ke) => { A.koto(62, t, 0.3, ke); A.koto(69, t + 0.09, 0.26, ke); },
  catat: (A, t, ke) => { A.koto(74, t, 0.22, ke); },
  sukses: (A, t, ke) => [62, 66, 69, 74, 78].forEach((m, i) => A.koto(m, t + i * 0.085, 0.42, ke)),
  cukup: (A, t, ke) => [62, 69, 66].forEach((m, i) => A.koto(m, t + i * 0.12, 0.36, ke)),
  gagal: (A, t, ke) => { A.koto(65, t, 0.36, ke); A.koto(58, t + 0.2, 0.4, ke); },
  bencana: (A, t, ke) => { A.beduk(t, 0.75, ke, 70); A.beduk(t + 0.28, 0.5, ke, 62); A.koto(51, t + 0.05, 0.45, ke); A.koto(57, t + 0.07, 0.4, ke); },
  senang: (A, t, ke) => { [69, 74, 78, 81].forEach((m, i) => A.genta(m, t + i * 0.1, 0.3, ke, 1.6)); },
  naik: (A, t, ke) => { A.beduk(t, 0.6, ke); A.beduk(t + 0.34, 0.75, ke); [50, 57, 62, 66, 69, 74, 78, 81].forEach((m, i) => A.koto(m, t + 0.34 + i * 0.055, 0.42, ke)); A.genta(86, t + 0.8, 0.26, ke, 2.4); },
  duka: (A, t, ke) => { A.genta(50, t, 0.7, ke, 4.5); A.suling(65, t + 0.5, 0.36, ke, 0.9); A.suling(62, t + 1.5, 0.3, ke, 1.5); },
  wafat: (A, t, ke) => { A.genta(45, t, 0.85, ke, 6); A.genta(45, t + 2.4, 0.5, ke, 6); [69, 67, 65, 62].forEach((m, i) => A.suling(m, t + 0.9 + i * 0.95, 0.34, ke, i === 3 ? 1.9 : 0.85)); },
  perang: (A, t, ke) => { [0, 0.42, 0.72, 0.94, 1.1, 1.22, 1.32, 1.42].forEach((s, i) => A.beduk(t + s, 0.35 + i * 0.05, ke, 78)); A.beduk(t + 1.75, 0.9, ke, 64); },
  musim: (A, t, ke) => { const g = A.c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.12, t + 0.25); g.gain.linearRampToValueAtTime(0.0001, t + 0.9); g.connect(ke); A.angin(t, 0.95, 'bandpass', 500, 0.8, g).frequency.linearRampToValueAtTime(1900, t + 0.7); A.genta(81, t + 0.18, 0.12, ke, 1.6); },
  pukul: (A, t, ke) => { const g = A.selubung(t, 0.001, 0.5, 0.12); g.connect(ke); A.angin(t, 0.15, 'bandpass', 1900, 0.9, g).frequency.exponentialRampToValueAtTime(400, t + 0.1); A.beduk(t + 0.02, 0.5, ke, 110); },
  telak: (A, t, ke) => { EFEK.pukul(A, t, ke); A.beduk(t + 0.05, 0.95, ke, 66); A.koto(38, t + 0.03, 0.5, ke); },
  kena: (A, t, ke) => { const g = A.selubung(t, 0.002, 0.4, 0.16); g.connect(ke); A.angin(t, 0.2, 'lowpass', 700, 0.8, g); A.beduk(t, 0.7, ke, 58); },
  tangkis: (A, t, ke) => { for (const f of [2150, 3120, 4480]) { const g = A.selubung(t, 0.001, 0.09, 0.35); g.connect(ke); A.nada('square', f, t, 0.4, g); } const h = A.selubung(t, 0.001, 0.2, 0.04); h.connect(ke); A.angin(t, 0.06, 'highpass', 3000, 0.7, h); },
};

// ---------- Pemutar ----------
export const setelan = (() => { let s; try { s = JSON.parse(localStorage.getItem(KUNCI)); } catch { /* penyimpanan diblokir */ } return { musik: s?.musik ?? true, efek: s?.efek ?? true }; })();
const VOLUME = { musik: 0.5, efek: 0.75 };
let A = null, jalur = {}, tema = null, kini = null, jam = null;
function siapkan() {
  if (A) return true;
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Audio) return false;
  try {
    const c = new Audio(), akhir = c.createDynamicsCompressor();
    A = buatAlat(c); akhir.connect(c.destination);
    const basah = c.createGain(); basah.gain.value = 0.32; A.gema.connect(basah).connect(akhir);
    for (const j of ['musik', 'efek']) { const g = c.createGain(); g.gain.value = setelan[j] ? VOLUME[j] : 0; g.connect(akhir); g.connect(A.gema); jalur[j] = g; }
    return true;
  } catch { A = null; return false; }
}
// Browser hanya mengizinkan suara setelah layar disentuh, jadi dipanggil dari setiap ketukan.
export function bangunkan() {
  if (!setelan.musik && !setelan.efek) return;
  if (!siapkan()) return;
  if (A.c.state !== 'running') A.c.resume().catch(() => {});
  if (tema != null && setelan.musik && !kini) mulai();
}
export function efek(nama, tunda = 0) { if (!setelan.efek || !A || A.c.state !== 'running') return; try { EFEK[nama](A, A.c.currentTime + 0.01 + tunda, jalur.efek); } catch { /* suara tidak boleh menghentikan permainan */ } }
export function gantiTema(t) { if (t === tema) return; tema = t; if (A && setelan.musik) { henti(1.2); mulai(1.4); } }
function mulai(jeda = 0.2) {
  if (tema == null) return;
  const bus = A.c.createGain(); bus.gain.value = LAGU[tema].v; bus.connect(jalur.musik);
  kini = { L: LAGU[tema], bus, n: 0, t: A.c.currentTime + jeda };
  jam ??= setInterval(putar, 250); putar();
}
function putar() {
  if (!kini || A.c.state !== 'running') return;
  if (kini.t < A.c.currentTime) kini.t = A.c.currentTime + 0.1; // tertinggal, misalnya setelah layar terkunci
  while (kini.t < A.c.currentTime + 1.2) {
    kini.t += mainFrasa(A, kini.L, kini.n, kini.t, kini.bus); kini.n++;
    if (kini.n % kini.L.urut.length === 0) kini.t += 5 + Math.random() * 5; // jeda hening di antara putaran
  }
}
function henti(pudar) { if (!kini) return; const g = kini.bus.gain, t = A.c.currentTime, bus = kini.bus; g.setValueAtTime(kini.L.v, t); g.linearRampToValueAtTime(0, t + pudar); setTimeout(() => bus.disconnect(), pudar * 1000 + 200); kini = null; }
export function ubahSetelan(j) {
  setelan[j] = !setelan[j];
  try { localStorage.setItem(KUNCI, JSON.stringify(setelan)); } catch { /* penyimpanan diblokir */ }
  if (setelan[j]) bangunkan();
  if (!A) return;
  jalur[j].gain.linearRampToValueAtTime(setelan[j] ? VOLUME[j] : 0, A.c.currentTime + 0.3);
  if (j === 'musik') { if (setelan.musik) { if (!kini) mulai(); } else { henti(0.3); } }
}
globalThis.document?.addEventListener('visibilitychange', () => { if (!A) return; if (document.hidden) A.c.suspend().catch(() => {}); else if (setelan.musik || setelan.efek) A.c.resume().catch(() => {}); });
