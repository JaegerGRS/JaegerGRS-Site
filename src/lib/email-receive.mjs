import PostalMime from 'postal-mime';
import { line, room, words } from './chat.mjs';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9.-]{0,251}[A-Za-z0-9])?\.[A-Za-z]{2,}$/;
const MAX_RAW = 128 * 1024;
const MAX_TEXT = 8 * 1024;
const clean = (value, max) => String(value || '').replace(/[\r\n\x00-\x1F\x7F]+/g, ' ').trim().slice(0, max);

// A link in a web-style email keeps its real address, next to its words
const showLinks = (html) => html.split(/<\/a\s*>/i).map((part, n, all) => {
  const at = n < all.length - 1 ? part.toLowerCase().lastIndexOf('<a ') : -1, url = at < 0 ? '' : /\bhref\s*=\s*["']?(https?:\/\/[^"'<>\s]+)/i.exec(part.slice(at, at + 4000))?.[1];
  return url && !part.slice(at).replace(/<[^>]*>/g, '').includes(url) ? `${part} (${url}) ` : part;
}).join('');
function plainText(email) {
  if (email.text) return email.text.replace(/\r\n?/g, '\n').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
  return showLinks(String(email.html || '').slice(0, 500_000))
    .replace(/<(head|style|script|title)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/tr)\b[^>]*>/gi, '\n')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// What the person wrote, without the copy of the earlier emails that email apps add underneath.
export function newWords(text) {
  const cut = text.replace(/\n\s*(On|Am|Le|El) [^\n]{5,200}(\n[^\n]{0,200})?(wrote|schrieb|écrit|escribió)\s*:\s*\n[\s\S]*$/i, '').replace(/\n\s*-{2,}\s*Original Message\s*-{2,}[\s\S]*$/i, '').replace(/(\n>[^\n]*)+\s*$/, '').trim();
  return cut || text;
}

const header = (email, name) => (email.headers || []).filter((h) => h.key === name).map((h) => String(h.value));
// Newsletters, receipts, sign-in links and the like: sent by a machine, with no one waiting for an answer.
export const automatic = (email, from) => header(email, 'auto-submitted').some((v) => !/^\s*no\b/i.test(v)) || header(email, 'precedence').some((v) => /bulk|list|junk|auto/i.test(v)) || ['list-id', 'list-unsubscribe'].some((h) => header(email, h).length) || /^(no-?_?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|alerts?|newsletter)\b/i.test(from);

// Whether the sender's address is proven, and a person is likely to be behind it. Only these may get an automatic answer, because
// anyone can put someone else's address on an email. Cloudflare's own check is the one that counts, and every copy of it has to agree.
export function realSender(email, from) {
  const checks = header(email, 'authentication-results').filter((v) => /^\s*mx\.cloudflare\.net\s*;/i.test(v));
  const machine = automatic(email, from) || ['x-auto-response-suppress', 'x-autoreply', 'feedback-id'].some((h) => header(email, h).length) || /^(news|updates?|info|marketing|billing|accounts?)\b/i.test(from);
  return !machine && checks.length > 0 && checks.every((v) => /\bdmarc=pass\b/i.test(v));
}

// The owner's own inbox for an address, if it has one. Kept as a secret, so it is in no file: {"example.com":"me@example.org"}
function inboxOf(env, to) { try { const v = JSON.parse(env.MAIL_COPIES || '{}')[to.split('@')[1]]; return typeof v === 'string' && EMAIL_RE.test(v) ? v : ''; } catch { return ''; } }

// Email to one of the addresses in MAILBOX. What people write goes to the private apps. Mail there keeps words only, so when the
// address has an inbox of its own, that gets the original of anything with a file, anything automatic, and anything Mail can't take.
export async function receiveMailbox(message, env, to) {
  const inbox = inboxOf(env, to); let copied = false;
  const copy = async () => { if (inbox && !copied) try { await message.forward(inbox); copied = true; } catch (e) { console.error('mailbox: the copy did not go', e?.name || 'Error'); } return copied; };
  const refuse = async (why) => { if (!await copy()) message.setReject(why); };
  try {
    if (!env.CHAT_KEY || !env.CHAT) return await refuse('This address is not switched on yet.');
    if (message.rawSize > 10 * 1024 * 1024) return await refuse('That email is too large. Please send a smaller one.');
    // Bounces and out-of-office answers would only start loops
    if (!message.from || /auto-replied/i.test(message.headers.get('auto-submitted') || '')) return await copy() || console.log('mailbox: an automatic answer was dropped');
    const email = await PostalMime.parse(message.raw, { attachmentEncoding: 'arraybuffer', maxNestingDepth: 12 });
    const from = clean(email.from?.address || message.from, 254).toLowerCase(); if (!EMAIL_RE.test(from)) return await refuse('The sender address is invalid.');
    if (automatic(email, from) && await copy()) return;
    const files = email.attachments.filter((a) => a.disposition !== 'inline').map((a) => line(a.filename || 'a file', 60)).slice(0, 10);
    let text = newWords(words(plainText(email))); if (text.length > 19_000) text = `${text.slice(0, 19_000)}\n\n[The rest was too long to keep.]`;
    if (files.length) text = `${text}\n\n${await copy() ? `[Attached: ${files.join(', ')}. The original email, with everything in it, is in your own inbox.]` : `[Attached but not kept: ${files.join(', ')}]`}`.trim();
    const r = await room(env).mail({ to, email: from, name: line(email.from?.name, 80) || from, topic: line(email.subject, 120) || 'No subject', text: text || '[This email had no words in it.]', mid: /^<[^\s<>]{1,250}>$/.test(email.messageId || '') ? email.messageId : undefined, real: realSender(email, from) });
    if (!r.ok) await refuse('Too many emails right now. Please try again later.');
  } catch (e) { if (!await copy()) throw e; console.error('mailbox: Mail could not take one, so it went to the inbox', e?.name || 'Error'); }
}

export async function receiveEmail(message, env) {
  if (!env.INBOX_DB || !env.CONTACT_FROM || !env.CONTACT_TO || !env.EMAIL) {
    message.setReject('The site inbox is temporarily unavailable.');
    return;
  }
  if (message.rawSize > MAX_RAW) {
    message.setReject('This message is too large for the site inbox.');
    return;
  }

  let email;
  try {
    email = await PostalMime.parse(message.raw, { attachmentEncoding: 'arraybuffer', maxNestingDepth: 12 });
  } catch (error) {
    console.error('incoming email parse failed', error?.name || 'Error');
    message.setReject('This message could not be processed.');
    return;
  }
  if (email.attachments.length) {
    message.setReject('The site inbox does not accept email attachments.');
    return;
  }

  const senderEmail = clean(message.from, 254);
  if (!EMAIL_RE.test(senderEmail)) {
    message.setReject('The sender address is invalid.');
    return;
  }
  const senderName = clean(email.from?.name, 120) || senderEmail;
  const subject = clean(email.subject || message.headers.get('subject'), 180) || '(no subject)';
  const body = plainText(email);
  if (!body || body.length > MAX_TEXT) {
    message.setReject('The message must contain no more than 8000 characters of plain text.');
    return;
  }

  const internetMessageId = clean(email.messageId || message.headers.get('message-id'), 500) || null;
  if (internetMessageId) {
    const duplicate = await env.INBOX_DB.prepare('SELECT id FROM inbox_messages WHERE internet_message_id = ?').bind(internetMessageId).first();
    if (duplicate) return;
  }

  const id = crypto.randomUUID();
  const receivedAt = Date.now();
  await env.INBOX_DB.prepare(
    'INSERT INTO inbox_messages (id, source, sender_name, sender_email, subject, body_text, received_at, notification_status, internet_message_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
  ).bind(id, 'inbound_email', senderName, senderEmail, subject, body, receivedAt, 'pending', internetMessageId).run();

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: { email: env.CONTACT_FROM, name: 'JaegerGRS Site Inbox' },
      replyTo: senderEmail,
      subject: `[Site inbox] ${subject}`.slice(0, 180),
      text: `New email received by the jaegergrs.com site inbox\n\nFrom: ${senderName} <${senderEmail}>\nSubject: ${subject}\n\n${body}\n`,
    });
    await env.INBOX_DB.prepare('UPDATE inbox_messages SET notification_status = ? WHERE id = ?').bind('sent', id).run();
  } catch (error) {
    console.error('incoming email alert failed', error?.code || error?.name || 'Error');
    await env.INBOX_DB.prepare('UPDATE inbox_messages SET notification_status = ? WHERE id = ?').bind('failed', id).run();
  }
}
