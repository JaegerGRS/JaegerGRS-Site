import { LI, XJ, FB, MAIL } from '../config.mjs';
import { ext, links, hero } from '../components.mjs';

export default [
{
  file: 'contact/index.html', section: 'contact',
  title: 'Contact', desc: 'Contact Jaeger Stratton about IT recruitment opportunities, technical roles and relevant project discussions. Email, LinkedIn or a short written form.',
  crumbs: [['Contact']],
  body: `${hero('Contact', 'Write to me', "About a job, a project, a PC that won't behave, or the Rig API. I'm in the UK and open to remote, hybrid and international work.", `<div class="actions"><a class="btn primary" href="${MAIL}">Email me <span aria-hidden="true">↗</span></a><a class="btn secondary" href="${LI}" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div>`)}
<section class="section container">
<div class="two"><div><p class="kicker">Send a message</p><h2 class="title">Send a message</h2><p class="form-note">I'm autistic and I'm better in writing than on the phone, so this is the best way to reach me. I'll reply on a private page on this site, and you can write back there.</p>
<p class="form-note">Already sent one? <a class="inline" href="{up}messages/">Read your messages</a>.</p>
<div class="note" id="privacy"><strong>Privacy, in short.</strong> Your message waits at Cloudflare, which runs this site, until my own server collects it. The copy here is then deleted. I keep the conversation on my server until you or I delete it, or for a year after the last message. Your email address is optional. If you tick the box, it is used to send one short email when there is a reply. To limit spam, a scrambled version of your IP address is kept with the conversation, never the address itself. An AI at Cloudflare may answer a simple question about the site, and its answer says it was automatic. I answer everything else, sometimes with its help on the wording. If you write back after an automatic answer, it comes to me. Anything you send to contact@jaegergrs.com by email goes to my email account instead.</div></div>
<form id="contact-form" class="form" method="post" action="/api/contact" data-chat="{up}messages/">
<label>Your name<input name="name" type="text" autocomplete="name" required minlength="2" maxlength="80"></label>
<label>What is it about?<select name="topic"><option>Job or role</option><option>Project or collaboration</option><option>PC building or repair help</option><option>Buy the Rig API</option><option>Something else</option></select></label>
<label>Message<textarea name="message" rows="6" required minlength="2" maxlength="4000"></textarea></label>
<label>Your email (optional)<input name="email" type="email" autocomplete="email" maxlength="254"></label>
<label class="chat-tick"><input name="notify" type="checkbox"> <span>Email me when there's a reply</span></label>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>
<button class="btn primary" type="submit">Send message <span aria-hidden="true">↗</span></button>
<p class="form-status" data-said role="status" hidden></p>
<noscript><p class="form-note">Scripts are off, so the form will send as a normal page request. You can also <a href="${MAIL}">email me</a>.</p></noscript>
</form></div></section>
<section class="section container pt0">${links(`<a href="${MAIL}"><span>Email<small>contact@jaegergrs.com</small></span><span class="ar">↗</span></a>`, ext(LI, 'LinkedIn', '/in/jaegergrs'), ext(XJ, 'X', '@JaegerGRS'), ext(FB, 'Facebook', 'JaegerGRStratton'), ext('https://github.com/JaegerGRS', 'GitHub', 'JaegerGRS'))}</section>`,
},
{
  file: 'messages/index.html', section: '', noindex: true,
  title: 'Your messages', desc: 'Read replies to messages you sent to Jaeger Stratton, and write back. Only people with the private link can open a conversation.',
  crumbs: [['Contact', 'contact/'], ['Your messages']],
  body: `${hero('', 'Your messages', 'Replies show up here.')}
<section class="section container pt0"><div id="chat" class="form chat-form" data-owner="Jaeger" data-contact="{up}contact/" data-button="btn secondary" data-primary="btn primary"><noscript><p>If you just sent a message, it arrived. Reading replies needs JavaScript, so bookmark this page, turn it on and come back. You can also <a href="${MAIL}">email me</a>.</p></noscript></div></section>`,
},
];
