import { hero, cta, sectionHead, int, links, facts } from '../components.mjs';

const a = (href, label) => `<a class="text-link inline" href="{up}${href}">${label}</a>`;
const row = (...c) => `<tr>${c.map((x, i) => (i === 0 ? `<th scope="row">${x}</th>` : `<td>${x}</td>`)).join('')}</tr>`;
const table = (label, head, rows) => `<div class="compare-wrap reveal" tabindex="0" role="region" aria-label="${label}"><table class="compare"><caption class="sr-only">${label}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const list = (...items) => `<ul class="ticks">${items.map(i => `<li><span>${i}</span></li>`).join('')}</ul>`;
const block = (kicker, title, inner, id = '') => `<section class="section container pt0"${id ? ` id="${id}"` : ''}><div class="two"><div><p class="kicker">${kicker}</p><h2 class="title">${title}</h2></div><div>${inner}</div></div></section>`;

export default [
{
  file: 'expertise/index.html', section: 'expertise',
  title: 'Expertise', desc: 'Skills by area, each linked to the project that shows it: hardware and systems, Windows support, software development, and privacy and security.',
  crumbs: [['Expertise']],
  body: `${hero('Capabilities', 'What I can do, and the proof', 'Each area links to the work that shows it. I have not rated myself with percentages or stars, so judge the work instead.')}
<section class="section container"><h2 class="sr-only">Areas of expertise</h2><div class="grid g2">
<a class="card t-hw reveal" href="{up}expertise/hardware/"><div class="card-top"><span class="icon">▣</span><span class="num">01 / Hardware &amp; systems</span></div><h3>Hardware &amp; Systems</h3><p>I assemble PCs, check that parts are compatible, maintain them, diagnose faults and look at cooling and stability.</p><span class="go">Method and evidence</span></a>
<a class="card t-hw reveal" href="{up}expertise/hardware/#windows"><div class="card-top"><span class="icon">▤</span><span class="num">02 / IT support</span></div><h3>IT Support &amp; Windows</h3><p>I set up and configure Windows, sort out drivers, troubleshoot, help with applications and keep systems maintained.</p><span class="go">Windows support</span></a>
<a class="card t-jae reveal" href="{up}expertise/development/"><div class="card-top"><span class="icon">{ }</span><span class="num">03 / Software</span></div><h3>Software Development</h3><p>Frontend work, Node.js, APIs and desktop software, in the languages I have actually shipped code in.</p><span class="go">Decisions and evidence</span></a>
<a class="card t-jae reveal" href="{up}expertise/development/#security-infrastructure"><div class="card-top"><span class="icon">◈</span><span class="num">04 / Security</span></div><h3>Privacy, Security &amp; Infrastructure</h3><p>I deploy on Cloudflare, build privacy-focused software, configure things safely and think about security as I build.</p><span class="go">Infrastructure and security</span></a>
</div></section>
<section class="section container pt0">${sectionHead('Skills', 'Where each skill shows up', 'Only things that appear in a project on this site. Follow the links to check.')}
${table('Skills demonstrated in projects', ['Skill', 'Demonstrated in'], [
  row('Responsive HTML, CSS and JavaScript', `${a('', 'This site')} (generated static pages, tested at 320px and 1280px) and ${a('projects/jaethetech/', 'JaeTheTech')}`),
  row('Node.js', `The static site generator and test scripts behind this site, and the Node site engine in ${a('projects/grey-signal/build/', 'Grey Signal')}`),
  row('APIs and Cloudflare Workers', `${a('projects/rig-api/', 'Rig API')} (authenticated API, Durable Object state) and the contact form Worker on this site`),
  row('C# and Windows desktop software', `The ${a('projects/rig-api/', 'Rig API tray app')} (WMI, DPAPI, start with Windows) and the Grey Signal control app`),
  row('Python and local AI', `The ${a('projects/story-ai/', 'YouTube AI Story')} pipeline (Ollama, XTTS, FFmpeg) and the ${a('projects/jae/', 'JAE')} backend`),
  row('PC hardware and Windows support', `${a('projects/hardware/', 'PC Hardware')}. No repair case studies are published yet.`),
  row('Security-minded engineering', `The ${a('projects/rig-api/#security', 'Rig API security review')}, which lists gaps as well as controls`),
])}
<div class="card reveal mt-icon"><h3>Used in experiments</h3><p>Tauri desktop shells, local language and voice models through Ollama and XTTS, and FFmpeg rendering. They appear in ${a('projects/jae/', 'JAE')}, ${a('projects/jaethetech/personal-ai/', 'Personal AI')} and ${a('projects/story-ai/', 'YouTube AI Story')}, whose status pages say how far each has got.</p></div>
</section>
<section class="section muted"><div class="container"><div class="two"><div><p class="kicker">Approach</p><h2 class="title">How I make changes</h2></div>
<div class="timeline"><div><b>01</b><h3>Understand the limit</h3><p>What is failing, what actually matters, and what must not break along the way?</p></div><div><b>02</b><h3>Make the smallest useful change</h3><p>I would rather have clear code that is easy to maintain than another layer of complexity.</p></div><div><b>03</b><h3>Check it works</h3><p>I test the outcome, check what changed and write it down for next time.</p></div></div></div></div></section>
${cta('Have a problem<br>that needs solving?', 'I am interested in IT support, PC assembly, troubleshooting and development work.')}`,
},

{
  file: 'expertise/hardware/index.html', section: 'expertise', theme: 't-hw',
  title: 'Hardware, Systems & Windows', desc: 'Diagnostic method, verification practice and evidence for PC hardware, Windows setup and IT support, with links to the hardware project.',
  crumbs: [['Expertise', 'expertise/'], ['Hardware & systems']],
  body: `${hero('Expertise, hardware, systems and Windows', 'Hardware, systems <span class="c">&amp; Windows</span>', 'I have assembled PCs, diagnosed faults and supported Windows, learning on my own machines since 2016. I focus on finding the cause and proving the fix.', `<div class="actions"><a class="btn primary" href="{up}projects/hardware/">PC hardware project</a><a class="btn secondary" href="{up}projects/rig-api/">Live telemetry case study</a></div>`)}
