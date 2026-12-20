// Validates generated pages: internal links, assets, sitemap, CSP-unsafe inline code, and the SEO rules.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const SITE = 'https://jaegergrs.com';
const skip = new Set(['inbox']); // Private, Access-protected admin page; intentionally excluded from the public sitemap checks.
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e =>
  skip.has(e.name) ? [] : e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);

let errors = 0;
const fail = msg => { errors++; console.error('FAIL', msg); };
const pages = walk(root).filter(f => f.endsWith('.html'));
let checked = 0;
const titles = new Map();

// Owner identity and network. jaegergrs.com is the canonical Person; the sites below must be reachable from it.
const SAME_AS = [
  'https://github.com/JaegerGRS', 'https://github.com/JaeTheTech', 'https://www.linkedin.com/in/jaegergrs',
  'https://x.com/JaegerGRS', 'https://jaethetech.com', 'https://greysignal.uk',
  'https://www.twitch.tv/jaethetechgaming', 'https://www.twitch.tv/grey_signal', 'https://www.youtube.com/@GreySignalYT',
];
const NETWORK = ['https://jaethetech.com', 'https://greysignal.uk', 'https://svartsecurity.org'];
const PROJECT_MAIN = { 'projects/svart-security/index.html': 'https://svartsecurity.org', 'projects/grey-signal/index.html': 'https://greysignal.uk', 'projects/jaethetech/index.html': 'https://jaethetech.com', 'projects/jae/index.html': null, 'projects/story-ai/index.html': null, 'projects/hardware/index.html': null, 'projects/rig-api/index.html': null };

