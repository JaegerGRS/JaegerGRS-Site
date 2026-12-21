// How emails to the site's addresses are read: the person's own words, without the earlier emails underneath, and
// never slow, even for an email built to be (the "ReDoS" trick). Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// cloudflare:workers only exists on Cloudflare
registerHooks({ resolve: (name, context, next) => name === 'cloudflare:workers' ? { url: 'data:text/javascript,export class DurableObject{constructor(ctx,env){this.ctx=ctx;this.env=env}}', shortCircuit: true } : next(name, context) });
const { plainText, newWords } = await import('../src/lib/email-receive.mjs');
const read = (email) => newWords(plainText(email));

test('the earlier emails underneath a reply are left out', () => {
  assert.equal(read({ text: 'Hi Jae,\n\nThanks for the reply.\n\nOn Mon, 21 Dec 2026 at 10:02, Jae <contact@jaethetech.com> wrote:\n> Hello\n> there' }), 'Hi Jae,\n\nThanks for the reply.');
  assert.equal(read({ text: 'Sounds good.\n\nOn Mon, 21 Dec 2026 at 10:02, Jaeger Stratton\n<contact@jaethetech.com> wrote:\n\n> Earlier words' }), 'Sounds good.');
  assert.equal(read({ text: 'Merci !\n\nLe 21 déc. 2026 à 10:02, Jae <contact@jaethetech.com> a écrit :\n> Bonjour' }), 'Merci !');
  assert.equal(read({ text: 'See below\r\n\r\n-----Original Message-----\r\nFrom: someone' }), 'See below');
  assert.equal(read({ text: 'Short answer\n\n> quoted one\n> quoted two\n\n' }), 'Short answer');
});

test('words that only look like a reply line are kept', () => {
  assert.equal(read({ text: 'on monday i wrote: something in the middle\nand more' }), 'on monday i wrote: something in the middle\nand more');
  assert.equal(read({ text: '> starts quoted\nthen my words' }), '> starts quoted\nthen my words');
  assert.equal(read({ text: 'Only a quote line\nOn Tue, 1 Dec 2026, A <a@b.co> wrote:' }), 'Only a quote line\nOn Tue, 1 Dec 2026, A <a@b.co> wrote:');
});

test('web-style emails become plain words, with real link addresses shown', () => {
  const html = '<html><head><title>T</title><style>p{color:red}</style></head><body><p>Hello&nbsp;there &amp; you</p><div>Two</div><br>Three<script>alert(1)</script><a href="https://jaegergrs.com/x">see this</a></body></html>';
  assert.equal(read({ html }), 'Hello there & you\n Two\n\nThree  see this (https://jaegergrs.com/x)');
  assert.equal(read({ html: 'Unclosed <title>still shown' }), 'Unclosed  still shown');
});

test('an email built to be slow is still read quickly', () => {
  const attacks = [
    { html: '<style'.repeat(80_000) },
    { html: '<'.repeat(400_000) },
    { html: `<p>${' '.repeat(400_000)}x</p>` },
    { text: `a${'\n'.repeat(200_000)}x` },
    { text: `a${'\n>'.repeat(100_000)}\nx` },
    { text: `a\n${'On '.repeat(60_000)}` },
  ];
  for (const email of attacks) {
    const started = performance.now(); read(email);
    assert.ok(performance.now() - started < 500, `took ${Math.round(performance.now() - started)} ms`);
  }
});
