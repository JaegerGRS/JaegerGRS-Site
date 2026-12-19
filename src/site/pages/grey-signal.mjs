import { YT, TWITCH, GREYSIGNAL } from '../config.mjs';
import { STATUS as S } from '../facts.mjs';
import { ext, int, links, sectionHead, hero, back, backTo, more, facts, img, faq, steps } from '../components.mjs';

const GS_LOGO = img('grey-signal-logo.webp', 'Grey Signal logo', 160, 160, 'logo-badge hero-logo');
// The website is live at its HTTPS address. Link only that address.
const WEB_APP = `<a class="text-link inline" href="${GREYSIGNAL}" target="_blank" rel="noopener noreferrer">Grey Signal website: greysignal.uk</a>`;

export default [
{
  file: 'projects/grey-signal/index.html', section: 'projects', theme: 't-grey', work: 'CreativeWork',
  title: 'Grey Signal', desc: 'The engineering behind the Grey Signal gaming channel: a Cloudflare website with live stream status, a C# Windows app, a Node.js engine and live PC stats.',
  crumbs: [['Projects', 'projects/'], ['Grey Signal']],
  body: `${hero('Project, website, app and infrastructure, 2026', 'Grey <span class="c">Signal</span>', 'The engineering behind my gaming channel: a website on Cloudflare that knows when I am live, a C# Windows control app, an installer, a Node.js site engine and live PC stats.', `<div class="actions"><a class="btn primary" href="{up}projects/grey-signal/build/">How it is built</a><a class="btn secondary" href="${YT}" target="_blank" rel="noopener noreferrer">YouTube</a><a class="btn secondary" href="${TWITCH}" target="_blank" rel="noopener noreferrer">Twitch</a></div>`, GS_LOGO)}
<section class="section container"><figure class="media reveal">${img('grey-signal-banner.webp', 'Grey Signal channel banner: tactical operator, helicopter and mountains with the GS logo', 1920, 520, '', { small: ['grey-signal-banner-900.webp', 900] })}</figure></section>
${facts(['Type', 'Engineering project'], ['Status', S.greySignal], ['Role', 'Designer and developer'], ['Website', `<a class="text-link inline" href="${GREYSIGNAL}" target="_blank" rel="noopener noreferrer">greysignal.uk</a>`])}
<section class="section container pt0">${sectionHead('What I built', 'The engineering behind a channel')}<div class="grid g3">
<div class="card reveal"><h3>The website</h3><p>Home, videos, ops, guides, a live rig page, about and contact. The character on the home page sleeps until I go live.</p></div>
<div class="card reveal"><h3>C# Windows control app</h3><p>Runs and manages the site engine on my PC and reports the PC's specs and load.</p></div>
<div class="card reveal"><h3>Windows installer</h3><p>An .msi installer for the app, built with WiX.</p></div>
<div class="card reveal"><h3>Node.js site engine</h3><p>The first version. It serves the site from my own PC, handles the contact form, stores data in SQLite and has a local-only admin area.</p></div>
<div class="card reveal"><h3>Cloudflare Worker</h3><p>Runs the live site with a D1 database, and checks whether I'm streaming so the status and the mood are real.</p></div>
<div class="card reveal"><h3>Live rig telemetry</h3><p>Specs, load and temperatures that grew into the <a class="text-link inline" href="{up}projects/rig-api/">Rig API</a>.</p></div>
<div class="card reveal"><h3>Guides and security notes</h3><p>Six written guides covering local running, Cloudflare, security and hosting options.</p></div>
<div class="card reveal"><h3>Branding and graphics</h3><p>Logo, banner, welcome art and channel panels, shown on the channel page.</p></div>
</div></section>
<section class="section muted"><div class="container">${sectionHead('Working and prepared', 'What is live, and what is not')}
<div class="specs-cols">
<div><h3>Live now</h3><p>greysignal.uk on Cloudflare, the live stream status, the Windows app and a built MSI installer.</p></div>
<div><h3>Built, but not in use</h3><p>The Node.js engine that ran the first version from my PC, a Cloudflare Tunnel for it, home hosting with HTTPS, and a Docker setup for a rented server. The code and guides are there if I ever need them.</p></div>
</div>
<div class="note">The site moved from my PC to Cloudflare in December 2026, and every page now loads over HTTPS.</div></div></section>
${more('More on Grey Signal', int('projects/grey-signal/build/', 'Architecture and build', 'Diagram, screenshots, decisions and HTTPS'), int('projects/grey-signal/channel/', 'The channel', 'Supporting creative work'))}
<section class="section container">${sectionHead('Explore the channel', 'Watch and follow')}
${links(ext(GREYSIGNAL, 'Grey Signal website', 'greysignal.uk'), ext(YT + '/videos', 'YouTube videos', '@GreySignalYT'), ext(YT + '/shorts', 'YouTube shorts', '@GreySignalYT'), ext(TWITCH, 'Twitch', 'grey_signal'))}
<p class="fine">${WEB_APP}</p></section>
${back}`,
},
{
  file: 'projects/grey-signal/build/index.html', section: 'projects', theme: 't-grey',
  title: 'Grey Signal: how it is built', desc: 'How the Grey Signal website is built: a Cloudflare Worker with live stream status, a live rig page, a C# Windows control app and a Node.js engine.',
  crumbs: [['Projects', 'projects/'], ['Grey Signal', 'projects/grey-signal/'], ['Build']],
  body: `${hero('Grey Signal, the build', 'What is in <span class="c">the site</span>', 'How the parts fit together, why I chose them, and how the site moved from my PC to Cloudflare.', '', GS_LOGO)}
<section class="section container"><div class="two">
<div><p class="kicker">Features</p><h2 class="title">Built end to end</h2></div>
<div><ul class="ticks"><li><span>Multi-page layout: home, videos, ops, guides, rig, about and contact.</span></li><li><span>A rig page that refreshes itself with specs, load and temperatures.</span></li><li><span>Responsive design, metadata, social cards and accessibility basics.</span></li><li><span>A Windows app (C#) that runs and manages the site, with an .msi installer.</span></li><li><span>A Cloudflare Worker that runs the live site (D1, email, live stats), and a Node.js engine that can run it from a PC or a rented server.</span></li></ul>
<div class="note">The rig page shares hardware details only: no personal information, files or network details. </div></div></div></section>
${facts(['Authored source', '91 files, about 8,500 lines'], ['Parts', 'C# app, Node engine, Cloudflare Worker, site, installer'], ['File dates', '7 to 14 October 2026'], ['Guides', '6 written guides'])}
<section class="section container pt0"><p class="fine">I counted this from my source backup, excluding generated bundles, lockfiles, images and fonts. An earlier version of this page said "130+ files, about 62,000 lines". That figure included generated files and was wrong. Line counts show size, not quality. File dates are a rough guide to the build period.</p></section>
<section class="section container pt0">${sectionHead('Architecture', 'How the parts connect', 'Solid arrows are live today. Dashed arrows are the first, self-hosted version.')}
<figure class="media reveal"><svg viewBox="0 0 720 330" role="img" aria-labelledby="gs-arch-t gs-arch-d" width="720" height="330"><title id="gs-arch-t">Grey Signal architecture</title><desc id="gs-arch-d">The C# Windows app runs the Node.js engine on my PC and collects rig telemetry, which the engine receives. The engine serves the website and stores data in SQLite. Visitors reach the site over HTTPS from a Cloudflare Worker with a D1 database. The first, self-hosted route and a Cloudflare Tunnel are drawn dashed.</desc>
<defs><marker id="gsa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#b9b9c4"/></marker></defs>
<g fill="#16161a" stroke="#3d3d48"><rect x="10" y="20" width="200" height="70" rx="6"/><rect x="260" y="20" width="200" height="70" rx="6"/><rect x="510" y="20" width="200" height="70" rx="6"/><rect x="260" y="140" width="200" height="70" rx="6"/><rect x="10" y="140" width="200" height="70" rx="6"/><rect x="510" y="140" width="200" height="70" rx="6"/><rect x="510" y="250" width="200" height="60" rx="6" stroke-dasharray="5 4"/></g>
<g fill="#ececf0" font-family="system-ui,sans-serif" font-size="14" text-anchor="middle"><text x="110" y="52">C# Windows app</text><text x="360" y="52">Node.js engine</text><text x="610" y="52">Website (visitors)</text><text x="360" y="172">SQLite data</text><text x="110" y="172">Rig telemetry</text><text x="610" y="172">Cloudflare Worker</text><text x="610" y="278">Cloudflare Tunnel</text></g>
<g fill="#b9b9c4" font-family="system-ui,sans-serif" font-size="12" text-anchor="middle"><text x="110" y="72">runs and manages</text><text x="360" y="72">first version, on my PC</text><text x="610" y="72">HTTPS, greysignal.uk</text><text x="360" y="192">on this PC</text><text x="110" y="192">specs and load</text><text x="610" y="192">+ D1 database, email</text><text x="610" y="298">HTTPS without open ports</text></g>
<g stroke="#b9b9c4" fill="none" stroke-width="1.5" marker-end="url(#gsa)"><path d="M210 55H258"/><path d="M610 140V92"/><path d="M360 90V138"/><path d="M110 92V138"/><path d="M210 175H258"/></g>
<g stroke="#b9b9c4" fill="none" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#gsa)"><path d="M460 55H508"/><path d="M460 80H485V280H508"/></g></svg>
<figcaption class="fine">Diagram drawn from the project's code and guides. It shows relationships only, with no figures.</figcaption></figure></section>
<section class="section muted"><div class="container">${sectionHead('Decisions', 'Why these technologies')}<div class="grid g3">
<div class="card reveal"><h3>C# for the Windows app</h3><p>It uses the compiler that ships with Windows, so I need no extra tools to build the app. It can also read hardware details through Windows management interfaces.</p></div>
<div class="card reveal"><h3>Node.js for the engine</h3><p>One language across the engine and the web pages. The built-in SQLite module means there are only a few dependencies.</p></div>
<div class="card reveal"><h3>Cloudflare for reach</h3><p>Workers, D1 and a Tunnel keep the site online day and night over HTTPS, without opening any ports on my router.</p></div>
</div></div></section>
<section class="section container">${sectionHead('Evidence', 'Screenshots', 'The current home page and the live rig page.')}<div class="grid g2">
<figure class="reveal">${img('gs-home-2026.webp', 'The Grey Signal home page, with the sleeping operator beside the headline Good comms, bad decisions', 1200, 750)}<figcaption class="fine">Website home page.</figcaption></figure>
<figure class="reveal">${img('gs-site-rig.webp', 'The Grey Signal live rig page listing processor, graphics and memory specifications', 1200, 750)}<figcaption class="fine">Live rig page.</figcaption></figure>
</div></section>
${steps('Hosting', 'Three ways to run it', '<strong>On Cloudflare:</strong> what runs the site today. The Worker, D1, email and live stats stay online when my PC is off.', '<strong>On my PC:</strong> the first version, free and private. The guides show how to reach it through a Cloudflare Tunnel.', '<strong>On a rented server:</strong> the Node engine in Docker behind Caddy. Written up, not in use.')}
<section class="section muted"><div class="container">${sectionHead('Security', 'HTTPS and clean addresses')}<div class="prose"><p>Every http:// address now forwards to https://, and browsers are told to remember that. Old addresses that ended in .html forward to the clean ones, so links people saved still work.</p><p>The admin area needs its own sign-in, and the rig page only ever receives hardware names and load numbers.</p></div></div></section>
${faq('Build questions', ['Is the site on HTTPS?', 'Yes. It runs on Cloudflare, and every http:// address forwards to https://.'], ['Where can I see Grey Signal now?', 'On YouTube and Twitch, linked from this page, and on the website at greysignal.uk. Its home page shows when the channel is live.'], ['Does the rig page share personal data?', 'No. It shares hardware names and load numbers only: no personal information, files or network details.'])}
<section class="section container pt0">${links(ext(YT, 'YouTube', '@GreySignalYT'), ext(TWITCH, 'Twitch', 'grey_signal'), int('projects/rig-api/#live', 'Live rig panel', 'The same idea, running on this site'))}</section>
${backTo('projects/grey-signal/', 'Grey Signal')}`,
},
{
  file: 'projects/grey-signal/channel/index.html', section: 'projects', theme: 't-grey',
  title: 'Grey Signal: the channel', desc: 'Grey Signal is a tactical-shooter and FPS channel on YouTube and Twitch: operations, teamwork and games that punish overconfidence.',
  crumbs: [['Projects', 'projects/'], ['Grey Signal', 'projects/grey-signal/'], ['Channel']],
  body: `${hero('Grey Signal, the channel', 'Come for <span class="c">the game</span>', 'Tactical shooters, FPS games and operations. If a game rewards teamwork and punishes overconfidence, it has probably made the list.', `<div class="actions"><a class="btn secondary" href="${YT}" target="_blank" rel="noopener noreferrer">YouTube</a><a class="btn secondary" href="${TWITCH}" target="_blank" rel="noopener noreferrer">Twitch</a></div>`, GS_LOGO)}
<section class="section container"><figure class="media reveal">${img('grey-signal-welcome.webp', 'Welcome to Grey Signal: tactical shooters and FPS games', 1400, 788, '', { small: ['grey-signal-welcome-700.webp', 700] })}</figure>
<p class="fine">Content may include fictional violence, warfare, blood and strong language. Viewer discretion is advised.</p></section>
<section class="section container pt0">${sectionHead('Channel panels', 'The Grey Signal look')}<div class="panels reveal">${img('gs-panel-about.webp', 'About Grey: operator profile covering tactical FPS, extraction shooters and solo operations', 350, 190)}${img('gs-panel-rules.webp', 'Stream rules: be respectful, no hate or slurs, no spoilers or backseating, no self-promo or NSFW', 350, 190)}${img('gs-panel-support.webp', 'Support: subs, bits and tips are optional, and watching helps the most', 350, 190)}${img('gs-panel-socials.webp', 'Socials: all links attached, follow for updates', 350, 190)}</div></section>
<section class="section container pt0">${links(ext(GREYSIGNAL, 'Grey Signal website', 'greysignal.uk'), ext(YT + '/videos', 'YouTube videos', '@GreySignalYT'), ext(YT + '/shorts', 'YouTube shorts', '@GreySignalYT'), ext(TWITCH, 'Twitch', 'grey_signal'))}</section>
${backTo('projects/grey-signal/', 'Grey Signal')}`,
},
];
