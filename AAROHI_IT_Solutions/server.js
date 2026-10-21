const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER || '';
const publicDir = path.join(__dirname, 'public');
const allowedCategories = new Set(['Gaming', 'Office', 'Student', 'Programming', 'Creator', 'Upgrades']);
const allowedSources = new Set(['category-card', 'build-filter']);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/', rateLimit({ windowMs: 60 * 1000, limit: 30, standardHeaders: 'draft-8', legacyHeaders: false }));

// Reuse the MongoDB connection across requests/warm serverless invocations.
let connectionPromise = null;
async function ensureDbConnected() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured.');
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
      maxPoolSize: 5
    }).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }
  await connectionPromise;
}

const eventSchema = new mongoose.Schema({
  visitorName: { type: String, required: true, trim: true, maxlength: 80 },
  phone: { type: String, required: true, match: /^\d{10}$/ },
  category: { type: String, required: true, enum: [...allowedCategories] },
  source: { type: String, required: true, enum: [...allowedSources] },
  consent: { type: Boolean, required: true, enum: [true] },
  localDate: { type: String, required: true }, // YYYY-MM-DD in Asia/Kolkata
  visitedAt: { type: Date, required: true, default: Date.now },
  notificationStatus: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' },
  notificationError: { type: String, maxlength: 500 }
}, { timestamps: true });
eventSchema.index({ phone: 1, category: 1, localDate: 1 }, { unique: true });
const CategoryEvent = mongoose.models.CategoryEvent || mongoose.model('CategoryEvent', eventSchema);

const createGmailTransporter = () => {
  const user = String(process.env.SMTP_USER || '').trim();
  const pass = String(process.env.SMTP_PASS || '').replace(/\s+/g, '');
  if (!user || !pass) throw new Error('SMTP_USER and SMTP_PASS must be configured.');
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || 'true').toLowerCase() === 'true',
    auth: { user, pass }
  });
};

async function sendCategoryNotification({ subject, text }) {
  // Render Free blocks outbound SMTP ports 25/465/587. Use Resend's HTTPS API
  // when RESEND_API_KEY is configured; keep Gmail SMTP as a local-dev fallback.
  if (String(process.env.RESEND_API_KEY || '').trim()) {
    const from = String(process.env.RESEND_FROM_EMAIL || 'AAROHI IT SOLUTIONS <onboarding@resend.dev>').trim();
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ from, to: [NOTIFICATION_EMAIL], subject, text })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.message || payload.name || `Resend API failed with HTTP ${response.status}`);
    }
    return payload;
  }

  const mailer = createGmailTransporter();
  return mailer.sendMail({
    from: { name: 'AAROHI IT SOLUTIONS', address: process.env.SMTP_USER },
    to: NOTIFICATION_EMAIL,
    subject,
    text
  });
}

function indiaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(date);
  const map = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

app.get('/api/health', async (_req, res) => {
  try {
    await ensureDbConnected();
    return res.json({ ok: true, database: 'connected' });
  } catch (error) {
    console.error('Health/database check failed:', error.message);
    return res.status(503).json({ ok: false, database: 'disconnected' });
  }
});

app.post('/api/track-category', async (req, res) => {
  const name = String(req.body?.name || '').trim().replace(/\s+/g, ' ');
  const phone = String(req.body?.phone || '').replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  const category = String(req.body?.category || '');
  const source = String(req.body?.source || 'category-card');
  const consent = req.body?.consent === true;

  if (name.length < 2 || name.length > 80) return res.status(400).json({ error: 'A valid name is required.' });
  if (!/^\d{10}$/.test(phone)) return res.status(400).json({ error: 'A valid 10-digit Indian mobile number is required.' });
  if (!allowedCategories.has(category)) return res.status(400).json({ error: 'Unknown category.' });
  if (!allowedSources.has(source)) return res.status(400).json({ error: 'Unknown event source.' });
  if (!consent) return res.status(403).json({ error: 'Category tracking consent is required.' });
  if (!NOTIFICATION_EMAIL) return res.status(503).json({ error: 'Notification email is not configured.' });

  try {
    await ensureDbConnected();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return res.status(503).json({ error: 'Database is not available. Check server configuration.' });
  }

  const localDate = indiaDateKey();
  let event;
  try {
    event = await CategoryEvent.create({ visitorName: name, phone, category, source, consent, localDate });
  } catch (error) {
    if (error && error.code === 11000) {
      const existing = await CategoryEvent.findOne({ phone, category, localDate });
      if (!existing || existing.notificationStatus === 'sent') {
        return res.status(200).json({ ok: true, notified: false, reason: 'already-notified-today' });
      }
      event = existing;
      event.visitorName = name;
      event.source = source;
      event.consent = consent;
      event.notificationStatus = 'pending';
      event.notificationError = undefined;
      await event.save();
    } else {
      console.error('Could not save category event:', error.message);
      return res.status(500).json({ error: 'Could not save the category visit.' });
    }
  }

  try {
    const visitedAt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'medium'
    }).format(event.visitedAt);
    const subject = `AAROHI Website — ${category} PC interest`;
    const text = [
      'A visitor opened a PC category on the AAROHI IT SOLUTIONS website.', '',
      `Name: ${name}`, `Phone: +91 ${phone}`, `Category: ${category}`,
      `Date/time (India): ${visitedAt}`, `Source: ${source}`, `Consent: ${consent ? 'Yes' : 'No'}`, '',
      'The visitor-provided phone number has not been OTP-verified.'
    ].join('\n');
    await sendCategoryNotification({ subject, text });
    event.notificationStatus = 'sent';
    await event.save();
    return res.status(201).json({ ok: true, notified: true });
  } catch (error) {
    event.notificationStatus = 'failed';
    event.notificationError = String(error.message || 'Email send failed').slice(0, 500);
    await event.save().catch(saveError => console.error('Could not update notification status:', saveError.message));
    console.error('Category email failed:', error.message);
    return res.status(502).json({ error: 'Visit saved, but email notification failed. Check server email settings.' });
  }
});

// The public folder contains the HTML, CSS, JavaScript and image assets served by Express.
app.use(express.static(publicDir, { extensions: ['html'] }));
app.get('*path', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(publicDir, 'index.html'));
});

function startLocalServer() {
  // Listen immediately so a cloud host can mark the service as started even
  // before the first database connection check. /api/health reports DB status.
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AAROHI website/backend listening on port ${PORT}`);
  });
}

if (require.main === module) startLocalServer();
module.exports = app;
