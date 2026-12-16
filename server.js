// Simple full-stack portfolio server: Express (API + website) + SQLite (database file)
require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

let DatabaseSync;
try {
  ({ DatabaseSync } = require('node:sqlite'));
} catch {
  console.error('\nYour Node.js is too old. Please install the latest LTS version from https://nodejs.org\n');
  process.exit(1);
}

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin12345';
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const MAIL_TO = process.env.MAIL_TO || 'dashevr163@gmail.com';
const mailTransport = SMTP_HOST && SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  })
  : null;

// ---------- Database (a single file: data/portfolio.db, created automatically) ----------
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
const db = new DatabaseSync(path.join(__dirname, 'data', 'portfolio.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'In progress',
    tools TEXT NOT NULL DEFAULT '[]',
    link TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
  );
`);

// First run: create the admin login and your two projects
if (!db.prepare('SELECT id FROM admins WHERE email = ?').get(ADMIN_EMAIL)) {
  db.prepare('INSERT INTO admins (email, password_hash) VALUES (?, ?)')
    .run(ADMIN_EMAIL, bcrypt.hashSync(ADMIN_PASSWORD, 10));
}
if (db.prepare('SELECT COUNT(*) AS n FROM projects').get().n === 0) {
  const add = db.prepare('INSERT INTO projects (title, description, status, tools, sort_order) VALUES (?, ?, ?, ?, ?)');
  add.run('CUE SMS',
    'A team-built school ERP for clients. The goal is to make everyday school management simpler and more reliable with an easy-to-use website.',
    'In progress', JSON.stringify(['Claude AI', 'VS Code', 'GitHub']), 1);
  add.run('CUE ZONE',
    'A service-management platform for businesses such as vehicle and computer service providers, designed to make day-to-day operations easier.',
    'In progress', JSON.stringify(['Claude AI', 'VS Code', 'GitHub']), 2);
}

// ---------- Helpers ----------
const iso = (s) => s.replace(' ', 'T') + 'Z';
const projectOut = (r) => ({ id: r.id, title: r.title, description: r.description, status: r.status,
  tools: JSON.parse(r.tools), link: r.link, createdAt: iso(r.created_at) });
const messageOut = (r) => ({ id: r.id, name: r.name, email: r.email, message: r.message,
  read: !!r.is_read, createdAt: iso(r.created_at) });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STATUSES = ['In progress', 'Complete'];

function cleanProject(b = {}) {
  const title = String(b.title || '').trim();
  const description = String(b.description || '').trim();
  const status = STATUSES.includes(b.status) ? b.status : 'In progress';
  const tools = (Array.isArray(b.tools) ? b.tools : String(b.tools || '').split(','))
    .map((t) => String(t).trim()).filter(Boolean).slice(0, 12);
  const link = String(b.link || '').trim();
  if (!title || title.length > 100) throw new Error('Title is required (max 100 characters)');
  if (!description || description.length > 1000) throw new Error('Description is required (max 1000 characters)');
  if (link && !/^https?:\/\//i.test(link)) throw new Error('Link must start with http:// or https://');
  return { title, description, status, tools: JSON.stringify(tools), link };
}

// Tiny in-memory rate limiter (stops spam / password guessing)
const hits = new Map();
const limit = (max, windowMs) => (req, res, next) => {
  const key = req.ip + req.path;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  recent.push(now);
  hits.set(key, recent);
  next();
};

function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Login required' });
  try { req.admin = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Session expired. Please log in again.' }); }
}

// ---------- App ----------
const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public'))); // serves index.html and admin.html

// Auth
app.post('/api/auth/login', limit(10, 15 * 60 * 1000), (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Email and password required' });
  }
  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(email.toLowerCase().trim());
  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  res.json({ token: jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: '8h' }) });
});

// Projects (public read, admin write)
app.get('/api/projects', (req, res) => {
  res.json(db.prepare('SELECT * FROM projects ORDER BY sort_order, id').all().map(projectOut));
});
app.post('/api/projects', requireAuth, (req, res) => {
  const p = cleanProject(req.body);
  const max = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM projects').get().m;
  const info = db.prepare('INSERT INTO projects (title, description, status, tools, link, sort_order) VALUES (?, ?, ?, ?, ?, ?)')
    .run(p.title, p.description, p.status, p.tools, p.link, max + 1);
  res.status(201).json(projectOut(db.prepare('SELECT * FROM projects WHERE id = ?').get(info.lastInsertRowid)));
});
app.put('/api/projects/:id', requireAuth, (req, res) => {
  const p = cleanProject(req.body);
  const info = db.prepare('UPDATE projects SET title=?, description=?, status=?, tools=?, link=? WHERE id=?')
    .run(p.title, p.description, p.status, p.tools, p.link, req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Project not found' });
  res.json(projectOut(db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id)));
});
app.delete('/api/projects/:id', requireAuth, (req, res) => {
  const info = db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Project not found' });
  res.json({ success: true });
});

// Contact messages (public submit, admin read)
app.post('/api/contact', limit(20, 15 * 60 * 1000), async (req, res) => {
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ success: true }); // honeypot: bots fill the hidden field
  if ([name, email, message].some((v) => typeof v !== 'string')) {
    return res.status(400).json({ error: 'Name, email and message are required' });
  }
  if (name.trim().length < 2 || name.trim().length > 80) return res.status(400).json({ error: 'Please enter your name' });
  if (!EMAIL_RE.test(email.trim()) || email.length > 120) return res.status(400).json({ error: 'Please enter a valid email' });
  if (message.trim().length < 5 || message.trim().length > 2000) return res.status(400).json({ error: 'Message must be 5 to 2000 characters' });
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanMessage = message.trim();
  db.prepare('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)')
    .run(cleanName, cleanEmail, cleanMessage);
  if (!mailTransport) {
    console.error('Contact message saved, but SMTP is not configured.');
    return res.status(503).json({ error: 'Your message was saved, but email notifications are not configured yet.' });
  }
  try {
    await mailTransport.sendMail({
      from: `"Abdul Hadi Portfolio" <${SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: cleanEmail,
      subject: `Portfolio message from ${cleanName}`,
      text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`
    });
  } catch (err) {
    console.error('Contact message saved, but email delivery failed:', err);
    return res.status(502).json({ error: 'Your message was saved, but its email notification could not be sent.' });
  }
  res.status(201).json({ success: true });
});
app.get('/api/contact', requireAuth, (req, res) => {
  res.json(db.prepare('SELECT * FROM messages ORDER BY id DESC').all().map(messageOut));
});
app.patch('/api/contact/:id/read', requireAuth, (req, res) => {
  const info = db.prepare('UPDATE messages SET is_read = 1 WHERE id = ?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Message not found' });
  res.json({ success: true });
});
app.delete('/api/contact/:id', requireAuth, (req, res) => {
  const info = db.prepare('DELETE FROM messages WHERE id = ?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Message not found' });
  res.json({ success: true });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  if (/required|must|max/i.test(err.message)) return res.status(400).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
  console.log('\n  Portfolio is running!\n');
  console.log(`  Website:  http://localhost:${PORT}`);
  console.log(`  Admin:    http://localhost:${PORT}/admin.html`);
  console.log(`  Admin email: ${ADMIN_EMAIL}`);
  console.log('\n  Press Ctrl + C to stop.\n');
});
