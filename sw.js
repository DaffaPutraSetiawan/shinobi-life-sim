// Membuat game bisa dimainkan tanpa internet.
// Tidak ada daftar berkas yang harus dirawat: mulai dari index.html, semua berkas yang disebut di dalamnya ditelusuri dan disimpan sebagai satu paket.
// Paket baru disiapkan diam-diam, dan baru dipakai saat halaman dimuat ulang, jadi berkas lama dan baru tidak pernah tercampur.
const CATATAN = 'shinobi-catatan', PAKET = 'shinobi-paket-', AWAL = 'index.html';
const pangkal = new URL('./', self.location).href;
const jalur = url => new URL(url).href.split(/[?#]/)[0].slice(pangkal.length) || AWAL;
const POLA = { html: /(?:href|src)="([^"#?:]+)"/g, css: /url\(['"]?([^'")]+)['"]?\)/g, js: /(?:from|import)\s*\(?\s*'(\.[^']+)'/g, webmanifest: /"src":\s*"([^"]+)"/g };
const heks = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');

const catatan = async k => { const r = await (await caches.open(CATATAN)).match(k); return r ? r.text() : null; };
const catat = async (k, v) => { const c = await caches.open(CATATAN); return v == null ? c.delete(k) : c.put(k, new Response(v)); };

// Mengambil seluruh game dari situs. Gagal satu berkas berarti gagal semua, supaya paketnya selalu utuh.
async function ambilSemua() {
  const isi = new Map(), sudah = new Set([AWAL]);
  const ambil = async p => {
    const r = await fetch(pangkal + p, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${p}: ${r.status}`);
    const b = await r.arrayBuffer(), pola = POLA[p.split('.').pop()];
    isi.set(p, { b, tipe: r.headers.get('content-type') || '', sidik: await heks(b) });
    if (!pola) return;
    const anak = [...new TextDecoder().decode(b).matchAll(pola)].map(m => jalur(new URL(m[1].trim(), pangkal + p).href)).filter(q => q && !sudah.has(q));
    await Promise.all([...new Set(anak)].map(q => { sudah.add(q); return ambil(q); }));
  };
  await ambil(AWAL);
  const nama = PAKET + (await heks(new TextEncoder().encode([...isi].map(([p, x]) => p + x.sidik).sort().join()))).slice(0, 16);
  return { nama, isi };
}
async function simpan({ nama, isi }) {
  const c = await caches.open(nama);
  await Promise.all([...isi].map(([p, x]) => c.put(pangkal + p, new Response(x.b, { headers: { 'content-type': x.tipe } }))));
}
async function bersihkan(...pakai) { for (const k of await caches.keys()) if (k.startsWith(PAKET) && !pakai.includes(k)) await caches.delete(k); }

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => { if (await catatan('aktif')) return; const s = await ambilSemua(); await simpan(s); await catat('aktif', s.nama); })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Dipanggil halaman lewat pesan 'cek'. Kalau isi situs berubah, paket barunya disimpan dan semua halaman diberi tahu.
let sedang = null;
async function cek() {
  const s = await ambilSemua(), aktif = await catatan('aktif'), baru = await catatan('baru');
  if (s.nama === aktif) { await catat('baru', null); await bersihkan(aktif); return; }
  if (s.nama !== baru) { await simpan(s); await catat('baru', s.nama); await bersihkan(aktif, s.nama); }
  for (const c of await self.clients.matchAll()) c.postMessage('versi-baru');
}
self.addEventListener('message', e => { if (e.data === 'cek') e.waitUntil(sedang ??= cek().catch(() => { /* luring atau situs sedang diperbarui, coba lagi nanti */ }).finally(() => { sedang = null; })); });

self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || !q.url.startsWith(pangkal)) return;
  const p = jalur(q.url), buka = q.mode === 'navigate';
  if (buka && p !== AWAL) return;
  e.respondWith((async () => {
    let aktif = await catatan('aktif');
    if (buka) { const baru = await catatan('baru'); if (baru && await caches.has(baru)) { await catat('aktif', baru); await catat('baru', null); aktif = baru; } }
    return (aktif && await (await caches.open(aktif)).match(pangkal + p)) || fetch(q);
  })().catch(() => fetch(q)));
});
