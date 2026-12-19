import { JTT, JTT_TWITCH } from '../config.mjs';
import { STATUS as S, REPOS } from '../facts.mjs';
import { ext, int, links, sectionHead, facts, hero, back, backTo, more, faq, img } from '../components.mjs';

const REPO = REPOS.jaethetech;

export default [
{
  file: 'projects/jaethetech/index.html', section: 'projects', theme: 't-jae', work: 'CreativeWork',
  title: 'JaeTheTech', desc: 'JaeTheTech is my tech and gaming site, with plain-English PC guides, gaming, live streams and a Cloudflare Worker for sign-in without passwords.',
  crumbs: [['Projects', 'projects/'], ['JaeTheTech']],
  body: `${hero('Project, personal technical site', 'Jae<span class="c">The</span>Tech', 'My tech and gaming site: PC help in plain English, gaming guides and live streams. I write it in plain HTML, CSS and JavaScript, with a small Cloudflare Worker behind it so people can sign in without a password.', `<div class="actions"><a class="btn primary" href="${JTT}" target="_blank" rel="noopener noreferrer">Visit jaethetech.com</a><a class="btn secondary" href="${REPO}" target="_blank" rel="noopener noreferrer">Source on GitHub</a></div>`)}
${facts(['Status', `${S.jaethetech}, live at jaethetech.com`], ['Role', 'Solo developer'], ['Stack', 'HTML, CSS, JavaScript, Cloudflare Workers and KV'], ['Source', 'Public repository, all rights reserved'])}
<section class="section container">${sectionHead('Overview', 'What the project is')}<div class="prose"><p>The site has guides for a PC that won't start, runs badly or needs an upgrade, a gaming side with stream setup help, and two stores that aren't open yet. There's also a sign-in area with a dashboard.</p><p>If you're looking at this as an employer, the sign-in backend is the most interesting part. It's a single Cloudflare Worker, and the code is public.</p></div></section>
<section class="section muted"><div class="container">${sectionHead('Engineering', 'What the Worker does', 'The code is in worker/auth-worker.js in the public repository.')}<div class="grid g3">
<div class="card reveal"><h3>Passwordless sign-in</h3><p>Routes for sending and verifying one-time email codes, sign-up, and a GitHub sign-in flow with a short-lived state value.</p></div>
<div class="card reveal"><h3>Sessions and roles</h3><p>Session tokens, a user role route and staff add, remove and list routes, all stored in Cloudflare KV.</p></div>
<div class="card reveal"><h3>Abuse limits</h3><p>A rate limit of 10 requests per 15-minute window, and expiring entries for codes, sessions and sign-in state.</p></div>
</div><p class="fine">The Worker doesn't have automated tests yet.</p></div></section>
<section class="section container">${sectionHead('Decisions', 'Why this architecture', 'The reasons, and what each choice costs.')}<div class="grid g2">
<div class="card reveal"><h3>Plain HTML, CSS and JavaScript</h3><p>The site is a small set of mostly static pages with little shared state, so a UI framework would add maintenance without much benefit. A short Node script now builds the pages, so the header, footer and search details stay the same everywhere.</p></div>
<div class="card reveal"><h3>A Worker instead of a server</h3><p>Sign-in needs a backend, but running a server for a small site means ongoing hosting and patching. A Worker with KV keeps the backend small and inexpensive. The trade-off is Cloudflare lock-in and KV's eventual consistency.</p></div>
</div></section>
<section class="section container">${sectionHead('Evidence', 'Screenshots of the site', 'The home page as it looks now.')}<figure class="media">${img('jtt-home-2026.webp', 'The JaeTheTech home page: PC help, tech and gaming, with a list of common PC problems to pick from', 1200, 750)}</figure></section>
${more('Related project', int('projects/jaethetech/personal-ai/', 'Personal AI', 'An earlier local AI assistant'), int('projects/jae/', 'JAE', 'A separate local AI codebase with a shared aim'))}
<section class="section container">${sectionHead('Explore the site', 'Links')}
${links(ext(JTT, 'Home', 'jaethetech.com'), ext(JTT_TWITCH, 'Twitch streams', 'jaethetechgaming'), ext(JTT + '/guides/', 'PC guides', 'Fixing, building and upgrading'), ext(JTT + '/gaming/', 'Gaming', 'Guides and live streams'), ext(REPO, 'Site source', 'GitHub repository'))}</section>
${back}`,
},
{
  file: 'projects/jaethetech/personal-ai/index.html', section: 'projects', theme: 't-jae',
  title: 'Personal AI', desc: 'Personal AI: a local-first AI assistant for coding, news and daily tasks. What runs on your own PC, what needs the internet, and where the project stands.',
  crumbs: [['Projects', 'projects/'], ['JaeTheTech', 'projects/jaethetech/'], ['Personal AI']],
  body: `${hero('JaeTheTech, project', 'Personal <span class="c">AI</span>', `A local-first AI assistant for coding, market data, news and daily tasks, using local models through Ollama. It's still in development, there's nothing to download, and the code isn't public.`)}
${facts(['Status', 'In development'], ['Source', 'Not public'], ['Release', 'None yet'], ['Stack', 'Node.js, Express, WebSocket, Ollama; Tauri and PWA targets'])}
<section class="section container">${sectionHead('Local and external', 'What runs where', 'The chat stays on your PC. Live data has to come from outside.')}<div class="grid g3">
<div class="card reveal"><span class="tag">Local</span><h3>Model inference</h3><p>AI chat and code help use local models through Ollama, on your own PC.</p></div>
<div class="card reveal"><span class="tag">Needs internet</span><h3>Live market and news data</h3><p>Gold and crypto prices and multi-source news can only come from external services, so these features need an internet connection.</p></div>
<div class="card reveal"><span class="tag">Local</span><h3>Your data</h3><p>The aim is to keep everything on your machine by default. I'll write up exactly where conversations and files are stored before anyone else uses it.</p></div>
</div></section>
<section class="section muted"><div class="container">${sectionHead('Versions', 'Desktop, PWA and sync')}<div class="prose"><p>The plan has two ways to run it: a Tauri desktop app, and a web app that works on your other devices. They sync settings, conversations and files over your own local network.</p><p>Both are still work in progress, and there's no installer yet.</p></div></div></section>
<section class="section container">${sectionHead('Status', 'What is implemented and what is not')}<div class="grid g2">
<div class="card reveal"><h3>Built so far</h3><p>A seven-agent hub (coding, trading, general, personal, news, image and builder), AI chat with local Ollama models and a self-editing builder agent.</p></div>
<div class="card reveal"><h3>Still to finish</h3><p>Live market data, syncing between devices and the desktop app.</p></div>
</div></section>
<section class="section container">${sectionHead('Relationship', 'How it relates to JAE')}<div class="prose"><p><a class="text-link inline" href="{up}projects/jae/">JAE, the Jaeger Adaptive Engine</a> and Personal AI share an aim, a private AI assistant on your own hardware, but the code is separate. Personal AI uses Node.js and Ollama. JAE uses Python, FastAPI and llama.cpp, and its source is public. Neither one is finished.</p></div></section>
${faq('About Personal AI', ['Does it work offline?', 'The chat does, because the model is on your PC. Live market and news data need the internet.'], ['Does my data leave my machine?', 'The chat stays on your PC. Anything that fetches live data has to make a request to the service it comes from.'], ['Can I download it?', 'Not yet. There is no release and the code is not public.'])}
${backTo('projects/jaethetech/', 'JaeTheTech')}`,
},
];
