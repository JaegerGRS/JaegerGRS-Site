import w from './index.js';
const cases = [
  ['https://www.svartsecurity.org/', 301, 'https://svartsecurity.org/'],
  ['http://www.svartsecurity.org/guides/strong-passwords?a=1&b=2', 301, 'https://svartsecurity.org/guides/strong-passwords?a=1&b=2'],
  ['https://www.jaethetech.com/gaming/store', 301, 'https://jaethetech.com/gaming/store'],
  ['https://www.jaethetech.com//example.com/x', 301, 'https://jaethetech.com//example.com/x'],
  ['https://constructor/', 404, null],
  ['https://example.com/', 404, null],
];
let bad = 0;
for (const [url, status, to] of cases) {
  const r = w.fetch(new Request(url)); const ok = r.status === status && r.headers.get('location') === to;
  if (!ok) bad++; console.log(ok ? 'OK  ' : 'FAIL', url, r.status, r.headers.get('location'));
}
process.exit(bad ? 1 : 0);
