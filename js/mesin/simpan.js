// Simpan/muat. Sekarang di browser; kalau nanti memakai Supabase, cukup ganti isi file ini.
import { VERSI } from './keadaan.js';
import { pulangkanPewaris } from './buron.js';
import { bentukRegu, segarkanPapan } from './dunia.js';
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
  G.gelap ??= []; G.pusaka ??= {}; G.era ??= 'damai'; G.tutor ??= { akademi: false, petunjuk: false, lihat: {}, beres: {} }; G.krisis ??= null; G.turnamen ??= null; G.cerita ??= null; G.gema ??= []; G.orang[G.pemain].curiga ??= 0;
  // Kartu rival akademi sudah dihapus; tutup duelnya kalau kebetulan sedang berjalan.
  if (G.duel?.sumber.event === 'rival') G.duel = null;
  // Di v0.2 tahap 2 pewaris sempat mewarisi status buronan. Sekarang tidak, jadi pulangkan.
  const p = G.orang[G.pemain];
  if (p.buron?.warisan) { pulangkanPewaris(G, p, p.buron.asal); if (p.hidup) { G.regu = []; bentukRegu(G); segarkanPapan(G); } }
  return G;
}
