import PostalMime from 'postal-mime';
import { line, room, words } from './chat.mjs';

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9.-]{0,251}[A-Za-z0-9])?\.[A-Za-z]{2,}$/;
const MAX_RAW = 128 * 1024;
const MAX_TEXT = 8 * 1024;
const clean = (value, max) => String(value || '').replace(/[\r\n\x00-\x1F\x7F]+/g, ' ').trim().slice(0, max);

function plainText(email) {
  if (email.text) return email.text.replace(/\r\n?/g, '\n').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
  return String(email.html || '')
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

// Whether the sender's address is proven, and a person is likely to be behind it. Only these may get an automatic answer, because
// anyone can put someone else's address on an email. Cloudflare's own check is the one that counts, and every copy of it has to agree.
export function realSender(email, from) {
  const all = (name) => (email.headers || []).filter((h) => h.key === name).map((h) => String(h.value)), checks = all('authentication-results').filter((v) => /^\s*mx\.cloudflare\.net\s*;/i.test(v));
  const machine = all('auto-submitted').some((v) => !/^\s*no\b/i.test(v)) || all('precedence').some((v) => /bulk|list|junk|auto/i.test(v)) || ['list-id', 'list-unsubscribe', 'x-auto-response-suppress', 'x-autoreply', 'feedback-id'].some((h) => all(h).length) || /^(no-?_?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|alerts?|newsletter|news|updates?|info|marketing|billing|accounts?)\b/i.test(from);
  return !machine && checks.length > 0 && checks.every((v) => /\bdmarc=pass\b/i.test(v));
}

// Email to the VPS's own address. It goes to the private apps and nowhere else.
export async function receiveMailbox(message, env) {
  if (!env.CHAT_KEY || !env.CHAT) return message.setReject('This address is not switched on yet.');
  if (message.rawSize > 10 * 1024 * 1024) return message.setReject('That email is too large. Please send a smaller one.');
  // Bounces and out-of-office answers would only start loops
  if (!message.from || /auto-replied/i.test(message.headers.get('auto-submitted') || '')) return console.log('mailbox: an automatic answer was dropped');
  const email = await PostalMime.parse(message.raw, { attachmentEncoding: 'arraybuffer', maxNestingDepth: 12 });
  const from = clean(email.from?.address || message.from, 254).toLowerCase(); if (!EMAIL_RE.test(from)) return message.setReject('The sender address is invalid.');
  const files = email.attachments.filter((a) => a.disposition !== 'inline').map((a) => line(a.filename || 'a file', 60));
  let text = newWords(words(plainText(email))); if (text.length > 19_000) text = `${text.slice(0, 19_000)}\n\n[The rest was too long to keep.]`;
  if (files.length) text = `${text}\n\n[Attached but not kept: ${files.slice(0, 10).join(', ')}]`.trim();
  const r = await room(env).mail({ email: from, name: line(email.from?.name, 80) || from, topic: line(email.subject, 120) || 'No subject', text: text || '[This email had no words in it.]', mid: /^<[^\s<>]{1,250}>$/.test(email.messageId || '') ? email.messageId : undefined, real: realSender(email, from) });
  if (!r.ok) message.setReject('Too many emails right now. Please try again later.');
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
