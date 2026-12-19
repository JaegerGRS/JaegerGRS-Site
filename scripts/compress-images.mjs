// Shrinks images in the served folders of every site that is on this PC. Safe to run again: a file is only
// replaced when it is heavy for its size and the new copy is at least 15% smaller.
//   node scripts/compress-images.mjs
import { existsSync, readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIRS = [join(ROOT, 'public'), 'F:/Projects/Content Creation/Grey Signal/site', 'F:/Projects/Svart Security/Website/public', 'F:/Projects/Content Creation/JaeTheTech Site'];
const SKIP = new Set(['node_modules', '.git', 'archive', '.wrangler']);
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => SKIP.has(e.name) ? [] : e.isDirectory() ? walk(join(d, e.name)) : /\.(png|jpe?g|webp)$/i.test(e.name) ? [join(d, e.name)] : []);
let before = 0, after = 0, changed = 0;
await Promise.all(DIRS.filter(existsSync).flatMap(walk).map(async f => {
  const src = readFileSync(f), size = src.length; before += size;
  const img = sharp(src), { width, height } = await img.metadata(), ext = extname(f).toLowerCase(), perPixel = size / (width * height);
  let out = src;
  if (size > 20000 && perPixel > 0.12) out = ext === '.png' ? await img.png({ palette: true, quality: 85, effort: 9 }).toBuffer() : ext === '.webp' ? await img.webp({ quality: 80, effort: 6 }).toBuffer() : await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  if (out.length < size * 0.85) { writeFileSync(f, out); changed++; after += out.length; console.log(`${f.split(/[\\/]/).slice(-3).join('/')}  ${Math.round(size / 1024)} KB -> ${Math.round(out.length / 1024)} KB`); } else after += size;
}));
console.log(`${changed} files smaller. Total ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
