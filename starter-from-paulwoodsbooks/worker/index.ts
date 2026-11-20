/**
 * Paul Woods Books — Cloudflare Worker
 *
 * Serves the static Astro site (from ./dist via the ASSETS binding) and handles
 * POST /api/feedback: validates and cleans the submission, checks Cloudflare
 * Turnstile, then emails a plain-text summary via Cloudflare Email Routing.
 *
 * Nothing is stored. Submission content is never logged.
 */
import { EmailMessage } from 'cloudflare:email';

// ---- Settings -------------------------------------------------------------

const SEND_TO = 'paulwoodsai@gmail.com'; // must be a verified Email Routing destination
const SEND_FROM = 'feedback@paulwoodsbooks.com'; // any address on the Email Routing domain
const SITE_HOSTS = ['paulwoodsbooks.com', 'www.paulwoodsbooks.com', 'paulwoodsbooks.paulwoodsai.workers.dev'];
const DEV_HOSTS = ['localhost', '127.0.0.1'];

const MAX_BODY = 20_000; // bytes
const LIMITS = { text: 2000, name: 100, book: 150, token: 2048, email: 254 };

const QUESTIONS: [key: string, label: string][] = [
  ['liked', 'What did you like about the book?'],
  ['disliked', 'Was there anything you disliked?'],
  ['change', "Is there anything you'd like to see changed?"],
  ['similar', 'Is there a similar book you would like to see?'],
];

// ---- Types (minimal, to avoid extra dependencies) ------------------------

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  FEEDBACK_EMAIL: { send(message: EmailMessage): Promise<void> };
  FEEDBACK_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
  TURNSTILE_SECRET?: string;
}

// ---- Entry point ----------------------------------------------------------

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/feedback') return handleFeedback(request, env, url);
    if (url.pathname.startsWith('/api/')) return json(404, { error: 'not_found' });
    return env.ASSETS.fetch(request);
  },
};

// ---- Feedback handler -----------------------------------------------------

async function handleFeedback(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== 'POST') {
    return json(405, { error: 'method_not_allowed' }, { Allow: 'POST' });
  }

  // Only accept submissions made from our own pages (blocks cross-site forgery).
  const isDev = DEV_HOSTS.includes(url.hostname);
  const allowedHosts = isDev ? [...SITE_HOSTS, ...DEV_HOSTS] : SITE_HOSTS;
  const origin = request.headers.get('Origin');
  if (!origin || !allowedHosts.includes(safeHost(origin))) {
    return json(403, { error: 'bad_origin' });
  }

  if (!(request.headers.get('Content-Type') ?? '').toLowerCase().startsWith('application/json')) {
    return json(415, { error: 'unsupported_type' });
  }

  // Size limit, checked before and after reading.
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return json(413, { error: 'too_large' });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { error: 'too_large' });

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';

  // Rate limit per visitor (if the binding is configured).
  if (env.FEEDBACK_LIMITER) {
    const { success } = await env.FEEDBACK_LIMITER.limit({ key: ip });
    if (!success) return json(429, { error: 'rate_limited' });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { error: 'bad_json' });
  }

  // Honeypot: real people never see this field. Pretend success so bots learn nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json(200, { ok: true });
  }

  // Human check (Cloudflare Turnstile).
  if (!env.TURNSTILE_SECRET) {
    console.log('feedback: TURNSTILE_SECRET not configured');
    return json(503, { error: 'not_configured' });
  }
  const token = clean(body['cf-turnstile-response'], LIMITS.token, false);
  if (!token) return json(403, { error: 'human_check_failed' });
  const human = await verifyTurnstile(env.TURNSTILE_SECRET, token, ip, isDev ? null : SITE_HOSTS);
  if (!human) return json(403, { error: 'human_check_failed' });

  // ---- Validate and clean every field ----
  const book = clean(body.book, LIMITS.book, false);
  const bookOther = clean(body.bookOther, LIMITS.book, false);
  const name = clean(body.name, LIMITS.name, false);
  const subscribe = body.subscribe;
  const email = clean(body.email, LIMITS.email, false);
  const rating = Number(body.rating);

  if (book === null || bookOther === null || name === null || email === null) return json(400, { error: 'invalid' });
  if (!book) return json(400, { error: 'invalid' });
  if (book === 'other' && !bookOther) return json(400, { error: 'invalid' });
  if (!Number.isInteger(rating) || rating < 1 || rating > 10) return json(400, { error: 'invalid' });
  if (subscribe !== 'yes' && subscribe !== 'no') return json(400, { error: 'invalid' });
  if (subscribe === 'yes' && !isValidEmail(email)) return json(400, { error: 'invalid' });

  const answers: [string, string][] = [];
  for (const [key, label] of QUESTIONS) {
    const value = clean(body[key], LIMITS.text, true);
    if (value === null) return json(400, { error: 'invalid' });
    answers.push([label, value]);
  }

  const bookLabel =
    book === 'general' ? 'General feedback (not about a specific book)' : book === 'other' ? `Other: ${bookOther}` : book;

  // ---- Build and send a plain-text email ----
  // Visitor text only ever goes into the body (never into headers), as plain text,
  // with web addresses made non-clickable.
  const subscriber = subscribe === 'yes';
  const subject = `${subscriber ? '[SUBSCRIBER] ' : ''}Book feedback: ${rating}/10`;
  const lines = [
    'New feedback from paulwoodsbooks.com',
    '====================================',
    '',
    `Book:        ${defang(bookLabel)}`,
    `Rating:      ${rating} / 10`,
    `Name:        ${name ? defang(name) : '(anonymous)'}`,
    `Email list:  ${subscriber ? `YES - add ${email}` : 'No'}`,
    `Received:    ${new Date().toUTCString()}`,
    '',
  ];
  for (const [label, value] of answers) {
    lines.push(label, '-'.repeat(label.length), value ? defang(value) : '(no answer)', '');
  }
  lines.push(
    '--',
    'Web addresses typed by the sender are shown as example[.]com so they cannot be clicked.',
    'Privacy notice: delete this email once reviewed (within 12 months at the latest).',
  );

  try {
    await env.FEEDBACK_EMAIL.send(new EmailMessage(SEND_FROM, SEND_TO, buildMime(subject, lines.join('\n'))));
  } catch (err) {
    console.log('feedback: send failed', err instanceof Error ? err.message : 'unknown');
    return json(502, { error: 'send_failed' });
  }

  console.log('feedback: sent');
  return json(200, { ok: true });
}