// PNG width and height from the IHDR chunk, or null if the file is not a PNG.
const pngSize = file => {
  const b = readFileSync(file);
  if (b.length < 24 || b.toString('latin1', 1, 4) !== 'PNG') return null;
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
};
const meta = (html, prop) => new RegExp(`<meta (?:property|name)="${prop}" content="([^"]*)"`).exec(html)?.[1];
// Returns the top-level JSON-LD documents (each with its own @context) and every node inside their @graph arrays.
const jsonLd = html => {
  try {
    const docs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    return { docs, nodes: docs.flatMap(d => d['@graph'] ?? [d]) };
  } catch { return null; }
};

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(root, file).replace(/\\/g, '/');
  const expectedCanonical = `${SITE}/${rel.replace(/index\.html$/, '')}`;
  const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
  if (!title) fail(`${rel}: missing <title>`);
  else if (titles.has(title)) fail(`${rel}: duplicate title "${title}" (also ${titles.get(title)})`);
  else titles.set(title, rel);
  if (!/<meta name="description" content="[^"]{20,}/.test(html)) fail(`${rel}: missing or short meta description`);
  if (!/<link rel="canonical" href="https:\/\/jaegergrs\.com\//.test(html)) fail(`${rel}: missing canonical`);
  if (title && title.length > 60) fail(`${rel}: title over 60 characters (${title.length})`);
  const descLen = /<meta name="description" content="([^"]*)"/.exec(html)?.[1].length ?? 0;
  if (descLen > 155 || descLen < 50) fail(`${rel}: meta description must be 50 to 155 characters (${descLen})`);
  if (rel !== '404.html' && rel !== 'messages/index.html' && /name="robots"[^>]*noindex/.test(html)) fail(`${rel}: unexpected noindex`);
  if (rel === 'messages/index.html' && !/name="robots" content="noindex"/.test(html)) fail('messages/index.html must be noindex: it is private');
  if (rel === '404.html' && !/name="robots" content="noindex"/.test(html)) fail('404.html should be noindex');
  // Catches template slips such as an unresolved placeholder.
  if (/\$\{|>undefined<|>null<|\bundefined\b(?![^<]*<\/script>)/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(`${rel}: leaked template text or undefined`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${rel}: needs exactly one <h1>`);
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\balt="/.test(tag)) fail(`${rel}: image without alt text`);
    if (!/\bwidth="/.test(tag) || !/\bheight="/.test(tag)) fail(`${rel}: image without width/height (causes layout shift)`);
    if (!/fetchpriority="high"/.test(tag) && !/loading="lazy"/.test(tag)) fail(`${rel}: image below the fold needs loading="lazy"`);
  }
  if (/\sstyle="/i.test(html)) fail(`${rel}: inline style attribute (blocked by CSP)`);

  // Audit rules: no raw IP links, no visible placeholders, one "Get in touch" call to action, one Changelog link in the footer.
  if (/href="https?:\/\/\d{1,3}(\.\d{1,3}){3}/.test(html)) fail(`${rel}: links to a raw IP address`);
  if (/\b(Photo|Screenshot|Document|Output|Benchmark) needed\b|none documented|Currently learning:/i.test(html)) fail(`${rel}: visible placeholder text`);
  if (/coming soon/i.test(html)) fail(`${rel}: "coming soon" text (link the site instead)`);
  const touch = (html.match(/Get in touch/g) || []).length;
  if (touch > 1) fail(`${rel}: ${touch} "Get in touch" calls to action (keep one per page)`);
  const footer = /<footer[\s\S]*?<\/footer>/.exec(html)?.[0] || '';
  if ((footer.match(/>Changelog</g) || []).length !== 1) fail(`${rel}: footer must list Changelog exactly once`);
  if (/<span>JAEGER/.test(html)) fail(`${rel}: wordmark must read "Jaeger Stratton", not JAEGERGRS`);
  if (/<script(?![^>]*(src=|application\/ld\+json))[^>]*>/i.test(html)) fail(`${rel}: inline script (blocked by CSP)`);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1].split('#')[0];
    if (!u || /^(https?:|mailto:|\/\/)/.test(u)) continue;
    checked++;
    let target = u.startsWith('/') ? join(root, u) : join(dirname(file), u);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) fail(`${rel}: broken link ${m[1]}`);
  }

  // SEO: language, canonical, Open Graph, Twitter, icons.
  if (!/^<!doctype html>\s*<html lang="en-GB">/i.test(html)) fail(`${rel}: <html lang="en-GB"> missing`);
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  if (canonical !== expectedCanonical) fail(`${rel}: canonical should be ${expectedCanonical}`);
  for (const p of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) {
    if (!meta(html, p)) fail(`${rel}: missing ${p}`);
  }
  if (meta(html, 'og:url') !== expectedCanonical) fail(`${rel}: og:url must equal the canonical URL`);
  if (meta(html, 'og:image:width') !== '1200' || meta(html, 'og:image:height') !== '630') fail(`${rel}: og:image:width and height must be 1200 and 630`);
  if (meta(html, 'twitter:card') !== 'summary_large_image') fail(`${rel}: twitter:card must be summary_large_image`);
  const og = /property="og:image" content="https:\/\/jaegergrs\.com\/([^"]+)"/.exec(html)?.[1];
  if (!og || !existsSync(join(root, og))) fail(`${rel}: og:image missing or not found`);
  else {
    const size = pngSize(join(root, og));
    if (!size || size.w !== 1200 || size.h !== 630) fail(`${rel}: og:image must be a 1200x630 PNG (${og})`);
  }
  for (const tag of ['<link rel="icon" href="/favicon.ico"', '<link rel="apple-touch-icon" href="/apple-touch-icon.png"', '<link rel="manifest" href="/site.webmanifest"', '<meta name="theme-color"']) {
    if (!html.includes(tag)) fail(`${rel}: missing ${tag}`);
  }
  if (!/<link rel="icon" href="[^"]*favicon\.svg" type="image\/svg\+xml">/.test(html)) fail(`${rel}: missing SVG favicon`);

  // SEO: heading order (no level skipped going down) and descriptive link text.
  let prevHeading = 0;
  for (const m of html.matchAll(/<h([1-6])[\s>]/g)) {
    const level = Number(m[1]);
    if (prevHeading && level > prevHeading + 1) { fail(`${rel}: heading jumps from h${prevHeading} to h${level}`); break; }
    prevHeading = level;
  }
  for (const m of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (/^(here|click here|read more|learn more|more|link|this|this link)$/.test(text)) fail(`${rel}: vague link text "${text}"`);
  }

  // SEO: structured data. Every page except the home page has a BreadcrumbList.
  const parsed = jsonLd(html);
  if (!parsed) fail(`${rel}: JSON-LD is not valid JSON`);
  else {
    const ld = parsed.nodes;
    for (const d of parsed.docs) if (d['@context'] !== 'https://schema.org') fail(`${rel}: JSON-LD without schema.org context`);
    const types = ld.flatMap(n => [n['@type']].flat());
    if (rel !== 'index.html' && rel !== '404.html' && !types.includes('BreadcrumbList')) fail(`${rel}: missing BreadcrumbList`);
    if (rel === 'about/index.html' && !types.includes('ProfilePage')) fail('about: ProfilePage JSON-LD missing');
    if (rel in PROJECT_MAIN && !types.some(t => t === 'CreativeWork' || t === 'SoftwareApplication')) fail(`${rel}: CreativeWork or SoftwareApplication JSON-LD missing`);
    if (rel === 'index.html') {
      const person = ld.find(n => n['@type'] === 'Person');
      if (!person || person['@id'] !== `${SITE}/#person`) fail('index.html: Person with @id https://jaegergrs.com/#person missing');
      else {
        if (person.name !== 'Jaeger Stratton' || person.alternateName !== 'JaegerGRS') fail('index.html: Person name or alternateName is wrong');
        if (person.jobTitle !== 'IT Technician and Developer') fail('index.html: Person jobTitle is wrong');
        if (person.address?.addressCountry !== 'GB') fail('index.html: Person address country must be GB');
        if (person.url !== `${SITE}/`) fail('index.html: Person url must be the home page');
        for (const u of SAME_AS) if (!person.sameAs?.includes(u)) fail(`index.html: Person.sameAs missing ${u}`);
      }
      const org = ld.find(n => n['@type'] === 'Organization' && n.name === 'Svart Security');
      if (!org || org.url !== 'https://svartsecurity.org' || org.founder?.['@id'] !== `${SITE}/#person`) fail('index.html: Svart Security Organization with the owner as founder is missing');
      if (!ld.some(n => n['@type'] === 'WebSite')) fail('index.html: WebSite JSON-LD missing');
    }
  }

  // Owner network: every page's footer links the three sites, and project pages link their own site.
  if (!/>My sites</.test(footer)) fail(`${rel}: footer needs a "My sites" block`);
  for (const site of NETWORK) if (!footer.includes(`href="${site}"`)) fail(`${rel}: footer must link ${site}`);
  if (rel in PROJECT_MAIN && PROJECT_MAIN[rel] && !html.includes(`href="${PROJECT_MAIN[rel]}"`)) fail(`${rel}: must link ${PROJECT_MAIN[rel]}`);

  // Rig API product pages: hosted early access, no prices, no checkout.
  if (rel.startsWith('projects/rig-api/')) {
    if (/£\s?\d/.test(html)) fail(`${rel}: no prices may be shown until they are set`);
    if (/add to (basket|cart)|buy now/i.test(html)) fail(`${rel}: no checkout language on early-access pages`);
    if (rel !== 'projects/rig-api/index.html' && !/early access/i.test(html)) fail(`${rel}: must say the service is in early access`);
  }
}

