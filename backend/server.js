// ══════════════════════════════════════
//   RIYA JADHAV PORTFOLIO — server.js
//   Backend: Node.js + Express
//   Handles: Contact form, static files
// ══════════════════════════════════════

const express    = require('express');
const cors       = require('cors');
const nodemailer = require('nodemailer');
const path       = require('path');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Serve frontend static files ──
app.use(express.static(path.join(__dirname, '../frontend')));

// ── Rate limiting (simple in-memory) ──
const rateMap = new Map();
function rateLimit(ip, maxRequests = 5, windowMs = 60_000) {
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) { entry.count = 0; entry.start = now; }
  entry.count++;
  rateMap.set(ip, entry);
  return entry.count <= maxRequests;
}

// ── Input sanitiser ──
function sanitise(str = '') {
  return str.replace(/[<>]/g, '').trim().slice(0, 1000);
}

// ══════════════════════════════════════
//   POST /api/contact
// ══════════════════════════════════════
app.post('/api/contact', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

  // Rate limit: max 5 submissions per minute per IP
  if (!rateLimit(ip)) {
    return res.status(429).json({ success: false, message: 'Too many requests. Please try again later.' });
  }

  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  const cleanName    = sanitise(name);
  const cleanEmail   = sanitise(email);
  const cleanSubject = sanitise(subject || 'Portfolio Contact');
  const cleanMsg     = sanitise(message);

  // ── Nodemailer transport ──
  // Uses Gmail by default. Configure EMAIL_USER + EMAIL_PASS in .env
  // Or swap for Brevo/Mailgun/SendGrid transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,  // use App Password for Gmail
    },
  });

  const mailOptions = {
    from:    `"${cleanName}" <${process.env.EMAIL_USER}>`,
    to:      process.env.RECIPIENT_EMAIL || 'riyajadhav2k4@gmail.com',
    replyTo: cleanEmail,
    subject: `[Portfolio] ${cleanSubject}`,
    html: `
      <div style="font-family:monospace;background:#08080f;color:#eeeef5;padding:32px;border-radius:12px;max-width:560px;">
        <h2 style="color:#6366f1;margin-bottom:20px;">📬 New Portfolio Message</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="color:#6a6a80;padding:6px 0;width:90px;">From</td>
              <td style="color:#eeeef5;">${cleanName}</td></tr>
          <tr><td style="color:#6a6a80;padding:6px 0;">Email</td>
              <td><a href="mailto:${cleanEmail}" style="color:#a78bfa;">${cleanEmail}</a></td></tr>
          <tr><td style="color:#6a6a80;padding:6px 0;">Subject</td>
              <td style="color:#eeeef5;">${cleanSubject}</td></tr>
        </table>
        <hr style="border-color:rgba(255,255,255,0.07);margin:20px 0;">
        <p style="color:#9898b0;line-height:1.8;white-space:pre-wrap;">${cleanMsg}</p>
        <hr style="border-color:rgba(255,255,255,0.07);margin:20px 0;">
        <p style="color:#6a6a80;font-size:11px;">Sent from riya.dev portfolio · ${new Date().toUTCString()}</p>
      </div>
    `,
  };

  try {
    // Only send if credentials are configured
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
    } else {
      // Dev mode — log to console
      console.log('\n📨 [DEV MODE] Contact form submission:');
      console.log(`  From:    ${cleanName} <${cleanEmail}>`);
      console.log(`  Subject: ${cleanSubject}`);
      console.log(`  Message: ${cleanMsg}\n`);
    }

    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Mail error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to send email. Please contact me directly.' });
  }
});

// ── Health check ──
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Catch-all: serve index.html for SPA behaviour ──
app.get('*', (_, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ── Start server ──
app.listen(PORT, () => {
  console.log(`\n🚀 Riya's portfolio server running at http://localhost:${PORT}`);
  console.log(`📁 Serving frontend from ../frontend/`);
  console.log(`📬 Contact API at POST /api/contact\n`);
});

module.exports = app;