// ---- Helpers --------------------------------------------------------------

function json(status: number, data: unknown, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extra,
    },
  });
}

function safeHost(origin: string): string {
  try {
    return new URL(origin).hostname;
  } catch {
    return '';
  }
}

/**
 * Normalise a submitted value. Returns '' when missing, null when invalid or too long.
 * Removes control characters and invisible text-direction characters (used for spoofing).
 */
function clean(value: unknown, max: number, multiline: boolean): string | null {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  let s = value.normalize('NFC').replace(/\r\n?/g, '\n');
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g, '');
  s = multiline ? s.replace(/\t/g, ' ').replace(/\n{4,}/g, '\n\n\n') : s.replace(/\s+/g, ' ');
  s = s.trim();
  return s.length > max ? null : s;
}

function isValidEmail(email: string | null): boolean {
  if (!email || email.length > LIMITS.email) return false;
  return /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/.test(email);
}

/** Make links non-clickable in the email: https://x.com -> hxxps[:]//x[.]com */
function defang(s: string): string {
  return s
    .replace(/\bhttps?:\/\//gi, (m) => m.replace(/^h(t)t/i, 'hxx').replace('://', '[:]//'))
    .replace(/([A-Za-z0-9-])\.(?=[A-Za-z]{2,24}\b)/g, '$1[.]');
}

async function verifyTurnstile(secret: string, token: string, ip: string, hosts: string[] | null): Promise<boolean> {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip !== 'unknown') form.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const out = (await res.json()) as { success?: boolean; hostname?: string };
    if (!out.success) return false;
    return hosts === null || (typeof out.hostname === 'string' && hosts.includes(out.hostname));
  } catch {
    return false;
  }
}

function buildMime(subject: string, text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  const b64 = btoa(bin).replace(/.{1,76}/g, '$&\r\n');
  return [
    `From: Paul Woods Books feedback <${SEND_FROM}>`,
    `To: <${SEND_TO}>`,
    `Subject: ${subject}`,
    `Message-ID: <${crypto.randomUUID()}@paulwoodsbooks.com>`,
    `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64,
  ].join('\r\n');
}
