import { SITE, SVART, JTT, GREYSIGNAL, SAME_AS } from '../config.mjs';
import { PROFILE as P, REPOS, GITHUB, NOW } from '../facts.mjs';
import { img, ldJson } from '../components.mjs';

// The year panel: five real steps, each styled like its own time. Radio buttons, so it works without scripts.
// main.js plays through the years once on load, unless the visitor prefers reduced motion.
const YEARS = [
  [P.interestSince, 'y13', `<p class="y-title">Introduced to tech</p><p>My first real introduction to technology. I've been interested ever since.</p>`],
  [P.firstWebsites, 'y14', `<p class="y-title">Welcome to my web site!!</p><p>I started building websites at school, and making YouTube videos on the side.</p><p class="y-foot">Best viewed in Internet Explorer</p>`],
  ['2015', 'y15', `<p class="y-title">notes.txt</p><p>Reading, testing, taking things in. How hardware, software and networks fit together.</p>`],
  [P.pcBuildingSince, 'y16', `<p class="y-title">MY OWN PC</p><p>Then I started building them. Assembly, upgrades, Windows, and finding out what was broken.</p>`],
  ['2026', 'y26', `<p class="y-title">Still at it.</p><p>A security company, a tactical gaming channel, a tech site, and software that lets a website show a live PC.</p>`],
];
const yearPanel = `<fieldset class="years" data-years>
<legend>Pick a year and watch me grow up</legend>
${YEARS.map(([y, c], i) => `<input class="sr-only" type="radio" name="year" id="${c}"${i === YEARS.length - 1 ? ' checked' : ''}>`).join('')}
<div class="year-tabs">${YEARS.map(([y, c]) => `<label for="${c}">${y}</label>`).join('')}</div>
<div class="year-screens">${YEARS.map(([, c, html]) => `<div class="screen ${c}">${html}</div>`).join('')}</div>
<p class="fine">Each one is dressed for its year. They're not real screenshots, which is probably for the best.</p>
</fieldset>`;

const work = (title, href, text, picture, live) => `<article class="work">
<a class="work-pic" href="{up}${href}" tabindex="-1" aria-hidden="true">${picture}</a>
<div><h3><a href="{up}${href}">${title}</a></h3>${text}${live ? `<p class="work-links"><a href="{up}${href}">How I built it</a><a href="${live[0]}">${live[1]}</a></p>` : `<p class="work-links"><a href="{up}${href}">How I built it</a></p>`}</div>
</article>`;

