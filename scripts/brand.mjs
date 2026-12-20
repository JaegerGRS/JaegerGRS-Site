// Draws the logos, icons and share images for every site in the network, from one place.
//   node scripts/brand.mjs            this site
//   node scripts/brand.mjs all        this site and the other three, when their folders are on this PC
// Marks are plain SVG below. Icons are rendered with sharp (it comes with wrangler) and share images with Edge,
// so there is nothing extra to install. PNGs are written with a small palette to keep them light.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SITES = { jaegergrs: ROOT, jaethetech: 'F:/Projects/Content Creation/JaeTheTech Site', greysignal: 'F:/Projects/Content Creation/Grey Signal/site', svart: 'F:/Projects/Svart Security/Website/public' };

// ── marks, on a 64 grid ──
const grad = (a, b) => `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="6" y1="6" x2="58" y2="58"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const VIOLET = grad('#a855f7', '#22d3ee'), INDIGO = grad('#a9b1ff', '#5865f2');
export const MARKS = {
  // The person: a solid J with the same slanted cuts as the bolt.
  jaegergrs: { tile: 'url(#g)', defs: VIOLET, art: '<path fill="#0a0a0b" d="M23 11H47V38A16.5 16.5 0 0 1 14 38V35.5L25 31V38A5.5 5.5 0 0 0 36 38V21H18.5Z"/>' },
  // The tech site: the old bolt, redrawn so it is also a J.
  jaethetech: { tile: '#141418', defs: VIOLET, art: '<path fill="url(#g)" d="M32 5H53L45 27H55L33 59L36 38C35 47 31 53 22 53 14 53 9 48 9 40H19C19 43 20.5 44.5 22.5 44.5 25.5 44.5 26.7 42 27.3 38.5Z"/>' },
  // Svart Security: the layered diamond it always had, cut so the three layers read as an S.
  svart: { tile: '#0d0d14', defs: INDIGO, art: '<path fill="url(#g)" d="M32 8.8 46.4 23.2H27.2L23.2 27.2H50.4L55.2 32 32 55.2 17.6 40.8H36.8L40.8 36.8H13.6L8.8 32Z"/>' },
  // Grey Signal: the GS and signal arcs from the channel badge, flat, so they stay clear at 16 pixels.
  greysignal: { tile: '#101113', defs: '', art: '<path fill="#f2f0e9" d="M13 17H35L30 24.5H17.5L14.5 27.5V37.5L16.5 39.5H22V35.5H18.5L21.5 29.5H31V47H12L5 40V25Z"/><path fill="#f2f0e9" d="M36.5 29.5H58L54.5 35H42V38.8H55L59 42.8V50L55 54H33.5L37 48.5H53V44.3H39.5L35 39.8V31Z"/><g fill="none" stroke="#ff5a1f" stroke-width="4.2"><path d="M39 22.4A4.3 4.3 0 0 1 43 26.6"/><path d="M39 15.4A11.2 11.2 0 0 1 50 26.6"/><path d="M39 8.4A18.2 18.2 0 0 1 57 26.6"/></g>' },
};
const svg = (m, { rx = 14, tile = true, size } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${size ? ` width="${size}" height="${size}"` : ''}><defs>${m.defs}</defs>${tile ? `<rect width="64" height="64" rx="${rx}" fill="${m.tile}"/>` : ''}${m.art}</svg>`;
const png = (m, size, file, rx = 0) => sharp(Buffer.from(svg(m, { rx })), { density: 72 * Math.max(1, size / 64) * 2 }).resize(size, size).png({ palette: true, quality: 90, effort: 10 }).toFile(file);

async function ico(m, file) {
  const sizes = [16, 32, 48];
  const bufs = await Promise.all(sizes.map(s => sharp(Buffer.from(svg(m)), { density: 300 }).resize(s, s).png({ effort: 10 }).toBuffer()));
  const head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => { const at = 6 + 16 * i; head[at] = s; head[at + 1] = s; head.writeUInt16LE(1, at + 4); head.writeUInt16LE(32, at + 6); head.writeUInt32LE(bufs[i].length, at + 8); head.writeUInt32LE(offset, at + 12); offset += bufs[i].length; });
  writeFileSync(file, Buffer.concat([head, ...bufs]));
}

