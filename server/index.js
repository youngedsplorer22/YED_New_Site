import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { print, save } from './store.js';

try { process.loadEnvFile(); } catch { /* no .env file: settings come from the host */ }
const { PORT = 3001, NODE_ENV, TRUST_PROXY, SITE_URL = '', SMTP_URL, MAIL_TO, MAIL_FROM } = process.env;
const LIVE = NODE_ENV === 'production', site = SITE_URL.replace(/\/+$/, '');

// Optional: email each new enquiry and entry. The record is always saved first, so a mail problem loses nothing.
const mailer = SMTP_URL && MAIL_TO ? nodemailer.createTransport(SMTP_URL) : null;
function notify(subject, record, replyTo) {
  mailer?.sendMail({ from: MAIL_FROM || MAIL_TO, to: MAIL_TO, replyTo, subject: `${subject} ${record.ref}`, text: print(record) })
    .catch((e) => console.error(`Could not email ${record.ref}:`, e.message));
}

const app = express();
app.disable('x-powered-by');
if (TRUST_PROXY) app.set('trust proxy', Number(TRUST_PROXY));
app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: LIVE ? [] : null } } }));
app.use(compression());
app.get('/healthz', (req, res) => res.json({ ok: true }));

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
// Each field: [longest length, message if missing, is it an email]
function check(body, rules) {
  const values = {}, errors = {};
  for (const [name, [max, missing, email]] of Object.entries(rules)) {
    const v = typeof body?.[name] === 'string' ? body[name].trim() : '';
    if (missing && !v) errors[name] = missing;
    else if (v.length > max) errors[name] = `Please keep this under ${max} characters.`;
    else if (email && !isEmail(v)) errors[name] = 'Enter an email address like name@school.in.';
    values[name] = v;
  }
  return { values, errors };
}
const api = express.Router();
api.use(express.json({ limit: '20kb' }));
api.use(rateLimit({ windowMs: 15 * 60e3, limit: 20, standardHeaders: true, legacyHeaders: false, message: { error: 'Too many tries. Please wait 15 minutes and try again.' } }));
api.use((req, res, next) => (req.body?.website ? res.status(201).json({ ref: 'RECEIVED' }) : next())); // spam trap
const refuse = (res, errors) => res.status(400).json({ error: 'Please check the marked fields.', errors });

api.post('/enquiries', (req, res) => {
  const { values, errors } = check(req.body, { name: [80, 'Enter your name.'], email: [120, 'Enter an email so we can reply.', true], school: [120], interest: [80], message: [2000] });
  if (Object.keys(errors).length) return refuse(res, errors);
  const record = save('enquiries', values);
  notify('New enquiry', record, values.email);
  res.status(201).json({ ref: record.ref });
});
api.post('/contest', (req, res) => {
  const { values, errors } = check(req.body, { firstName: [40, 'Enter your first name.'], grade: [10, 'Choose your class.'], guardianEmail: [120, 'Enter a parent or guardian’s email.', true], destination: [80], plan: [600, 'Write your question and plan.'] });
  if (req.body?.consent !== 'on') errors.consent = 'A parent or guardian needs to agree first.';
  if (Object.keys(errors).length) return refuse(res, errors);
  const record = save('contest', { ...values, consent: 'yes' });
  notify('New contest entry', record, values.guardianEmail);
  res.status(201).json({ ref: record.ref });
});
api.use((req, res) => res.status(404).json({ error: 'Not found.' }));
app.use('/api', api);

// ---- Website ----
const PAGES = ['/', '/journeys', '/workshops', '/play', '/contest', '/safety', '/contact'];
app.get('/robots.txt', (req, res) => res.type('text').send(`User-agent: *\nAllow: /\n${site && `Sitemap: ${site}/sitemap.xml\n`}`));
if (site) app.get('/sitemap.xml', (req, res) => res.type('xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGES.map((p) => `<url><loc>${site}${p}</loc></url>`).join('')}</urlset>`));

const dist = path.resolve('dist');
if (fs.existsSync(dist)) {
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replaceAll('__SITE_URL__', site);
  app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }));
  app.use(express.static(dist, { index: false, maxAge: '1d' }));
  app.get('/{*page}', (req, res) => {
    const known = PAGES.includes(req.path.replace(/(.)\/$/, '$1'));
    res.status(known ? 200 : 404).set('Cache-Control', 'no-cache').type('html').send(html);
  });
} else if (LIVE) { console.error('The site has not been built. Run: npm run build'); process.exit(1); }

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Something went wrong on our side. Please try again.' : 'That request could not be read.' });
});

const server = app.listen(PORT, (e) => { if (e) { console.error(e.message); process.exit(1); } console.log(`Young Edsplorer is running on port ${PORT}${mailer ? ', emailing new enquiries' : ''}`); });
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 5000).unref(); });