export default [
{
  file: 'index.html', section: 'home',
  title: 'Jaeger Stratton | IT Technician, PC Hardware & Developer',
  desc: 'Jaeger Stratton IT portfolio: PC building, Windows troubleshooting, software development and privacy-focused projects. Open to remote and hybrid roles.',
  schema: ldJson({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Jaeger Stratton', alternateName: 'JaegerGRS', url: `${SITE}/`, jobTitle: 'IT Technician and Developer', description: 'UK-based IT technician, PC builder and independent developer.', knowsAbout: ['PC building', 'Hardware troubleshooting', 'Windows installation', 'Web development', 'Technical support', 'Cloudflare Workers', 'Privacy software'], address: { '@type': 'PostalAddress', addressCountry: 'GB' }, sameAs: SAME_AS },
    { '@type': 'Organization', '@id': 'https://svartsecurity.org/#organization', name: 'Svart Security', url: SVART, founder: { '@id': `${SITE}/#person` } },
  ] }),
  body: `
<section class="container hero">
<div>
<h1>I'm ${P.name}. I got into tech in ${P.interestSince} and never grew out of it.</h1>
<p class="lead">I build PCs, fix what breaks and write software. I'm an IT technician and developer in the ${P.location}, looking for remote or hybrid work.</p>
<div class="actions"><a class="btn primary" href="{up}contact/">Get in touch</a><a class="btn secondary" href="{up}projects/">See what I've made</a></div>
</div>
${yearPanel}
</section>

<section class="section container" aria-labelledby="work-title">
<h2 class="title" id="work-title">Things I've made</h2>
<div class="works">
${work('Rig API', 'projects/rig-api/', `<p>A small Windows app that lets your website show your PC, live: the parts, the load, the temperatures. I wrote the app, the service behind it and the panel you can embed.</p>`, img('rig-live-online.webp', '', 1010, 388))}
${work('Grey Signal', 'projects/grey-signal/', `<p>My tactical gaming channel. The character on the home page sleeps until I go live, then reacts to how the game is going.</p>`, img('gs-home-2026.webp', '', 1200, 750), [GREYSIGNAL, 'Visit greysignal.uk'])}
${work('JaeTheTech', 'projects/jaethetech/', `<p>PC help in plain English, for when a machine won't start, runs badly or needs an upgrade. Plus live gaming.</p>`, img('jtt-home-2026.webp', '', 1200, 750), [JTT, 'Visit jaethetech.com'])}
</div>
<div class="also">
<h3>Also on the bench</h3>
<ul>
<li><a href="{up}projects/svart-security/">Svart Security</a> is my company. It makes privacy software, and Svart AI comes first.</li>
<li><a href="{up}projects/jae/">JAE</a> is a desktop AI app that runs on your own machine. The <a href="${REPOS.jae}" target="_blank" rel="noopener noreferrer">source is on GitHub</a>.</li>
<li><a href="{up}projects/hardware/">PC hardware</a> is where it all started: building, upgrading and fault-finding since ${P.pcBuildingSince}.</li>
<li><a href="{up}projects/story-ai/">YouTube AI Story</a> turns a written idea into a finished video.</li>
</ul>
<p><a class="text-link inline" href="{up}projects/">All my projects, with their current status</a></p>
</div>
</section>

<section class="section muted" aria-labelledby="help-title"><div class="container">
<h2 class="title" id="help-title">What I can help with</h2>
<dl class="helps">
<div><dt><a href="{up}expertise/hardware/">PCs and Windows</a></dt><dd>Choosing parts that work together, building, upgrading, clean Windows installs, cooling, and working out why something keeps going wrong.</dd></div>
<div><dt><a href="{up}expertise/development/">Websites and software</a></dt><dd>Quick, hand-written websites, desktop apps and the services behind them. Mostly JavaScript, Node.js, C# and Cloudflare, without heavy frameworks.</dd></div>
<div><dt><a href="{up}projects/svart-security/">Privacy</a></dt><dd>Software that keeps your data on your own device wherever it can.</dd></div>
</dl>
</div></section>

<section class="section container" aria-labelledby="now-title">
<h2 class="title" id="now-title">What I'm working on in ${NOW.label}</h2>
<ul class="now">${NOW.items.map(i => `<li><h3 class="now-title"><a href="{up}${i.href}">${i.project}</a></h3><p><strong>${i.state}.</strong> ${i.text}</p></li>`).join('')}</ul>
</section>

<section class="section muted" aria-labelledby="hire-title"><div class="container two">
<h2 class="title" id="hire-title">If you're hiring</h2>
<div class="prose">
<p>I'm looking for IT technician, PC assembly or technical support work, and development projects that fit. Remote or hybrid, in the UK or further away.</p>
<p>I'm self-taught. My experience comes from my own study and projects, not formal employment, so I'd rather show you than tell you. Everything here can be opened, tested or read, including <a class="text-link inline" href="${GITHUB}" target="_blank" rel="noopener noreferrer">my code on GitHub</a>.</p>
<p>I'm also autistic, and I work best with clear, written tasks. <a class="text-link inline" href="{up}about/">More about me and how I work</a>.</p>
<div class="actions"><a class="btn primary" href="{up}contact/">Write to me</a></div>
</div>
</div></section>`,
},
];
