import { SITE } from '../config.mjs';
import { hero, cta, back, backTo, more, int, facts, faq, steps, sectionHead, img, rigPanel } from '../components.mjs';

const row = (...c) => `<tr>${c.map((x, i) => (i === 0 ? `<th scope="row">${x}</th>` : `<td>${x}</td>`)).join('')}</tr>`;

export default [
{
  file: 'projects/rig-api/index.html', section: 'projects', theme: 't-rig',
  og: 'og-rig-api.png', ogAlt: 'The Rig API live panel showing a Windows PC as Online now, with CPU, GPU and memory meters.',
  title: 'Rig API case study', desc: 'Rig API case study: a Windows tray app and a Cloudflare Worker that drive a live hardware panel on this site, with architecture and security review.',
  crumbs: [['Projects', 'projects/'], ['Rig API']],
  schema: `\n<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Rig API',
    applicationCategory: 'DeveloperApplication', operatingSystem: 'Windows 10, Windows 11',
    description: 'Live PC specs and load for a website: a Cloudflare Worker API, a Windows agent and an embeddable panel. Hosted version in early access.',
    author: { '@type': 'Person', name: 'Jaeger Stratton', url: SITE + '/' },
    offers: [['Single site', '29'], ['Done for you', '49'], ['5-site licence', '79']].map(([name, price]) => ({ '@type': 'Offer', name, price, priceCurrency: 'GBP' })),
  })}</script>`,
  body: `${hero('Project · Case study', 'Rig <span class="gradient">API.</span>', 'A small Windows tray app reports a PC\'s hardware and load to an authenticated Cloudflare Worker, and a web panel shows it live. It is the code behind the live panel on this site. A hosted version for other websites is in early access.', '<div class="actions"><a class="btn primary" href="#live">See it running <span aria-hidden="true">↓</span></a><a class="btn secondary" href="#security">Security review</a></div>')}
<section class="section container"><div class="note"><strong>Scope, stated plainly.</strong> One PC reports to one site. It is built and tested for a small personal site, not for fleets of machines or heavy traffic. Nothing here has been independently audited.</div></section>
${facts(['Type', 'Windows app + Worker API + embed'], ['Agent size', '25.5 KB (26,112 bytes)'], ['Agent memory, measured', 'About 11 MB working set, 31 MB private, one PC, one sample'], ['Runs on', 'Cloudflare Workers + Durable Objects'])}
<section class="section container pt0"><div class="two">
<div><p class="kicker">Why</p><h2 class="title">The problem.</h2></div>
<div><p>I wanted visitors to see the computer behind my projects as it really is, rather than a list of specifications I typed once and let go stale. A static page cannot know whether my PC is on, so the data has to be pushed from the PC, stored somewhere always available and read safely by a public page.</p>
<p>The constraints I set: a tiny background app, no inbound ports opened on my home network, no personal data leaving the PC, and a public page that stays honest when the PC is switched off.</p></div></div></section>
<section class="section container pt0">${sectionHead('Architecture', 'How data flows.', 'Checked against the source in <code>agent/app/RigAgent.cs</code>, <code>src/worker.mjs</code> and <code>src/rig-hub.mjs</code>.')}
<figure class="media reveal"><svg viewBox="0 0 760 140" role="img" aria-labelledby="ra-t ra-d" width="760" height="140"><title id="ra-t">Rig API architecture</title><desc id="ra-d">A Windows agent sends authenticated POST requests to the Worker. The Worker validates them and stores state in a Durable Object. A public GET endpoint, cached for two seconds, serves the snapshot to a website widget, which polls it.</desc>
<defs><marker id="raa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8c97a4"/></marker></defs>
<rect x="150" y="14" width="455" height="118" rx="8" fill="none" stroke="#263140" stroke-dasharray="5 4"/>
<g fill="#131b25" stroke="#263140"><rect x="5" y="40" width="130" height="70" rx="6"/><rect x="160" y="40" width="130" height="70" rx="6"/><rect x="315" y="40" width="130" height="70" rx="6"/><rect x="470" y="40" width="130" height="70" rx="6"/><rect x="625" y="40" width="130" height="70" rx="6"/></g>
<g stroke="#8c97a4" fill="none" stroke-width="1.5" marker-end="url(#raa)"><path d="M135 75H158"/><path d="M290 75H313"/><path d="M468 75H447"/><path d="M623 75H602"/></g>
<g fill="#e8edf2" font-family="system-ui,sans-serif" font-size="12.5" text-anchor="middle"><text x="70" y="70">Windows agent</text><text x="225" y="70">Authenticated API</text><text x="380" y="70">State storage</text><text x="535" y="70">Public read API</text><text x="690" y="70">Website widget</text></g>
<g fill="#8c97a4" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle"><text x="70" y="90">tray app · DPAPI key</text><text x="225" y="90">POST /api/rig · Bearer</text><text x="380" y="90">Durable Object</text><text x="535" y="90">GET /api/rig · 2 s cache</text><text x="690" y="90">polls every 3 s</text><text x="377" y="29">Cloudflare Worker</text></g></svg>
<figcaption class="fine">The agent pushes; the widget pulls. The agent opens only outbound HTTPS connections, so nothing on the home network is exposed.</figcaption></figure></section>
<section class="section container pt0"><div class="grid g3">
<div class="card reveal"><h3>The tray app</h3><p>A native C# app (about 25 KB) that samples CPU and memory through Windows kernel calls, hardware names through WMI and NVIDIA GPU figures through <code>nvidia-smi</code>. It samples every 5 seconds when someone is watching the site and every 15 seconds when nobody is, and backs off after errors. AMD and Intel GPU load is not reported.</p></div>
<div class="card reveal"><h3>Pairing</h3><p>While setup is switched on in Cloudflare, the app presses <strong>Get key from site</strong> and the Worker returns a random pairing key once. The app stores it with Windows DPAPI for the current user. The key is never shown on a web page. An owner can instead set a key as a Cloudflare secret.</p></div>
<div class="card reveal"><h3>Authenticated updates</h3><p>Every update carries <code>Authorization: Bearer &lt;key&gt;</code>. The Worker hashes both sides and compares them in constant time, answers 401 on a mismatch and never accepts keys shorter than 32 characters.</p></div>
<div class="card reveal"><h3>Invalid data</h3><p>Bodies over 8 KB get 413. Only whitelisted fields are kept, numbers are range-checked and text is cleaned and length-limited. If neither the specs nor the live figures survive, the Worker answers 422. Updates faster than one a second get 429.</p></div>
<div class="card reveal"><h3>If the PC is off</h3><p>The Worker treats the PC as online only if the last update was under 25 seconds ago. After that it still returns the last known specs, flagged offline, and the panel hides load and temperature rather than showing old numbers as live.</p></div>
<div class="card reveal"><h3>The panel</h3><p>This site\'s panel and the third-party embed both poll the public snapshot. Each shows loading, online, offline and unavailable states. Only the status line is announced to screen readers; the changing figures are not.</p></div>
</div></section>
<section class="section container pt0" id="live">${sectionHead('Live demonstration', 'Running now.', 'This is the real panel, reading the real Worker. If my PC is off you will see the last known specs, clearly marked.')}${rigPanel()}</section>
<section class="section container pt0"><div class="grid g2">
<figure class="media reveal">${img('rig-live-online.webp', 'The live panel showing the status Online now with this PC\'s specifications and CPU, GPU and memory meters.', 1010, 388)}<figcaption class="fine">Online. Captured from jaegergrs.com on 15 October 2026 while the agent was running.</figcaption></figure>
<figure class="media reveal">${img('rig-live-offline.webp', 'The live panel showing the status Offline with last known specifications and no live meters.', 937, 573)}<figcaption class="fine">Offline. Captured from a local test copy of the Worker after updates stopped. It uses this PC\'s real specifications but is a test instance, not the production site.</figcaption></figure>
</div></section>
<section class="section container pt0" id="security">${sectionHead('Security review', 'What the code actually does.', 'Reviewed from the implementation, not the marketing. A gap is a gap even when it is acceptable for a small personal site.')}
<div class="compare-wrap reveal" tabindex="0" role="region" aria-label="Security review table"><table class="compare"><caption class="sr-only">Security controls, what the code does and known gaps</caption><thead><tr><th scope="col">Area</th><th scope="col">Implemented</th><th scope="col">Gaps and caveats</th></tr></thead><tbody>
${row('Pairing key', '36 bytes from <code>crypto.getRandomValues</code>, base64url (288 bits). Issued once to the agent, only while <code>RIG_SETUP</code> is on.', 'The claim endpoint has no rate limit. With <code>open</code> the first caller wins; if <code>rotate</code> is left on, anyone could replace the key. Turn setup off after pairing.')}
${row('Secret storage', 'Agent: DPAPI (current user, with entropy) in <code>%APPDATA%</code>. Worker: a Cloudflare secret if <code>RIG_TOKEN</code> is set.', 'A site-generated key sits unhashed in Durable Object storage. Malware running as the same Windows user could use DPAPI to read the agent key.')}
${row('Authentication', 'Bearer key of 32+ characters, hashed and compared in constant time. 401 with <code>WWW-Authenticate</code>.', 'One shared key, no per-device identity, and no lock-out after repeated failures. Brute force is impractical for generated keys, but a short owner-chosen <code>RIG_TOKEN</code> is only as strong as its owner.')}
${row('Rate limiting', 'One accepted update per second, then 429.', 'Applied after authentication and shared globally. Not applied to the claim endpoint or to failed attempts. Reads are only protected by a 2 second edge cache.')}
${row('Data validation', 'Field whitelist, numeric ranges, cleaned and length-limited strings, 8 KB cap, 422 on junk.', 'When a request has no <code>Content-Length</code>, the body is read before the size limit is applied.')}
${row('State management', 'One Durable Object holds the latest snapshot and specs.', 'A single global instance for a single machine. No history is kept.')}
${row('Error responses', 'Short JSON codes, no stack traces.', '<code>not_configured</code> and <code>already_claimed</code> reveal whether a key has been set.')}
${row('Cross-origin access', 'None by default. An optional <code>RIG_EMBED_ORIGINS</code> setting allows named sites (or <code>*</code>) to read the public GET snapshot. POST never gets CORS headers.', 'Found during this review: without it the embed was blocked by the browser on any other site. Fixed in this pass and tested. The snapshot is public, so listing origins controls who can read it from a browser, not who can read it at all.')}
${row('Logging', 'The Rig code path logs no keys or request bodies.', 'Cloudflare observability is switched on for the Worker and records request metadata. I have not audited exactly what it retains.')}
${row('Transport', 'HTTPS through Cloudflare with HSTS. The agent refuses plain <code>http://</code> except for localhost.', 'No certificate pinning.')}
${row('Replay and brute force', 'TLS protects a request in transit. A replayed request could only submit already-sanitised readings, within the rate limit.', 'No nonce or timestamp, so a stolen key stays valid until it is rotated.')}
</tbody></table></div>
<p class="fine">Automated checks for most of these controls are in <code>scripts/test-worker.mjs</code> (run by <code>npm test</code>). No penetration test or third-party audit has been carried out.</p></section>
<section class="section container pt0"><div class="two">
<div><p class="kicker">Limits</p><h2 class="title">Current scale and limits.</h2></div>
<div><ul class="ticks"><li><span>One machine to one site, through one global Durable Object.</span></li><li><span>The agent is Windows only. GPU load, temperature, clock, power and fan come from <code>nvidia-smi</code>, so only NVIDIA GPUs report them.</span></li><li><span>Published specs include CPU, GPU and driver, memory, board maker and model, operating system build and storage totals. No files, network details or personal data are sent.</span></li><li><span>Tested with the Worker test script, a local agent dry run and the live site. Not load tested.</span></li><li><span>Memory and CPU figures are a single measurement on one PC, not a benchmark.</span></li></ul></div></div></section>
<section class="section container pt0"><div class="note"><strong>A hosted version, in early access.</strong> The same code is being turned into a service for other sites: each site gets a site ID and one line of HTML, and the Windows app pairs with a one-time code. It is sold per site, by enquiry only, and is not yet open to customers. See the <a class="text-link inline" href="{up}projects/rig-api/install/">install guide</a>, <a class="text-link inline" href="{up}projects/rig-api/what-you-get/">what you get</a> and <a class="text-link inline" href="{up}projects/rig-api/pricing/">early access</a>.</div></section>
${more('More on the Rig API.', int('projects/rig-api/install/', 'Install', 'Deploy, pair and embed'), int('projects/rig-api/what-you-get/', 'What you get', 'The kit, and its limits'), int('projects/rig-api/pricing/', 'Early access', 'Enquiry only, no prices yet'))}
${cta('Questions about<br>the Rig API?', 'Ask about the design, the code or whether it suits your site.')}
${back}`,
},
{
  file: 'projects/rig-api/install/index.html', section: 'projects', theme: 't-rig',
  title: 'Rig API install guide', desc: 'How the hosted Rig API is set up for a website: a site ID, one embed line, the Rig Agent Windows app and a one-time pairing code. Early access.',
  crumbs: [['Projects', 'projects/'], ['Rig API', 'projects/rig-api/'], ['Install']],
  body: `${hero('Rig API · Install', 'Set up in <span class="gradient">six steps.</span>', 'The hosted Rig API is set up for you during early access. These are the steps, in the order they happen, and what you do at each one.')}
<section class="section container"><div class="note"><strong>Early access, not self-serve.</strong> I create each site for now. This page is not a sign-up, and the service is not yet open to customers. To enquire, use the <a class="text-link inline" href="{up}contact/">contact page</a>.</div></section>
${steps('Order of work', 'Six steps.', 'Enquire on the contact page. I create your site, which gets a site ID and a site owner key. The owner key is shown once, so keep it private.', 'Paste one line into your website where you want the panel to appear. Use the embed code below with your own site ID.', 'Install <strong>Rig Agent</strong> on the PC. It is a per-user Windows installer, so it needs no administrator rights.', 'On your site\'s owner page, make a pairing code. It looks like RIG-XXXX-XXXX, works once and expires after 15 minutes.', 'Open Rig Agent, choose Connect and paste the code. The tray icon turns green when the PC is reporting.', 'Open your website. The panel shows <strong>Online</strong> within a few seconds. Switch the PC off, and it should show <strong>Offline</strong> after about 25 seconds.')}
<section class="section container pt0"><div class="two">
<div><p class="kicker">Step 2</p><h2 class="title">The embed line.</h2></div>
<div><pre class="code" tabindex="0" role="region" aria-label="Embed code"><code>&lt;div data-rig-site="SITE_ID"&gt;&lt;/div&gt;
&lt;script src="https://rig.jaegergrs.com/embed.js" async&gt;&lt;/script&gt;</code></pre>
<ul class="ticks"><li><span><code>SITE_ID</code> is the public site ID from your owner page. It is not secret, but the owner key is.</span></li><li><span>Options on the <code>div</code>: <code>data-theme="dark"</code> or <code>"light"</code>, <code>data-accent="#hex"</code> and <code>data-compact</code>.</span></li><li><span>Add your website's address to the allowed origins on the owner page. Browsers only read the panel from the origins you list.</span></li></ul></div></div></section>
<section class="section container pt0"><div class="two">
<div><p class="kicker">Tray icon</p><h2 class="title">Reading the colours.</h2></div>
<div><ul class="ticks"><li><span><strong>Green:</strong> online and reporting.</span></li><li><span><strong>Orange:</strong> cannot reach the service, or no key yet. Retrying.</span></li><li><span><strong>Red:</strong> the pairing key was rejected. Make a new pairing code and connect again.</span></li><li><span><strong>Grey:</strong> starting up.</span></li></ul></div></div></section>
<section class="section container pt0"><div class="two">
<div><p class="kicker">Status</p><h2 class="title">Where this stands.</h2></div>
<div><ul class="ticks"><li><span><strong>Specified and in early access.</strong> The design covers sites, pairing codes, devices, origins and the public snapshot.</span></li><li><span><strong>The reference code</strong> that runs the panel on this site is the Rig API case study. The multi-site hosted service is still being built.</span></li><li><span><strong>Not tested here:</strong> a customer site with a strict Content Security Policy, other browsers, and more than one site per PC.</span></li></ul></div></div></section>
${faq('Install questions.', ['What happens when my PC is off?', 'The panel shows Offline after about 25 seconds without an update. It keeps the last known specs, labels them as such and hides load and temperature.'], ['Why does the panel not appear on my website?', 'Check that the embed line has your site ID and the full script address, and that your website is on the allowed origins list on your owner page.'], ['Can one PC feed more than one site?', 'Yes. Rig Agent can connect to several sites. Each site keeps its own owner key, devices, origins and data.'], ['Is the pairing code safe to share?', 'It works once and expires after 15 minutes. Do not share your site owner key, which is separate and never needed on the PC.'])}
${backTo('projects/rig-api/', 'Rig API case study')}`,
},
{
  file: 'projects/rig-api/pricing/index.html', section: 'projects', theme: 't-rig',
  title: 'Rig API pricing and early access', desc: 'Rig API early access: sold per site, by enquiry only. No prices are set yet, and there is no checkout or subscription. Enquire to ask about a site.',
  crumbs: [['Projects', 'projects/'], ['Rig API', 'projects/rig-api/'], ['Pricing']],
  body: `${hero('Rig API · Early access', 'Enquire, <span class="gradient">no prices yet.</span>', 'The hosted Rig API is sold per site. No prices are set and there is no checkout. Enquire, and I will reply with what is available and what it would cost.')}
<section class="section container"><div class="note">The Rig API is first a portfolio project. Read the <a class="text-link inline" href="{up}projects/rig-api/">case study</a> and the <a class="text-link inline" href="{up}projects/rig-api/install/">install guide</a> before you enquire.</div></section>
<section class="section container pt0"><h2 class="sr-only">How it is sold</h2><div class="grid g3">
<div class="card reveal"><h3>Per site</h3><p>Each site gets its own site ID, owner key, devices, allowed origins and data. One PC can connect to several sites.</p></div>
<div class="card reveal"><h3>Early access</h3><p>Enquiry only. I set up each site while the service is in early access, and it is not yet open to customers.</p></div>
<div class="card reveal"><h3>Price</h3><p>Not set. Any price or term will be stated in writing before you agree to anything.</p></div>
</div></section>
<section class="section container pt0"><div class="compare-wrap reveal" tabindex="0" role="region" aria-label="Sales status"><table class="compare"><caption class="sr-only">Sales status of the hosted Rig API</caption><thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead><tbody>
${row('Sites', 'Each site is separate')}
${row('Setup', 'Done for you during early access')}
${row('Price', 'Not set')}
${row('Checkout', 'None. Enquire instead')}
</tbody></table></div></section>
${faq('Before you enquire.', ['Is there a subscription?', 'Nothing is on sale yet, so there are no subscription terms. Any terms will be stated in writing first.'], ['Can I pay online now?', 'No. There is no checkout. Send an enquiry from the contact page and I will reply.'], ['Will it work for a large server or a busy site?', 'Probably not yet. It is made for small sites and reports one PC to its sites. Ask first if you need more.'])}
${cta('Interested in early access?', 'Tell me about your site and what you want to show. I will say whether it fits and reply about early access.')}
${backTo('projects/rig-api/', 'Rig API case study')}`,
},
{
  file: 'projects/rig-api/what-you-get/index.html', section: 'projects', theme: 't-rig',
  title: 'Rig API: what you get and limits', desc: 'What the hosted Rig API includes per site: a site ID and embed line, Rig Agent for Windows, pairing codes, and exactly what it shares from your PC.',
  crumbs: [['Projects', 'projects/'], ['Rig API', 'projects/rig-api/'], ['What you get']],
  body: `${hero('Rig API · The service', 'What you get, <span class="gradient">and what is not.</span>', 'What the early-access service includes for each site, exactly what it shares from your PC, and its limits.')}
<section class="section container"><div class="two">
<div><p class="kicker">Included</p><h2 class="title">Per site.</h2></div>
<div><ul class="ticks"><li><span>A site ID and a one-line embed for your website. Each site has its own owner key, devices, allowed origins and data.</span></li><li><span><strong>Rig Agent</strong>, a per-user Windows installer with a Start menu shortcut and an optional start with Windows. The pairing key is stored with Windows DPAPI.</span></li><li><span>Pairing codes made on your owner page. Each works once and expires after 15 minutes.</span></li><li><span>A live panel in light or dark theme with an accent colour you choose. It sits in its own shadow DOM, so it does not clash with your site's CSS.</span></li><li><span>An owner page to make pairing codes, see and revoke devices, and edit allowed origins (up to 10).</span></li><li><span>Set-up help as agreed when you enquire.</span></li></ul></div></div></section>
<section class="section container pt0"><div class="two">
<div><p class="kicker">Privacy</p><h2 class="title">What is shared.</h2></div>
<div><ul class="ticks"><li><span><strong>Shared:</strong> hardware names (processor, graphics, memory, board and operating system build), load, temperatures, memory use and storage totals.</span></li><li><span><strong>Never shared:</strong> the PC name, your Windows username, IP address, serial numbers or any files.</span></li><li><span>The service filters the data again when it arrives, using the same short list of fields.</span></li><li><span>The live snapshot can be read by anyone who has your site ID. Browsers only read it from the origins you list.</span></li></ul>
<p class="fine">The full review, including the gaps, is in the <a class="text-link inline" href="{up}projects/rig-api/#security">case study</a>.</p></div></div></section>
<section class="section container pt0"><div class="note"><strong>Limits, stated plainly:</strong> one PC can serve several sites, but the agent is Windows only. GPU statistics need an NVIDIA card with <code>nvidia-smi</code>. It is not built for large fleets or heavy traffic, it has no uptime guarantee and it has not been independently audited. It is not yet open to customers; early access is by enquiry.</div></section>
${backTo('projects/rig-api/', 'Rig API case study')}`,
},
];
