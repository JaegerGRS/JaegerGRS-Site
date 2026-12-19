import { SVART, JTT, LI, XJ, FB } from '../config.mjs';
import { PROFILE as P, CV } from '../facts.mjs';
import { ext, int, links, sectionHead, hero, cta } from '../components.mjs';

export default [
{
  file: 'about/index.html', section: 'about', work: 'ProfilePage',
  title: 'About', desc: `About ${P.name}: a UK-based PC builder, troubleshooter and developer with independent projects since ${P.pcBuildingSince}, open to remote and hybrid work.`,
  crumbs: [['About']],
  body: `${hero('About me', `In tech since ${P.interestSince}, and still taking it apart`, "I'm Jaeger Stratton. I live in the UK, I build PCs and software, and I learn best with my hands on the thing.", `<div class="actions"><a class="btn primary" href="{up}about/journey/">My journey, year by year</a><a class="btn secondary" href="{up}projects/">My projects</a></div>`)}
<section class="section container"><div class="two"><div class="prose"><h2 class="title">How I got here</h2><p>I was introduced to tech in ${P.interestSince}. By ${P.firstWebsites} I was building websites at school and making YouTube videos on the side. In ${P.pcBuildingSince} I got my own PC, and building computers took over from there.</p><p>I started by copying tutorials. Then things went wrong, the tutorial didn't cover it, and I had to work it out. That's still how I learn: change one thing, see what happens, write it down, keep what works.</p><p>These days I run <a class="text-link inline" href="{up}projects/svart-security/">Svart Security</a>, build the sites and apps behind <a class="text-link inline" href="{up}projects/grey-signal/">Grey Signal</a> and <a class="text-link inline" href="{up}projects/jaethetech/">JaeTheTech</a>, and work on <a class="text-link inline" href="{up}projects/jae/">JAE</a>.</p><p>It's all independent work. I don't have a formal job history in IT or qualifications to list, and I won't pretend otherwise. What I do have is the work, and you can open all of it from here.</p><a class="text-link" href="${LI}" target="_blank" rel="noopener noreferrer">Find me on LinkedIn</a></div>
<h2 class="sr-only">Timeline</h2><div class="timeline"><div><b>${P.interestSince}</b><h3>Early interest</h3><p>Introduced to technology and started learning how it works.</p></div><div><b>${P.firstWebsites}</b><h3>First websites</h3><p>Built sites in school, with YouTube on the side.</p></div><div><b>2015</b><h3>Researching more</h3><p>Went deeper into hardware, software and how things work.</p></div><div><b>${P.pcBuildingSince}</b><h3>First PC, first builds</h3><p>Got my own PC and started building computers, then learned to diagnose and upgrade independently.</p></div><div><b>${P.pcBuildingSince} onwards</b><h3>Windows &amp; systems</h3><p>Installations, configuration, cooling and performance testing.</p></div><div><b>2026</b><h3>Independent projects</h3><p>Svart Security, Grey Signal, JaeTheTech and JAE.</p></div><div><b>Now</b><h3>Open to remote &amp; hybrid work</h3><p>IT technician, PC assembly, technical support and development roles, in the UK or internationally.</p></div></div></div></section>

<section class="section muted"><div class="container two"><h2 class="title">How I work best</h2>
<div class="prose">
<p>I'm autistic. It's part of why I focus deeply and notice small details, and why I like tasks that are clear and written down. Tell me what finished looks like and I'll get on with it and report back.</p>
<p>I also live with depression. It's diagnosed, I manage it well, and I do my best work with some flexibility, honest communication and a steady rhythm.</p>
<p>I never did well in classrooms. Remote or hybrid work, where I can learn by doing, suits me far better.</p>
<p>I'm telling you this because I'd rather be upfront than have it come as a surprise. It hasn't stopped me building real things.</p>
</div></div></section>

<section class="section container">${sectionHead('CV and education', 'CV and qualifications')}
<div class="note">${CV ? `<strong>CV:</strong> <a class="btn secondary" href="{up}${CV.file}" download>Download my CV (PDF)</a> <span class="fine">Updated ${CV.updated}.</span>` : 'My CV is not published here, but I will send it if you <a class="text-link inline" href="{up}contact/">ask for it</a>.'} I have no formal qualifications listed. The <a class="text-link inline" href="{up}expertise/">expertise pages</a> show what I can do and link to proof.</div></section>

<section class="section muted"><div class="container">${sectionHead('Skills', 'What I can do for you')}
<div class="grid g3">
<a class="card t-hw reveal" href="{up}expertise/hardware/"><span class="icon">▣</span><h3>Hardware &amp; Windows</h3><p>PC builds, upgrades, drivers, cooling, diagnostics and clean Windows setups.</p><span class="go">Details →</span></a>
<a class="card t-jae reveal" href="{up}expertise/development/"><span class="icon">⌘</span><h3>Web &amp; software</h3><p>HTML, CSS, JavaScript, Node.js, C#, Python and Cloudflare hosting.</p><span class="go">Details →</span></a>
<a class="card t-svart reveal" href="{up}projects/svart-security/"><span class="icon">⛨</span><h3>Privacy &amp; security</h3><p>Encryption-first design and tools that keep data on your own device.</p><span class="go">Svart Security →</span></a>
</div></div></section>

<section class="section container">${sectionHead('My work', 'Projects I run')}
${links(int('projects/svart-security/', 'Svart Security', 'Privacy tools'), int('projects/grey-signal/', 'Grey Signal', 'Gaming channel and site'), int('projects/jaethetech/', 'JaeTheTech', 'Code, machines, security'), int('projects/jae/', 'JAE', 'Local-first AI app'), int('projects/hardware/', 'PC hardware', 'Builds and diagnostics'))}</section>

<section class="section muted"><div class="container">${sectionHead('Find me', 'Find me elsewhere')}
${links(ext(LI, 'LinkedIn', 'Professional profile'), ext(XJ, 'X', '@JaegerGRS'), ext(FB, 'Facebook', 'JaegerGRStratton'), ext('https://github.com/JaegerGRS', 'GitHub', 'JaegerGRS'), ext(JTT, 'JaeTheTech', 'jaethetech.com'), ext(SVART, 'Svart Security', 'svartsecurity.org'))}</div></section>
${cta('Want to talk?', 'About a job, a project or a PC that is being difficult.')}`,
},

{
  file: 'about/journey/index.html', section: 'about',
  title: 'My Journey', desc: 'A practical technical journey from PC hardware experimentation into software, security and independent projects.',
  crumbs: [['About', 'about/'], ['My journey']],
  body: `${hero('Timeline', `From ${P.interestSince} to now`, 'How I went from being shown some tech to running my own projects.')}
<section class="section container"><h2 class="sr-only">Timeline</h2><div class="timeline">
<div><b>${P.interestSince}</b><h3>Introduced to tech</h3><p>My first real introduction to technology. I've been interested ever since.</p></div>
<div><b>${P.firstWebsites}</b><h3>Building websites</h3><p>I started building sites at school, and making YouTube videos on the side.</p></div>
<div><b>2015</b><h3>Reading everything</h3><p>More time every year spent reading, testing and learning how hardware, software and networks fit together.</p></div>
<div><b>${P.pcBuildingSince}</b><h3>My own PC</h3><p>I got my own PC and started building them: assembly, upgrades, operating systems and fault-finding. I learned by doing it over and over, not from an employer.</p></div>
<div><b>After ${P.pcBuildingSince}</b><h3>From components to code</h3><p>Websites, scripting, networking and security, and how the parts you choose change the way software behaves.</p></div>
<div><b>2026</b><h3>The projects get serious</h3><p>I built the Svart Security website and planned its tools, grew JaeTheTech, created Grey Signal and its live PC page, and started JAE.</p></div>
<div><b>Next</b><h3>Find the right work</h3><p>Remote or hybrid technical work, in the UK or internationally, while I keep improving what is already here.</p></div>
</div></section>
${cta('Got a problem that needs solving?', "PCs, Windows, websites or something stranger. Tell me what's going on.")}`,
},
];