// Sitemap: every indexable page listed with a lastmod, and no private pages.
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
for (const file of pages) {
  const rel = relative(root, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  if (rel === 'messages/index.html') { if (sitemap.includes('/messages/')) fail('messages must stay out of the sitemap'); continue; }
  if (!sitemap.includes(`<loc>https://jaegergrs.com/${rel.replace(/index\.html$/, '')}</loc>`)) fail(`${rel}: not in sitemap`);
}
for (const m of sitemap.matchAll(/<loc>https:\/\/jaegergrs\.com\/([^<]*)<\/loc>/g)) {
  const target = join(root, m[1], m[1].endsWith('.html') ? '' : 'index.html');
  if (!existsSync(target)) fail(`sitemap entry missing: /${m[1]}`);
}
if ((sitemap.match(/<url>/g) || []).length !== (sitemap.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length) fail('sitemap: every URL needs a lastmod date');
if (/\/inbox/.test(sitemap)) fail('sitemap must not list /inbox');

// robots.txt points at the sitemap and does not block the noindex on /inbox (a crawler must be able to read it).
const robotsTxt = readFileSync(join(root, 'robots.txt'), 'utf8');
if (!robotsTxt.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt must point to the sitemap');
if (/Disallow:\s*\/inbox/.test(robotsTxt)) fail('robots.txt must not disallow /inbox; noindex is the control');
const inboxHtml = readFileSync(join(root, 'inbox', 'index.html'), 'utf8');
if (!/name="robots" content="[^"]*noindex/.test(inboxHtml)) fail('inbox/index.html must be noindex');

// Images and manifest.
const manifest = JSON.parse(readFileSync(join(root, 'site.webmanifest'), 'utf8'));
for (const icon of manifest.icons) {
  const [w, h] = icon.sizes.split('x').map(Number);
  const size = existsSync(join(root, icon.src)) ? pngSize(join(root, icon.src)) : null;
  if (!size || size.w !== w || size.h !== h) fail(`${icon.src}: must be a ${icon.sizes} PNG`);
}
const apple = existsSync(join(root, 'apple-touch-icon.png')) ? pngSize(join(root, 'apple-touch-icon.png')) : null;
if (!apple || apple.w !== 180 || apple.h !== 180) fail('apple-touch-icon.png must be a 180x180 PNG');
const ico = readFileSync(join(root, 'favicon.ico'));
if (ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1) fail('favicon.ico is not an ICO file');
for (const name of readdirSync(join(root, 'assets', 'og'))) {
  const size = pngSize(join(root, 'assets', 'og', name));
  if (!size || size.w !== 1200 || size.h !== 630) fail(`assets/og/${name} must be a 1200x630 PNG`);
}

// Content the redesign must keep: the hire summary, the Now list, the Svart AI dates and the JaeTheTech link.
const pageText = rel => readFileSync(join(root, rel), 'utf8');
const homePage = pageText('index.html');
if (!/id="hire-title"/.test(homePage) || (homePage.match(/<h3 class="now-title">/g) || []).length !== 3) fail('index.html: hiring section or Now list (3 items) missing');
if (!/data-years/.test(homePage) || (homePage.match(/type="radio" name="year"/g) || []).length !== 5) fail('index.html: the year panel needs five years');
if (/[→↗]/.test(homePage)) fail('index.html: arrow characters in the text');
if (!homePage.includes('href="https://jaethetech.com"')) fail('index.html: JaeTheTech link missing');
const svartPage = pageText('projects/svart-security/index.html');
if (!svartPage.includes('https://svartsecurity.org') || !svartPage.includes('end of February 2027') || !svartPage.includes('March 2027')) fail('svart-security: Svart AI or Svart Browser dates missing');

// Polish rules: one h1, alt and dimensions on every image, local references that resolve, no stale domain or placeholder copy.
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const rel = relative(root, file);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${rel}: expected one h1, found ${h1s}`);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(img) || !/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) fail(`${rel}: image missing alt, width or height: ${img.slice(0, 80)}`);
  }
  for (const [, u] of html.matchAll(/(?:href|src)="([^"#?]+)"/g)) {
    if (/^(https?:|mailto:|data:|tel:)/.test(u)) continue;
    const target = u.startsWith('/') ? join(root, u) : join(dirname(file), u);
    if (!existsSync(u.endsWith('/') ? join(target, 'index.html') : target)) fail(`${rel}: missing local asset or page ${u}`);
  }
  if (/greysignal\.com\b/i.test(html)) fail(`${rel}: Grey Signal must link to greysignal.uk, not .com`);
  if (/coming soon/i.test(html)) fail(`${rel}: placeholder "coming soon" text`);
}
const css = readFileSync(join(root, 'assets', 'styles.css'), 'utf8');
if (!/@media\(max-width:700px\)\{[^}]*main a:not\(\.inline\)\{min-height:44px\}/.test(css)) fail('styles.css: 44px touch targets must apply under 700px, not only on coarse pointers');
if (!css.includes('main p{max-width:60ch}')) fail('styles.css: body paragraph measure cap missing');
const welcome = readFileSync(join(root, 'projects', 'grey-signal', 'channel', 'index.html'), 'utf8').match(/<img[^>]*grey-signal-welcome\.webp[^>]*>/)?.[0] || '';
if (!welcome.includes('loading="lazy"') || welcome.includes('fetchpriority')) fail('grey-signal channel: welcome image is below the fold and must be lazy-loaded');

if (errors) { console.error(`${errors} problem(s)`); process.exit(1); }
console.log(`OK: ${pages.length} pages, ${checked} internal links checked, SEO rules checked on every page`);
