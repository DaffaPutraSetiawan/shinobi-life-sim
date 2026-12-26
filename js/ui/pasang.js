// Pemasangan di HP, main tanpa internet, dan kabar versi baru.
// Berkas ini sengaja tidak mengimpor apa pun dan dimuat sendiri oleh index.html, jadi kabar versi baru tetap muncul walau game-nya bermasalah.
const ada = typeof window !== 'undefined';
export const status = { luring: false, terpasang: ada && (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true), ajakan: null };
export const iphone = ada && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

// Pita kabar kecil di atas layar. penting: tidak bisa ditimpa kabar lain.
let penting = false;
export function kabari(teks, tombol, { utama = false } = {}) {
  const k = document.querySelector('#kabar');
  if (!k || (penting && !utama)) return false;
  penting = utama; k.hidden = true; k.replaceChildren();
  const p = document.createElement('p'); p.textContent = teks; k.append(p);
  const d = document.createElement('div');
  for (const [nama, aksi] of [...tombol, ['Nanti', () => {}]]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = nama; b.className = nama === 'Nanti' ? 'nanti' : 'mau'; b.onclick = () => { k.hidden = true; penting = false; aksi(); }; d.append(b); }
  k.append(d);
  // Jendela yang terbuka akan menutupi pita ini, jadi tunggu sampai layarnya bebas.
  const tampil = () => { if (!d.isConnected) return; if (document.querySelector('dialog[open]')) setTimeout(tampil, 700); else k.hidden = false; };
  tampil();
  return true;
}
export async function pasang() { const a = status.ajakan; if (!a) return false; status.ajakan = null; a.prompt(); return (await a.userChoice).outcome === 'accepted'; }

if (ada) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); status.ajakan = e; });
  addEventListener('appinstalled', () => { status.terpasang = true; status.ajakan = null; });
  const lokal = ['localhost', '127.0.0.1'].includes(location.hostname) && !location.search.includes('luring');
  if ('serviceWorker' in navigator && !lokal) daftar();
}
async function daftar() {
  try {
    await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
    const r = await navigator.serviceWorker.ready;
    status.luring = true;
    navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'versi-baru') kabari('Versi baru sudah siap. Permainanmu tetap tersimpan.', [['Muat versi baru', () => location.reload()]], { utama: true }); });
    let kapan = 0;
    const cek = () => { if (!navigator.onLine || Date.now() - kapan < 20 * 60e3) return; kapan = Date.now(); r.active?.postMessage('cek'); };
    setTimeout(cek, 4000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) cek(); });
    // Minta browser tidak membuang simpanan. Hanya saat terpasang, karena di situ izinnya diberikan tanpa pertanyaan.
    if (status.terpasang) navigator.storage?.persist?.().catch(() => {});
  } catch { /* browser atau tempat ini tidak mendukung, game tetap jalan dengan internet */ }
}
