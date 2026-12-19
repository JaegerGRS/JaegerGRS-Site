import { SVART, JTT, YT, TWITCH } from '../config.mjs';
import { STATUS as S, PROFILE as P, PROJECT_COUNT, REPOS } from '../facts.mjs';
import { sectionHead, hero, cta, img } from '../components.mjs';

// Order follows the portfolio priority: practical IT first, content second.
// Only technologies already documented on the case-study pages are listed as chips.
const projects = [
  { cat: 'hardware', theme: 't-hw', status: S.hardware, icon: 'hardware', title: 'PC hardware',
      text: 'I assemble and upgrade PCs, set up Windows and troubleshoot one step at a time. I have been building since ' + P.pcBuildingSince + '.',
    chips: ['Assembly', 'Windows', 'Diagnostics'],
    links: '<a class="text-link" href="{up}projects/hardware/">Read the case study</a>' },
  { cat: 'software systems', theme: 't-rig', status: S.rigApi, icon: 'rig-api', title: 'Rig API',
    text: 'I built this to show live PC specs and load on a website. It is a small Windows tray app, a Cloudflare Worker and an embeddable panel, and it powers the live panel on this site. A hosted version is in early access.',
    chips: ['C#', 'Cloudflare Workers', 'Durable Objects'],
    links: '<a class="text-link" href="{up}projects/rig-api/">Read the case study</a>' },
  { cat: 'privacy software', theme: 't-svart', status: S.svart, icon: 'svart', title: 'Svart Security',
    text: 'My privacy software company. Svart AI is in development, with public release targeted for the end of February 2027, and Svart Browser starts in March 2027. None is released yet.',
    chips: ['10 tools planned', 'Privacy by design'],
    links: `<a class="text-link" href="{up}projects/svart-security/">Read the case study</a><a class="text-link" href="${SVART}" target="_blank" rel="noopener noreferrer">svartsecurity.org</a>` },
  { cat: 'ai software', theme: 't-ae', status: S.jae, icon: 'jae', title: 'JAE',
    text: 'A local-first desktop AI app I am building, made with Tauri, with the source on GitHub.',
    chips: ['Tauri', 'Local AI', 'MSI workflow'],
    links: `<a class="text-link" href="{up}projects/jae/">Read the case study</a><a class="text-link" href="${REPOS.jae}" target="_blank" rel="noopener noreferrer">Source on GitHub</a>` },
  { cat: 'systems creative', theme: 't-grey', status: S.greySignal, icon: 'greysignal', title: 'Grey Signal',
    text: 'My tactical-shooter gaming channel, and the website, Windows app and live rig page I built for it.',
    chips: ['C#', 'Node', 'Live telemetry'],
    links: `<a class="text-link" href="{up}projects/grey-signal/">Read the case study</a><a class="text-link" href="${YT}" target="_blank" rel="noopener noreferrer">YouTube</a><a class="text-link" href="${TWITCH}" target="_blank" rel="noopener noreferrer">Twitch</a>` },
  { cat: 'creative', theme: 't-jae', status: S.jaethetech, icon: 'jaethetech', title: 'JaeTheTech',
    text: 'My tech and gaming site, with PC help, guides and live streams. It is written in plain HTML, CSS and JavaScript, with a Cloudflare Worker for passwordless sign-in.',
    chips: ['HTML/CSS/JS', 'Cloudflare Workers', 'KV'],
    links: `<a class="text-link" href="{up}projects/jaethetech/">Read the case study</a><a class="text-link" href="${JTT}" target="_blank" rel="noopener noreferrer">jaethetech.com</a>` },
  { cat: 'ai creative', theme: 't-story', status: S.storyAi, icon: 'story-ai', title: 'YouTube AI Story',
    text: 'A local Python pipeline that makes videos on my PC, with Ollama scripts, local text-to-speech, GPU-assisted rendering, similarity checks and file manifests. It is early stage and not released.',
    chips: ['Python', 'Tauri', 'GPU rendering'],
    links: '<a class="text-link" href="{up}projects/story-ai/">Read the case study</a>' },
];

const card = p => `<article class="card ${p.theme} proj" data-cat="${p.cat}"><div class="card-top"><span class="tag">${p.status}</span></div><img class="proj-icon" src="{up}assets/icons/${p.icon}.svg" alt="" width="48" height="48" loading="lazy"><h3>${p.title}</h3><p>${p.text}</p><div class="chips">${p.chips.map(c => `<span>${c}</span>`).join('')}</div><div class="stack">${p.links}</div></article>`;