${facts(['Started', '2016'], ['Evidence', 'Project page and live telemetry'], ['Case studies', 'None published yet'], ['Ratings', 'None, by design'])}
${block('Method', 'How I diagnose a fault', `<ol class="steps-list"><li><strong>Pin down the symptom.</strong> When it happens, how often, and what changed beforehand.</li><li><strong>Check the cheap things first.</strong> Seating, power and cables, then temperatures and event logs.</li><li><strong>Change one thing at a time.</strong> I swap or remove one part, retest, and write down the result.</li><li><strong>Isolate the layer.</strong> Hardware, firmware, driver, operating system or application.</li><li><strong>Fix, then confirm.</strong> Repeat the scenario that failed.</li></ol>`)}
${block('Verification', 'How I confirm it worked', list('I reproduce the symptom before the change, so I have something to compare against.', 'Afterwards I repeat the same scenario, under load if heat or stability was the problem.', 'I record temperatures and behaviour before and after, rather than going on feel.', 'I keep notes on what changed, so a regression can be traced.'))}
${block('Windows', 'IT support and Windows', `<p>I install and configure Windows, manage drivers and peripherals, support common applications and do routine maintenance. The strongest public proof is software that works closely with Windows. The ${a('projects/rig-api/', 'Rig API tray app')} reads hardware through WMI, protects its key with DPAPI and starts with Windows.</p><p class="fine">My hands-on support work is on the ${a('projects/hardware/', 'hardware project page')}. I have not published support tickets or client work.</p>`, 'windows')}
${block('Evidence', 'Real work to look at', `${links(int('projects/hardware/', 'PC Hardware', 'Workstation, gallery slots and case-study format'), int('projects/#evidence', 'Evidence register', 'What exists for each project, and what is still to gather'), int('projects/rig-api/', 'Rig API case study', 'Live telemetry from a real PC'), int('projects/rig-api/#live', 'Live panel', 'Online or offline, labelled honestly'))}<div class="note">Repair case studies and photos are not published yet. I will add them from real jobs only, using the Problem, Investigation, Cause, Solution, Verification and Outcome format.</div>`)}
${block('Limits', 'What this page does not claim', list('I do not list a formal hardware qualification here.', 'My experience comes from personal and independently maintained systems.', 'I do not claim any certifications.'))}
${cta('Need a hand with<br>a build or a fault?', 'I am looking for IT support, PC assembly and technician work.')}`,
},

{
  file: 'expertise/development/index.html', section: 'expertise', theme: 't-jae',
  title: 'Software Development & Infrastructure', desc: 'Architectural decisions, responsive frontend, API integration, testing and Cloudflare deployment, with links to the projects that show them.',
  crumbs: [['Expertise', 'expertise/'], ['Software development']],
  body: `${hero('Expertise, software, security and infrastructure', 'Software <span class="c">&amp; infrastructure</span>', 'I build frontends, Node.js services, APIs and desktop software, and deploy them on Cloudflare. I focus on the decisions I make and the problems I solve, not on a list of everything I have touched.', `<div class="actions"><a class="btn primary" href="{up}projects/">See the projects</a><a class="btn secondary" href="{up}projects/rig-api/">Rig API case study</a></div>`)}
