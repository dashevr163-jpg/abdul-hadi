const router = require('express').Router();
const nodemailer = require('nodemailer');
const Message = require('../models/Message');
const requireAuth = require('../middleware/auth');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function notify({ name, email, message }) {
  if (!process.env.SMTP_HOST || !process.env.NOTIFY_TO) return; // email is optional
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  await transport.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.NOTIFY_TO,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `${name} <${email}>\n\n${message}`
  });
}

// Public: submit the contact form
router.post('/', async (req, res, next) => {
  try {
    const { name, email, message, website } = req.body || {};

    // Honeypot: real users never fill this hidden field, bots do
    if (website) return res.json({ success: true });

    if ([name, email, message].some(v => typeof v !== 'string')) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }
    if (name.trim().length < 2) return res.status(400).json({ error: 'Please enter your name' });
    if (!EMAIL_RE.test(email.trim())) return res.status(400).json({ error: 'Please enter a valid email' });
    if (message.trim().length < 5) return res.status(400).json({ error: 'Message is too short' });

    const doc = await Message.create({ name, email, message });
    notify(doc).catch(err => console.error('Email failed:', err.message)); // never block the response
    res.status(201).json({ success: true });
  } catch (err) { next(err); }
});

// Admin: read / manage messages
router.get('/', requireAuth, async (req, res, next) => {
  try {
    res.json(await Message.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

router.patch('/:id/read', requireAuth, async (req, res, next) => {
  try {
    const doc = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    if (!doc) return res.status(404).json({ error: 'Message not found' });
    res.json(doc);
  } catch (err) { next(err); }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const doc = await Message.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: 'Message not found' });
    res.json({ success: true });
  } catch (err) { next(err); }
});

module.exports = router;
