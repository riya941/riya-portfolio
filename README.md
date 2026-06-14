# 🚀 Riya Jadhav — Portfolio

Dark & sleek personal portfolio website with AI/ML engineer branding.

## 📁 Project Structure

```
riya-portfolio/
├── frontend/
│   ├── index.html      ← All sections (Hero, About, Education, Experience, Projects, Contact)
│   ├── style.css       ← Full dark-theme styles + animations
│   └── script.js       ← Interactions, scroll effects, form handling
├── backend/
│   └── server.js       ← Express server + contact form email API
├── package.json
├── .env.example        ← Copy to .env and fill credentials
└── README.md
```

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your Gmail App Password
```

### 3. Run locally
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

Open **http://localhost:3000**

---

## 📧 Contact Form Setup (Gmail)

1. Go to **Google Account → Security → 2-Step Verification**
2. Scroll to **App Passwords** → Create one for "Mail"
3. Paste the 16-char password in `.env` as `EMAIL_PASS`

> **Note:** If you skip email setup, the form falls back to opening the mail client automatically.

---

## 🛠 Customisation Checklist

| Task | Where |
|------|-------|
| Add your photo | Replace `<div class="photo-placeholder">` with `<img src="photo.jpg">` in `index.html` |
| Update GitHub/LinkedIn URLs | `index.html` — search for `href="https://github.com"` |
| Update resume link | Change `href="#"` on the Resume button to your PDF path |
| Update project GitHub links | `index.html` — `proj-links` sections |
| Change stats in Hero | `index.html` — `.hero-stats` section |

---

## 🌐 Deploy to Vercel / Render

**Render (recommended):**
1. Push to GitHub
2. New Web Service → Connect repo
3. Build: `npm install` · Start: `npm start`
4. Add environment variables in Render dashboard

**Vercel:**  
Convert to serverless: move `/api/contact` to `api/contact.js`

---

## 🎨 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Email | Nodemailer (Gmail/SMTP) |
| Fonts | JetBrains Mono + Syne |
| Hosting | Any Node.js host (Render, Railway, VPS) |