// ── project icons on jaegergrs.com, on a 48 grid ──
const PROJECT_ICONS = {
  hardware: '<rect x="14" y="8.5" width="20" height="31" rx="3"/><circle cx="24" cy="30" r="5"/><path d="M19 15h10M19 20h4"/>',
  'rig-api': '<rect x="8" y="10.5" width="32" height="27" rx="3"/><path d="M8 18h32M16 31v-4M24 31v-8M32 31v-6"/>',
  jae: '<rect x="8" y="9" width="32" height="23" rx="5"/><path d="M19.5 17.5v5M28.5 17.5v5M17 39.5h14M24 32v7.5"/>',
  'story-ai': '<path d="M9 14h14M9 21h9M9 28h7"/><path d="M24 22.5v15l14-7.5z" fill="url(#i)"/>',
};
const projectIcon = p => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="i" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="40" y2="40"><stop offset="0" stop-color="#c084fc"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect width="48" height="48" rx="10" fill="#202027"/><g fill="none" stroke="url(#i)" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>\n`;

// ── share images, 1200 x 630 ──
const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const shell = (css, body) => `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:D;src:url(${data(join(ROOT, 'public/assets/fonts/dm-sans.woff2'), 'font/woff2')}) format('woff2');font-weight:100 1000}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:D,'Segoe UI',sans-serif}${css}</style>${body}`;
const card = ({ mark, bg, ink, sub, bar, title, line, site, font, art = '' }) => shell(
  `body{background:${bg};color:${ink};padding:74px 84px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.bar{position:absolute;inset:auto 0 0 0;height:12px;background:${bar}}.top{display:flex;align-items:center;gap:22px;font-size:32px;font-weight:600}
h1{font:${font};max-width:${art ? 660 : 980}px;text-wrap:balance}p{font-size:32px;line-height:1.4;color:${sub};margin-top:24px;max-width:${art ? 600 : 900}px}
.art{position:absolute;inset:0 0 0 auto;width:640px;height:618px;object-fit:cover;object-position:50% 22%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 48%)}.top,.main{position:relative}`,
  `${art ? `<img class="art" src="${art}">` : ''}<div class="top">${svg(MARKS[mark], { size: 76 })}<span>${site}</span></div><div class="main"><h1>${title}</h1><p>${line}</p></div><div class="bar"></div>`);
const JG = { mark: 'jaegergrs', bg: '#0a0a0b', ink: '#ececf0', sub: '#b9b9c4', bar: 'linear-gradient(90deg,#a855f7,#22d3ee)', site: 'jaegergrs.com', font: "400 82px/1.08 'Palatino Linotype',Palatino,Georgia,serif" };

const CARDS = {
  jaegergrs: () => Object.entries({
    'og-default': ["I'm Jaeger Stratton. In tech since 2013.", 'I build PCs, fix what breaks and write software.'],
    'og-projects': ["Everything I've built", 'PCs, apps, websites and privacy software, and where each one stands.'],
    'og-expertise': ['What I can do', 'PC hardware, Windows, websites and software.'],
    'og-about': ['In tech since 2013, and still taking it apart', 'Who I am and how I work.'],
    'og-contact': ['Write to me', "About a job, a project or a PC that won't behave."],
    'og-rig-api': ['Rig API', 'Show your PC on your website, live.'],
  }).map(([f, [title, line]]) => [`assets/og/${f}.png`, card({ ...JG, title, line })]),
  jaethetech: () => [['og-image.png', card({ ...JG, mark: 'jaethetech', site: 'jaethetech.com', title: 'PC help, tech and gaming', line: "Plain-English guides for when your PC won't start, runs badly or needs an upgrade.", font: '700 92px/1.04 D,sans-serif' })]],
  svart: () => [['images/og.png', card({ mark: 'svart', bg: '#0a0a0f', ink: '#f1f1f8', sub: '#b4b4c6', bar: 'linear-gradient(90deg,#a9b1ff,#5865f2)', site: 'svartsecurity.org', title: 'Privacy tools that stay on your device', line: 'Built from scratch in the UK by one developer.', font: '700 84px/1.06 D,sans-serif' })]],
  greysignal: root => [['assets/og-image.png', card({ mark: 'greysignal', bg: '#101113', ink: '#f2f0e9', sub: '#c3c1ba', bar: '#ff5a1f', site: 'greysignal.uk', title: 'Grey Signal', line: 'Tactical shooters, live on Twitch and YouTube.', font: '400 128px/1 A,Impact,sans-serif;text-transform:uppercase', art: data(join(root, '../brand/LogoV3.png'), 'image/png') })
    .replace('<style>', `<style>@font-face{font-family:A;src:url(${data(join(root, 'assets/fonts/anton-latin.woff2'), 'font/woff2')}) format('woff2')}`)]],
};
async function shots(jobs) {
  const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
  if (!exe) throw new Error('Edge or Chrome is needed for the share images');
  const dir = mkdtempSync(join(tmpdir(), 'brand-')), child = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws = new WebSocket(await new Promise((ok, no) => { let b = ''; setTimeout(() => no(new Error('browser did not start')), 20000); child.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); }));
  await new Promise(r => { ws.onopen = r; });
  let n = 1; const wait = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); wait.get(m.id)?.(m.result); };
  const send = (method, params = {}, sessionId) => new Promise(r => { const id = n++; wait.set(id, r); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  await Promise.all(jobs.map(async ([file, html]) => {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false }, sessionId);
    const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
    await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html }, sessionId);
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(()=>1)', awaitPromise: true }, sessionId);
    const shot = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
    mkdirSync(dirname(file), { recursive: true });
    await sharp(Buffer.from(shot.data, 'base64')).png({ palette: true, quality: 88, effort: 10 }).toFile(file);
  }));
  send('Browser.close'); await new Promise(r => { child.on('exit', r); setTimeout(r, 4000); }); try { rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); } catch { /* still held: Windows clears it later */ }
}

const names = process.argv[2] === 'all' ? Object.keys(SITES) : [process.argv[2] || 'jaegergrs'];
const jobs = [];
for (const name of names) {
  const root = name === 'jaegergrs' ? join(ROOT, 'public') : SITES[name], m = MARKS[name];
  if (!m) throw new Error(`unknown site: ${name}`);
  if (!existsSync(root)) { console.log(`${name}: folder not here, skipped`); continue; }
  writeFileSync(join(root, 'favicon.svg'), svg(m) + '\n');
  await Promise.all([png(m, 180, join(root, 'apple-touch-icon.png')), ico(m, join(root, 'favicon.ico'))]);
  if (name === 'jaegergrs') {
    for (const s of [192, 512]) await png(m, s, join(root, `assets/icons/icon-${s}.png`));
    for (const [k, p] of Object.entries(PROJECT_ICONS)) writeFileSync(join(root, `assets/icons/${k}.svg`), projectIcon(p));
    for (const k of ['svart', 'jaethetech', 'greysignal']) writeFileSync(join(root, `assets/icons/${k}.svg`), svg(MARKS[k], { rx: 13 }) + '\n');
  } else { await png(m, 32, join(root, 'favicon-32.png'), 14); await png(m, 512, join(root, 'icon-512.png')); }
  if (name === 'jaethetech') writeFileSync(join(root, 'logo.svg'), svg(m, { tile: false }) + '\n');
  // Profile pictures for social accounts: full-bleed squares, safe to crop to a circle.
  await png({ ...m, art: `<g transform="translate(7 7) scale(.78)">${m.art}</g>` }, 1024, join(ROOT, 'brand', `${name}-profile-1024.png`));
  writeFileSync(join(ROOT, 'brand', `${name}.svg`), svg(m) + '\n');
  jobs.push(...CARDS[name](root).map(([f, html]) => [join(root, f), html]));
  console.log(`${name}: icons written`);
}
await shots(jobs);
console.log(`${jobs.length} share images written`);
