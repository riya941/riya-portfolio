/* ══════════════════════════════════════
   RIYA JADHAV PORTFOLIO — SCRIPT.JS
   ══════════════════════════════════════ */

// ── Nav scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(8,8,15,0.96)';
  } else {
    navbar.style.background = 'rgba(8,8,15,0.82)';
  }
}, { passive: true });

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(6px) rotate(45deg)' : '';
  spans[1].style.opacity   = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-6px) rotate(-45deg)' : '';
});

// Close menu on nav link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const observerOptions = { rootMargin: '-40% 0px -50% 0px' };
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${entry.target.id}`
          ? 'var(--violet)' : '';
      });
    }
  });
}, observerOptions);
sections.forEach(s => sectionObserver.observe(s));

// ── Reveal on scroll ──
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ── Contact Form ──
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const submitText  = document.getElementById('submitText');
const formNotice  = document.getElementById('formNotice');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const payload = {
    name:    formData.get('name')?.trim(),
    email:   formData.get('email')?.trim(),
    subject: formData.get('subject')?.trim() || 'Portfolio Contact',
    message: formData.get('message')?.trim(),
  };

  // Basic validation
  if (!payload.name || !payload.email || !payload.message) {
    showNotice('⚠️ Please fill in all required fields.', 'error');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    showNotice('⚠️ Please enter a valid email address.', 'error');
    return;
  }

  // Send to backend
  setLoading(true);
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      showNotice('✅ Message sent! I\'ll get back to you soon.', 'success');
      contactForm.reset();
    } else {
      showNotice('❌ ' + (data.message || 'Something went wrong. Please try again.'), 'error');
    }
  } catch (err) {
    // Fallback: open mail client if backend unavailable
    const mailto = `mailto:riyajadhav2k4@gmail.com?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(`Hi Riya,\n\n${payload.message}\n\nFrom: ${payload.name} (${payload.email})`)}`;
    window.location.href = mailto;
    showNotice('✅ Opening your mail client...', 'success');
  } finally {
    setLoading(false);
  }
});

function setLoading(loading) {
  submitBtn.disabled = loading;
  submitText.textContent = loading ? 'Sending...' : 'Send Message';
}

function showNotice(msg, type) {
  formNotice.textContent = msg;
  formNotice.style.display = 'block';
  formNotice.style.color = type === 'error' ? 'var(--orange)' : 'var(--green)';
  formNotice.style.borderColor = type === 'error'
    ? 'rgba(251,146,60,.2)' : 'rgba(52,211,153,.2)';
  formNotice.style.background = type === 'error'
    ? 'rgba(251,146,60,.06)' : 'rgba(52,211,153,.06)';
  setTimeout(() => { formNotice.style.display = 'none'; }, 5000);
}

// ── Smooth scroll offset for fixed nav ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

// ── Subtle tilt on project cards (desktop only) ──
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 8;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * -8;
      card.style.transform = `translateY(-3px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
