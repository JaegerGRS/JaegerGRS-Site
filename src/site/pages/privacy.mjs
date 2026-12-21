import { MAIL } from '../config.mjs';
import { CONTACT_EMAIL } from '../facts.mjs';
import { hero } from '../components.mjs';

// Only facts about what the site and its message app actually do. Change this page when they change.
export default [
{
  file: 'privacy/index.html', section: '',
  title: 'Privacy', desc: 'What jaegergrs.com keeps about you and for how long. No cookies, no ads and no tracking. Messages, and how to have yours deleted.',
  crumbs: [['Privacy']],
  body: `${hero('Privacy', 'What this site <span class="gradient">keeps.</span>', 'What this site keeps about you, why, and for how long. The short version: very little, and nothing for adverts.')}
<section class="section container"><div class="prose">
<h2>Who runs this site</h2>
<p>This site is run by Jaeger Stratton in the UK. For anything on this page, email <a class="inline" href="${MAIL}">${CONTACT_EMAIL}</a>.</p>
<h2>Reading the site</h2>
<p>There are no cookies, no analytics, no adverts and no tracking scripts. Cloudflare hosts the site and, like any web host, sees your IP address so it can send you the pages and block attacks. Links to LinkedIn, GitHub, YouTube, Twitch and other sites take you to those sites, which have their own privacy rules.</p>
<h2>Sending a message</h2>
<p>If you send a message, I keep what you wrote, the name you gave, your email address if you gave one, and a scrambled version of your IP address to stop spam. Messages are kept on my own server until you or I delete them, or for a year after the last message, and are only used to answer you. An AI run by Cloudflare may answer a simple question, and its answer says it was automatic. I answer everything else, sometimes with the AI's help on the wording.</p>
<h2>Deleting your data</h2>
<p>To have your messages deleted, or to get a copy of what I hold about you, email <a class="inline" href="${MAIL}">${CONTACT_EMAIL}</a>.</p>
<h2>If you're unhappy</h2>
<p>Tell me first so I can look into it. You can also complain to the Information Commissioner's Office at <a class="inline" href="https://ico.org.uk/make-a-complaint/" rel="noopener">ico.org.uk</a>.</p>
<p class="form-note">Last updated 21 December 2026.</p>
</div></section>`,
},
];