const REPO = REPOS.site;
const gh = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (opens in a new tab)</span></a>`;

// What can be checked today. Only real work is listed here.
const evidence = [
  { name: 'PC hardware', have: ['My workstation specification. It is labelled as my own description and not read from a live machine.', 'The live Rig API panel, which reports the specifications of a real PC.'] },
  { name: 'Rig API', have: [`The source on GitHub: ${gh(REPO + '/tree/main/src', 'Worker')} and ${gh(REPO + '/tree/main/agent', 'tray app')}.`, 'An architecture diagram, a Wrangler configuration excerpt and the embed snippet.', 'Online and offline screenshots, dated, with the offline one labelled as a local test copy.', `An automated ${gh(REPO + '/blob/main/scripts/test-worker.mjs', 'Worker test script')} that CI runs. It covers authentication, validation, rate limits, offline state and CORS.`, `A ${gh(REPO + '/blob/main/docs/SECURITY-REVIEW.md', 'security review')} listing what was checked and the gaps that remain.`] },
  { name: 'Svart Security', have: ['The live website, svartsecurity.org.'] },
  { name: 'JAE', have: [`The public ${gh(REPOS.jae, 'source')} and the ${gh(REPOS.jae + '/actions', 'GitHub Actions run history')}.`, 'Architecture and pipeline diagrams, with the known limitations listed.'] },
  { name: 'Grey Signal', have: ['Screenshots of the site home page and the live rig page, and the channel artwork.', 'An architecture diagram of how the site runs on Cloudflare.'] },
  { name: 'JaeTheTech', have: [`The public ${gh(REPOS.jaethetech, 'repository')} and two screenshots of the site.`] },
  { name: 'YouTube AI Story', have: ['Architecture and pipeline diagrams, with each stage marked as implemented, partial or planned.'] },
];

const evidenceCard = e => `<article class="card"><h3>${e.name}</h3><ul class="ticks">${e.have.map(x => `<li><span>${x}</span></li>`).join('')}</ul></article>`;

const statuses = [
  ['Released', 'Working and in use. It may still receive updates.'],
  ['Early access', 'Running for a few sites by enquiry. Not yet open to all customers.'],
  ['Active', 'Running and maintained, with ongoing work.'],
  ['Prototype', 'Runs, but is early and incomplete.'],
  ['In development', 'Being built. Some parts exist, but it is not ready to rely on.'],
  ['Planned', 'Just an intention so far. Nothing is built yet.'],
];

export default [
{
  file: 'projects/index.html', section: 'projects',
  title: 'Projects', desc: 'Selected work by Jaeger Stratton: PC hardware, Rig API, Svart Security, JAE, Grey Signal, JaeTheTech and YouTube AI Story, with status and case studies.',
  crumbs: [['Projects']],
  body: `${hero('Projects', "Everything I've built", 'I build PC tools, privacy software, AI apps and gaming content. Each card shows where a project stands today, and each case study covers what it is for, how I built it and what is still missing.')}
<section class="section container">${sectionHead('Directory', `${PROJECT_COUNT} projects`, 'Practical IT first, then software, privacy, AI and content.')}
<div class="filters" data-filters aria-label="Filter projects"></div>
<div class="grid g3" data-project-grid>
${projects.map(card).join('\n')}
</div>
<p class="fine">Statuses and evidence are as of 18 December 2026. Screenshots and photographs are added to each case study only when they exist. Nothing on these pages is mock-up data.</p></section>
<section class="section container" id="evidence">${sectionHead('Evidence', 'Proof you can open', 'Here is what you can open today for each project. I only add proof once it exists.')}
<div class="grid g2">
${evidence.map(evidenceCard).join('\n')}
</div>
<p class="fine">Anything not listed here has not been published yet. I only add proof from real work.</p></section>
<section class="section muted"><div class="container">${sectionHead('Status key', 'What the labels mean', 'I use the same labels on every card and case study.')}
<dl class="statuses">${statuses.map(([t, d]) => `<div><dt><span class="tag">${t}</span></dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
${cta('Want to talk about<br>any of these?', 'Happy to go deeper on how any of it was built.')}`,
},
];
