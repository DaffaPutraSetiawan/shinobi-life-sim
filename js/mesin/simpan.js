// Simpan/muat. Sekarang di browser; kalau nanti memakai Supabase, cukup ganti isi file ini.
import { VERSI } from './keadaan.js';
const KUNCI = 'shinobi.simpan';
export function simpan(G) { try { localStorage.setItem(KUNCI, JSON.stringify(G)); return true; } catch { return false; } }
export function muat() { try { return periksa(localStorage.getItem(KUNCI)); } catch { return null; } }
export function hapus() { try { localStorage.removeItem(KUNCI); } catch { /* penyimpanan diblokir */ } }
export const keTeks = G => btoa(unescape(encodeURIComponent(JSON.stringify(G))));
export function dariTeks(t) { try { return periksa(decodeURIComponent(escape(atob(t.trim())))); } catch { return null; } }
function periksa(s) {
  const G = JSON.parse(s);
  if (!G || G.versi !== VERSI || !G.orang?.[G.pemain]) return null;
  // Simpanan v0.1 belum punya kehidupan ganda. Kontraknya muncul mulai musim berikutnya.
  G.gelap ??= []; G.orang[G.pemain].curiga ??= 0;
  return G;
}
