import { SITE, SVART, JTT, LI, XJ, FB, SAME_AS } from '../config.mjs';
import { PROFILE as P, STATUS as S, PROJECT_COUNT, REPOS, GITHUB, NOW } from '../facts.mjs';
import { ext, int, links, sectionHead, cta, ldJson } from '../components.mjs';

const nowList = NOW.items.map(i => `<li><span class="tag">${i.state}</span><div><h3 class="now-title"><a href="{up}${i.href}">${i.project}</a></h3><p>${i.text}</p></div></li>`).join('');

export default [
{
  file: 'index.html', section: 'home',
  title: 'Jaeger Stratton | IT Technician, PC Hardware & Developer',
  desc: 'Jaeger Stratton IT portfolio: PC building, Windows troubleshooting, software development and privacy-focused projects. Open to remote and hybrid roles.',
  schema: ldJson({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Jaeger Stratton', alternateName: 'JaegerGRS', url: `${SITE}/`, jobTitle: 'IT Technician and Developer', description: 'UK-based IT technician, PC builder and independent developer.', knowsAbout: ['PC building', 'Hardware troubleshooting', 'Windows installation', 'Web development', 'Technical support'], address: { '@type': 'PostalAddress', addressCountry: 'GB' }, sameAs: SAME_AS },
    { '@type': 'Organization', '@id': 'https://svartsecurity.org/#organization', name: 'Svart Security', url: SVART, founder: { '@id': `${SITE}/#person` } },
  ] }),
  body: `
<section class="container hero">
<div><p class="eyebrow">IT technician · PC hardware · Developer</p>
<h1>Hi, I'm ${P.name}.<br><span class="gradient">I build PCs, fix what breaks and write software.</span></h1>
<p class="lead">I work hands-on with PC assembly, Windows support and fault-finding, and I build independent software: self-hosted services, websites and privacy-focused tools.</p>
<div class="actions"><a class="btn primary" href="{up}projects/">Explore my work</a><a class="btn secondary" href="{up}projects/hardware/">Hardware case study</a></div>
<p class="avail"><span class="status-dot"></span>Based in the ${P.location} · open to remote and hybrid roles</p>
<div class="hero-stats"><span><b>${P.pcBuildingSince}</b><small>PC building since</small></span><span><b>${P.interestSince}</b><small>Interested in IT since</small></span><span><b>${PROJECT_COUNT}</b><small>Independent projects</small></span></div></div>
<aside class="hire" aria-labelledby="hire-title">
<h2 id="hire-title">Hire summary</h2>
<dl class="hire-list">
<div><dt>Roles</dt><dd>IT technician, PC hardware and software developer</dd></div>
<div><dt>Location</dt><dd>United Kingdom, remote or hybrid</dd></div>
<div><dt>Evidence</dt><dd>Case studies, live work and source code you can check</dd></div>
</dl>
<ul class="hire-links">
<li><a href="{up}projects/hardware/">PC hardware case study <span aria-hidden="true">→</span></a></li>
<li><a href="{up}projects/rig-api/">Rig API, with a live PC panel <span aria-hidden="true">→</span></a></li>
<li><a href="{up}projects/svart-security/">Svart Security, privacy software <span aria-hidden="true">→</span></a></li>
<li><a href="${REPOS.jae}" target="_blank" rel="noopener noreferrer">JAE source on GitHub <span aria-hidden="true">↗</span></a></li>
</ul>
</aside>
</section>

<section class="section container">
${sectionHead('Expertise', 'What I can do.', 'Practical skills, each backed by a project you can read about.')}
<div class="grid g3">
<a class="card t-hw reveal" href="{up}expertise/hardware/"><span class="icon">▣</span><h3>Hardware &amp; Windows</h3><p>Choosing components, building PCs, installing and configuring Windows, cooling, and tracking down faults methodically.</p><span class="go">Hardware expertise →</span></a>
<a class="card t-jae reveal" href="{up}expertise/development/"><span class="icon">⌘</span><h3>Web &amp; software</h3><p>Responsive websites, Node.js tools, desktop apps with Tauri and Cloudflare hosting, built without heavy frameworks.</p><span class="go">Development expertise →</span></a>
<a class="card t-svart reveal" href="{up}projects/svart-security/"><span class="icon">⛨</span><h3>Privacy-minded software</h3><p>Tools designed around keeping data on the device. Svart AI is in development, with public release targeted for the end of February 2027.</p><span class="go">See Svart Security →</span></a>
</div></section>

<section class="section muted"><div class="container">
${sectionHead('Featured projects', 'Selected technical work.', 'Ordered by how directly they show IT and engineering skills. Statuses follow the key on the projects page.')}
<div class="grid g3">
<a class="card t-hw reveal" href="{up}projects/hardware/"><div class="card-top"><span class="tag">${S.hardware}</span></div><h3>PC hardware &amp; diagnostics</h3><p class="meta">Category: Hardware · Role: builder and troubleshooter</p><p>Assembly, upgrades, Windows setup and methodical fault-finding, since ${P.pcBuildingSince}.</p><div class="chips"><span>Assembly</span><span>Windows</span><span>Diagnostics</span></div><span class="go">Case study →</span></a>
<a class="card t-rig reveal" href="{up}projects/rig-api/"><div class="card-top"><span class="tag">${S.rigApi}</span></div><h3>Rig API</h3><p class="meta">Category: Systems · Role: designed and built it</p><p>Live PC specs and load for a website, from a tray app through a Cloudflare Worker to an embeddable panel.</p><div class="chips"><span>C#</span><span>Cloudflare Workers</span><span>Durable Objects</span></div><span class="go">Case study →</span></a>
<a class="card t-svart reveal" href="{up}projects/svart-security/"><div class="card-top"><span class="tag">${S.svart}</span></div><h3>Svart Security</h3><p class="meta">Category: Privacy · Role: solo developer</p><p>A set of privacy tools. Svart AI is in development; the website is live and no tool is released yet.</p><div class="chips"><span>10 tools planned</span></div><span class="go">Case study →</span></a>
<a class="card t-ae reveal" href="{up}projects/jae/"><div class="card-top"><span class="tag">${S.jae}</span></div><h3>JAE</h3><p class="meta">Category: AI · Role: developer</p><p>A local-first desktop AI app made with Tauri. Source is on GitHub.</p><div class="chips"><span>Tauri</span><span>Local AI</span><span>MSI workflow</span></div><span class="go">Case study →</span></a>
<a class="card t-grey reveal" href="{up}projects/grey-signal/"><div class="card-top"><span class="tag">${S.greySignal}</span></div><h3>Grey Signal</h3><p class="meta">Category: Website &amp; infrastructure · Role: built the site, app and rig page</p><p>The engineering behind a gaming channel: a self-hosted web app, a Windows app and a live rig page.</p><div class="chips"><span>C#</span><span>Node</span><span>Live telemetry</span></div><span class="go">Case study →</span></a>
</div>
<p class="fine"><a class="text-link inline" href="{up}projects/">See the full directory, including JaeTheTech and YouTube AI Story →</a></p>
</div></section>

<section class="section container">
${sectionHead('Now', `What I am building, ${NOW.label}.`, `Checked ${NOW.asOf.split('-').reverse().join('/')}. Updated monthly, so dates matter.`)}
<ul class="now">${nowList}</ul>
</section>

<section class="section container">
${sectionHead('Evidence', 'Where to check the work.', 'Things you can open and test rather than take my word for.')}
${links(ext(REPOS.jae, 'JAE source', 'Code, CI workflows and MSI build on GitHub'), ext(GITHUB, 'GitHub profile', 'Repositories'), ext(JTT, 'JaeTheTech', 'My tech and gaming site'), int('projects/rig-api/#live', 'Live specs panel', 'The Rig API running on this site'), int('changelog/', 'Changelog', 'How this site has changed, release by release'))}
<p class="fine">This site is generated static pages plus a Cloudflare Worker, with automated checks for links, page structure, security headers and the API.</p></section>

<section class="section muted"><div class="container"><div class="feature">
<div><p class="kicker">Background</p><h2 class="title">Learn by building.<br>Improve by testing.</h2><p class="lead lead-sm mt-icon">I started with PC builds and tutorials, then taught myself to diagnose faults, work with Windows and systems, and write code. My experience comes from independent study and self-directed projects, not formal employment.</p><div class="actions"><a class="btn secondary" href="{up}about/">Read my story</a><a class="btn secondary" href="{up}about/journey/">Timeline</a></div></div>
<dl class="facts-list"><div><dt>Interested in IT</dt><dd>Since around ${P.interestSince}</dd></div><div><dt>Building PCs</dt><dd>Since ${P.pcBuildingSince}</dd></div><div><dt>Learning route</dt><dd>Self-taught, project-based</dd></div><div><dt>Based</dt><dd>${P.location}</dd></div></dl>
</div></div></section>

${cta('Have a role or project<br>in mind?', "I'm open to IT technician, PC assembly and technical support roles, ideally remote or hybrid, and relevant development projects.")}`,
},
];
