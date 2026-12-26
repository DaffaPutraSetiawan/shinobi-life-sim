// Setiap modul harus bisa jadi pintu masuk pertama. Ini menangkap impor melingkar yang hanya gagal di browser.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const akar = fileURLToPath(new URL('../js/', import.meta.url));
let gagal = 0;
const urutanUtama = `import { readFileSync } from 'node:fs'; const s = readFileSync('${akar}utama.js', 'utf8'); for (const m of s.matchAll(/^import .* from '\\.\\/(.*)';$/gm)) await import('${akar}' + m[1]);`;
const uji = [...['data', 'mesin', 'ui'].flatMap(d => readdirSync(akar + d).map(f => [`${d}/${f}`, `await import('${akar}${d}/${f}')`])), ['urutan utama.js', urutanUtama]];
for (const [nama, kode] of uji) {
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', kode], { encoding: 'utf8' });
  if (r.status) { gagal++; console.log('GAGAL', nama, r.stderr.split('\n').find(l => /Error/.test(l))); }
}
console.log(gagal ? `${gagal} modul gagal dimuat.` : `${uji.length} urutan muat lolos.`);
process.exit(gagal ? 1 : 0);