${facts(['Languages shipped', 'JavaScript, C#, Python, HTML, CSS'], ['Platform', 'Cloudflare Workers'], ['Evidence', 'Project pages'], ['Ratings', 'None, by design'])}
${block('Method', 'How I make decisions', `<ol class="steps-list"><li><strong>Start from the constraint.</strong> For example, a home PC that must not open inbound ports.</li><li><strong>Pick the simplest tool that fits.</strong> This site is generated static HTML with a small Worker because that suits a portfolio. I do not claim that avoiding frameworks is better in general.</li><li><strong>Test where it is most likely to fail.</strong> Not only where it is easy to test.</li><li><strong>Document what is real.</strong> Status labels, a changelog and stated limits.</li></ol>`)}
${block('Problem-solving', 'Examples from the code', list(`<strong>A bug found by testing.</strong> The browser blocked the Rig API embed on other websites. I reproduced it on a second origin, then added an opt-in CORS setting with tests. ${a('projects/rig-api/', 'Rig API case study')}.`, `<strong>Stale data presented as live.</strong> The live panel separates online, offline and unavailable, and shows last-known specs as such. ${a('projects/rig-api/#live', 'Live panel')}.`, `<strong>Overclaiming.</strong> Project pages mark features as built, partial or planned, rather than implying everything works. ${a('projects/story-ai/', 'YouTube AI Story')}.`))}
${block('Frontend', 'Responsive and accessible', `<p>I wrote the CSS and JavaScript by hand and checked them at 320px and 1280px, with automated accessibility testing (axe-core) and no horizontal overflow. WCAG 2.2 AA is my target, not a claim of compliance: screen readers, browser zoom and Lighthouse are not yet tested. See the ${a('changelog/', 'changelog')}.</p>`)}
${block('APIs', 'API integration', `<p>I use Cloudflare Workers with Durable Objects for state, an authenticated update endpoint, a public read endpoint with caching, a rate-limited contact form and a C# client. Details are in the ${a('projects/rig-api/', 'Rig API case study')}.</p>`)}
${block('Testing', 'Testing and maintenance', list('A Worker test script covers authentication, validation, rate limiting, offline behaviour and CORS.', 'My site check enforces unique titles, one h1 per page, image alt text and no broken links.', 'Continuous integration regenerates the pages and fails if the committed output is different.', 'A dated changelog records changes and limits.', 'Not yet covered: browser end-to-end tests and unit tests for the client scripts.'))}
${block('Deployment', 'Deployment', `<p>My source is in Git. I generate and check the pages locally, then deploy to Cloudflare with Wrangler. The ${a('projects/grey-signal/build/', 'Grey Signal build page')} documents the self-hosted alternative.</p>`)}
${block('Security and infrastructure', 'Privacy, security and safe configuration', `${list('Cloudflare deployment with Workers, Durable Objects, static assets and security headers, including a strict Content Security Policy.', `A written ${a('projects/rig-api/#security', 'security review')} of the Rig API that lists weaknesses as well as controls.`, `Privacy-focused software is the direction of my ${a('projects/svart-security/', 'Svart Security')} project. Its pages label what is built and what is planned.`)}<p class="fine">Nothing here has been independently audited.</p>`, 'security-infrastructure')}
${block('Languages', 'What I have shipped code in', `<div class="chips"><span>JavaScript / Node.js</span><span>C#</span><span>Python</span><span>HTML and CSS</span></div><p class="fine">Tauri shells use the Rust toolchain, but Rust is not a language I claim as a strength.</p>`)}
${cta('Have a project<br>in mind?', 'I am open to talking about relevant development work.')}`,
},
];
