import { SVART } from '../config.mjs';
import { ext, int, links, sectionHead, hero, back, backTo, more, facts, faq } from '../components.mjs';

// Status labels for each tool. Only Svart AI is in development; Svart Browser starts in March 2027.
const tool = (icon, name, cat, status, cls, desc, when) =>
  `<div class="card reveal"><div class="card-top"><span class="icon">${icon}</span><span class="tag ${cls}">${status}</span></div><h3 class="h3s">${name}</h3><p>${desc}</p><p class="fine"><b>Evidence:</b> no release, screenshots or source published as of 18 December 2026.</p><span class="num">${cat}${when ? ` · ${when}` : ''}</span></div>`;

export default [
{
  file: 'projects/svart-security/index.html', section: 'projects', theme: 't-svart', work: 'CreativeWork',
  title: 'Svart Security', desc: 'Svart Security: privacy software from Jaeger Stratton. Svart AI is a private desktop AI in development, targeted for release at the end of February 2027.',
  crumbs: [['Projects', 'projects/'], ['Svart Security']],
  body: `${hero('Project · Privacy · 2026 — present', 'Svart <span class="c">Security.</span>', 'Privacy-focused tools built by one developer. Svart AI is the first in development: a desktop AI where the model runs on your own PC. Nothing is released yet. Status is as of 18 December 2026.', `<div class="actions"><a class="btn primary" href="${SVART}" target="_blank" rel="noopener noreferrer">Visit svartsecurity.org <span aria-hidden="true">↗</span></a><a class="btn secondary" href="{up}projects/svart-security/tools/">Browse the tools</a></div>`)}
${facts(['Website', 'Live at svartsecurity.org'], ['Svart AI', 'In development'], ['Target release', 'End of February 2027'], ['Svart Browser', 'Work starts March 2027'])}
<section class="section container pt0"><div class="two">
<div><p class="kicker">Svart AI</p><h2 class="title">A private desktop AI.</h2></div>
<div><p>Svart AI is designed to run its model on your own PC rather than on a remote server. A Svart account sets your monthly request and token limits, so the account is needed for usage, even though the model runs locally.</p>
<p>Public release is targeted for the end of February 2027. Until a version is released and tested, these are targets, not guarantees.</p></div></div></section>
<section class="section muted"><div class="container">${sectionHead('Roadmap', 'What comes next.', 'The order of work, as planned on svartsecurity.org.')}
<div class="timeline">
<div><b>Now</b><h3>Svart AI, in development</h3><p>Building the desktop assistant. Public release is targeted for the end of February 2027.</p></div>
<div><b>From March 2027</b><h3>Svart Browser</h3><p>The browser follows Svart AI, starting in March 2027.</p></div>
<div><b>Later</b><h3>Other tools</h3><p>Eight further tools are planned, including passwords, notes, chat and a VPN. None has started publicly.</p></div>
</div></div></section>
<section class="section container">${sectionHead('Current state', 'What exists, and what does not.', 'As of 18 December 2026, based on svartsecurity.org.')}
<div class="specs-cols">
<div><h3>Public today</h3><ul class="ticks"><li><span>The website: pages for About, Tools, Pricing, Roadmap and Contact.</span></li><li><span>A published roadmap with its release targets.</span></li></ul></div>
<div><h3>Not yet public</h3><ul class="ticks"><li><span>Any released tool, download or source code.</span></li><li><span>Interface screenshots, a threat model and test results. These will be added here when they exist.</span></li><li><span>An independent security audit. None has been carried out.</span></li></ul></div>
</div></section>
<section class="section muted"><div class="container">${sectionHead('Approach', 'How I am building it.')}<div class="grid g3">
<div class="card reveal"><h3>Plan in the open</h3><p>A public roadmap and a status label for every tool, so progress can be checked.</p></div>
<div class="card reveal"><h3>One tool at a time</h3><p>Svart AI comes first, then Svart Browser. The other eight tools are planned and not started publicly.</p></div>
<div class="card reveal"><h3>Claims follow evidence</h3><p>Security statements here are labelled as design goals until a tool ships and has been tested.</p></div>
</div></div></section>
<section class="section container">${sectionHead('Security design principles', 'Goals, not guarantees.', 'Each is the intended design. None is claimed as verified.')}
<div class="grid g3">
<div class="card reveal"><span class="tag">Design goal</span><h3>Encrypt on the device</h3><p>Data would be locked on your own device before it is stored or sent, so a server would hold only scrambled data. The plan uses a standard method called AES-256-GCM.</p></div>
<div class="card reveal"><span class="tag">Policy</span><h3>No tracking or ads</h3><p>The stated policy is no analytics, advertising or data collection. It is a promise, not an audited result.</p></div>
<div class="card reveal"><span class="tag">Design goal</span><h3>Self-hosting option</h3><p>The planned chat tool is meant to run on your own server, so you control where messages live.</p></div>
</div>
<div class="note"><b>Known limitations.</b> No tool is released, so none has been tested by users or audited by an independent party. Encryption, no-logs, end-to-end and zero-knowledge wording on svartsecurity.org describes plans. Treat it as intent until a tool is released with evidence.</div></section>
<section class="section muted"><div class="container">${sectionHead('Evidence', 'Nothing published yet.', 'No screenshots, threat model, encryption workflow or test results are published. They will be added here once they exist, and not before.')}</div></section>
${more('The toolkit.', int('projects/svart-security/tools/', 'The ten tools', 'Each with its current, evidence-based state'))}
<section class="section container">${sectionHead('Explore the site', 'Jump straight in.')}
${links(ext(SVART, 'Home', 'svartsecurity.org'), ext(SVART + '/tools', 'Tools', 'Full toolkit'), ext(SVART + '/roadmap', 'Roadmap', 'What ships when'), ext(SVART + '/pricing', 'Pricing', 'Plans'), ext(SVART + '/about', 'About', 'Who builds it'), ext('https://x.com/SvartSecurity', 'Svart on X', '@SvartSecurity'))}</section>
${back}`,
},
{
  file: 'projects/svart-security/tools/index.html', section: 'projects', theme: 't-svart',
  title: 'Svart Security tools', desc: 'The ten Svart Security privacy tools: browser, AI, passwords, notes, docs, chat, email, file encryption, privacy checker and VPN, and their status.',
  crumbs: [['Projects', 'projects/'], ['Svart Security', 'projects/svart-security/'], ['Tools']],
  body: `${hero('Svart Security · Toolkit', 'Ten tools, <span class="c">none released yet.</span>', 'As of 18 December 2026, one tool is in development (Svart AI, targeted for the end of February 2027). Svart Browser starts in March 2027. The other eight are planned. Descriptions say what each is intended to do.', `<div class="actions"><a class="btn primary" href="${SVART}/tools" target="_blank" rel="noopener noreferrer">Full toolkit on svartsecurity.org <span aria-hidden="true">↗</span></a></div>`)}
<section class="section container"><h2 class="sr-only">The ten tools</h2><div class="grid g3">
${tool('🤖', 'Svart AI', 'AI assistant', 'In development', '', 'A private desktop AI. The model runs on your PC, and your Svart account sets monthly request and token limits.', 'Target: end of February 2027')}
${tool('🔒', 'Svart Browser', 'Web browsing', 'Planned', '', 'Intended as a privacy browser with ad blocking and DNS privacy.', 'Work starts March 2027')}
${tool('🔑', 'SVART Passwords', 'Password security', 'Planned', '', 'Intended as an encrypted password vault with a generator and master password.', '')}
${tool('📝', 'SVART Notes', 'Notes', 'Planned', '', 'Intended as a note-taking app with encrypted local storage.', '')}
${tool('📄', 'SVART Docs', 'Documents', 'Planned', '', 'Intended as a rich-text document editor with encrypted storage.', '')}
${tool('💬', 'SVART Chat', 'Communication', 'Planned', '', 'Intended as a self-hosted encrypted chat. The cryptographic design is not yet published.', '')}
${tool('✉️', 'Secure Email', 'Communication', 'Planned', '', 'Intended as a private email service with temporary addresses.', '')}
${tool('🗂️', 'File Encryption', 'Security', 'Planned', '', 'Intended as a tool to encrypt and decrypt files.', '')}
${tool('🛡️', 'Privacy Checker', 'Privacy', 'Planned', '', 'Intended as a scanner that suggests privacy-setting fixes.', '')}
${tool('🌐', 'VPN Service', 'Privacy', 'Planned', '', 'Intended as a VPN service. Not built yet, and a no-logs policy cannot be claimed until it exists.', '')}
</div></section>
${faq('Tool questions.', ['What do the status labels mean?', 'In development means work has started. Planned means a roadmap entry only. Nothing is released. See the status key on the Projects page.'], ['Is anything collected about me?', 'The stated policy is no tracking, ads or data collection. It is a promise, not an audited result, and no tool is released yet.'], ['How is data protected?', 'The intended design is to encrypt data on your device with AES-256-GCM, a widely used standard. This is a design goal and has not been tested or audited for any Svart tool.'])}
${backTo('projects/svart-security/', 'Svart Security')}`,
},
];
