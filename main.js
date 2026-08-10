/* ============================================================
   KODE-X  —  main.js
   Particle canvas · Navbar · Scroll animations · Translate · Form
   ============================================================ */

'use strict';

/* ── 1. PARTICLE CANVAS ──────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const COLORS = [
    '#ff3cac', '#7b2fff', '#00f5ff',
    '#ffe94d', '#ff6b35', '#39ff14',
    '#ff0080', '#00bfff'
  ];

  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset();
  }

  Particle.prototype.reset = function () {
    this.x    = Math.random() * W;
    this.y    = Math.random() * H;
    this.r    = Math.random() * 1.8 + 0.4;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.speedX = (Math.random() - 0.5) * 0.6;
    this.speedY = (Math.random() - 0.5) * 0.6;
    this.alpha  = Math.random() * 0.6 + 0.2;
    this.life   = Math.random() * 300 + 150;
    this.age    = 0;
  };

  Particle.prototype.update = function () {
    this.x   += this.speedX;
    this.y   += this.speedY;
    this.age++;
    if (this.age > this.life || this.x < 0 || this.x > W || this.y < 0 || this.y > H) {
      this.reset();
      this.x = Math.random() * W;
      this.y = Math.random() * H;
    }
  };

  Particle.prototype.draw = function () {
    ctx.save();
    ctx.globalAlpha = this.alpha * (1 - this.age / this.life);
    ctx.shadowColor  = this.color;
    ctx.shadowBlur   = 8;
    ctx.fillStyle    = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  function initParticleArray() {
    const count = Math.min(Math.floor((W * H) / 8000), 180);
    particles = Array.from({ length: count }, () => new Particle());
  }

  function drawConnections() {
    const maxDist = 100;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / maxDist) * 0.08;
          ctx.strokeStyle = particles[i].color;
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  resize();
  initParticleArray();
  loop();

  window.addEventListener('resize', () => { resize(); initParticleArray(); });
})();


/* ── 2. NAVBAR SCROLL BEHAVIOUR ─────────────────────────── */
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Hide on scroll-down, reveal on scroll-up
    if (current > lastScroll && current > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = current;
  }, { passive: true });
})();


/* ── 3. HAMBURGER MENU ───────────────────────────────────── */
(function initHamburger() {
  const btn   = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.innerHTML = open
      ? '<span>✕</span>'
      : '<span></span><span></span><span></span>';
  });

  // Close when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      btn.innerHTML = '<span></span><span></span><span></span>';
    });
  });
})();


/* ── 4. SMOOTH SCROLL FOR ANCHOR LINKS ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── 5. SCROLL-REVEAL (INTERSECTION OBSERVER) ────────────── */
(function initScrollReveal() {
  const elems = document.querySelectorAll(
    '.archetype-card, .coach-card, .book-card, .stat-item, .story-text, .story-ring, .section-header'
  );

  if (!elems.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elems.forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
})();


/* ── 6. CHARACTER STRIP HOVER PARALLAX ───────────────────── */
(function initStripParallax() {
  const strip = document.querySelector('.hero-chars');
  if (!strip) return;

  strip.addEventListener('mousemove', (e) => {
    const rect   = strip.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const offsetX = (e.clientX - centerX) / rect.width;   // –0.5 … +0.5

    strip.querySelectorAll('.char-card').forEach((card, i) => {
      const depth  = ((i % 3) + 1) * 4;                   // 4 / 8 / 12 px
      const shift  = offsetX * depth;
      card.style.transform = `translateX(${shift}px) translateY(${Math.abs(shift) * 0.3}px)`;
    });
  });

  strip.addEventListener('mouseleave', () => {
    strip.querySelectorAll('.char-card').forEach(card => {
      card.style.transform = '';
    });
  });
})();


/* ── 7. ACTIVE NAV LINK HIGHLIGHTING ─────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => io.observe(s));
})();


/* ── 8. LANGUAGE PILL (GOOGLE TRANSLATE) ─────────────────────────────── */

// Google Translate widget initialization callback
function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    { pageLanguage: 'en', autoDisplay: false },
    'google_translate_element'
  );
}

// Robust touch handling for lang pills: on mobile, the pills sit inside a
// horizontally-scrollable row. A real finger tap almost always has a tiny
// bit of movement (a few px), which makes browsers treat it as a scroll
// gesture and SUPPRESS the synthetic "click" event entirely — so the
// onclick="setLang(...)" attribute silently never fires. To fix this we
// listen for touchend directly and only ignore it if the finger moved more
// than a small threshold (a genuine swipe), otherwise we treat it as a tap
// and call setLang() ourselves (while blocking the later ghost click so it
// doesn't double-fire).
(function initLangPillTouchFix() {
  var pills = document.querySelectorAll('.lang-pill');
  if (!pills.length) return;

  pills.forEach(function (pill) {
    var startX = 0, startY = 0, moved = false;

    pill.addEventListener('touchstart', function (e) {
      var t = e.changedTouches[0];
      startX = t.clientX;
      startY = t.clientY;
      moved = false;
    }, { passive: true });

    pill.addEventListener('touchmove', function (e) {
      var t = e.changedTouches[0];
      if (Math.abs(t.clientX - startX) > 10 || Math.abs(t.clientY - startY) > 10) {
        moved = true;
      }
    }, { passive: true });

    pill.addEventListener('touchend', function (e) {
      if (moved) return; // was a scroll/swipe, not a tap
      e.preventDefault(); // stop the ghost click from double-firing setLang
      var lang = pill.getAttribute('data-lang');
      if (lang) setLang(lang);
    });
  });
})();

// Global setLang — called directly by pill onclick="setLang('xx')"
function setLang(lang) {
  // 1. Update active pill
  document.querySelectorAll('.lang-pill').forEach(function(p) {
    p.classList.remove('active');
  });
  // Find the clicked pill and mark active
  document.querySelectorAll('.lang-pill').forEach(function(p) {
    var oc = p.getAttribute('onclick') || '';
    if (oc.indexOf("'" + lang + "'") !== -1) p.classList.add('active');
  });

  // 2. Try widget combo box first (works when widget has loaded)
  var combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = lang;
    combo.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  // 3. Fallback: set googtrans cookies then reload
  // Must set on both root domain and with leading dot
  var host = location.hostname;
  var val  = '/en/' + lang;
  // Clear old cookies first
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + host;
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + host;
  // Set new cookies
  document.cookie = 'googtrans=' + val + '; path=/';
  document.cookie = 'googtrans=' + val + '; path=/; domain=' + host;
  document.cookie = 'googtrans=' + val + '; path=/; domain=.' + host;
  location.reload();
}


/* ── 8b. COACH "BOOK A SESSION" → PREFILL CONTACT FORM ───────── */
function prefillCoachInterest() {
  const select = document.querySelector('#affiliate-form select[name="business"]');
  if (select) select.value = 'coaching';
}

/* ── 9. AFFILIATE FORM SUBMISSION ────────────────────────── */
(function initAffiliateForm() {
  const form = document.getElementById('affiliate-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const data = {
      name:      form.querySelector('[name="name"]')?.value.trim(),
      email:     form.querySelector('[name="email"]')?.value.trim(),
      country:   form.querySelector('[name="country"]')?.value.trim(),
      business:  form.querySelector('[name="business"]')?.value.trim(),
      message:   form.querySelector('[name="message"]')?.value.trim(),
      timestamp: new Date().toISOString()
    };

    // Basic validation
    if (!data.name || !data.email) {
      showFormMessage(form, 'error', 'Please fill in your name and email.');
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(data.email)) {
      showFormMessage(form, 'error', 'Please enter a valid email address.');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'SENDING…';

    try {
      // Simulate async form submission (replace with real endpoint)
      await new Promise(r => setTimeout(r, 1400));
      console.log('Affiliate form data:', data);
      showFormMessage(form, 'success',
        '🎴 Request received! A KODE-X representative will contact you within 48 hours.');
      form.reset();
    } catch (err) {
      showFormMessage(form, 'error', 'Something went wrong. Please try again.');
    } finally {
      btn.disabled = false;
      btn.textContent = 'REQUEST BROCHURE';
    }
  });

  function showFormMessage(form, type, msg) {
    let el = form.querySelector('.form-message');
    if (!el) {
      el = document.createElement('div');
      el.className = 'form-message';
      form.appendChild(el);
    }
    el.className = `form-message ${type}`;
    el.textContent = msg;
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => { el.textContent = ''; el.className = 'form-message'; }, 7000);
  }
})();


/* ── 10. BOOK DOWNLOAD BUTTONS ────────────────────────────── */
(function initBookDownloads() {
  document.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        // Show coming soon toast
        showToast('📖 This book will be available soon!');
        return;
      }
      // Pulse animation on click
      this.classList.add('downloading');
      setTimeout(() => this.classList.remove('downloading'), 800);
    });
  });
})();


/* ── 11. TOAST NOTIFICATION ───────────────────────────────── */
function showToast(msg, duration = 3500) {
  let toast = document.getElementById('kx-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'kx-toast';
    toast.style.cssText = `
      position:fixed; bottom:2rem; left:50%; transform:translateX(-50%) translateY(100px);
      background:rgba(0,0,0,0.92); color:#fff; padding:0.9rem 2rem;
      border:1px solid #ff3cac; border-radius:12px; font-family:'Rajdhani',sans-serif;
      font-size:1rem; letter-spacing:0.05em; z-index:9999;
      transition:transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.4s ease;
      box-shadow: 0 0 20px #ff3cac55; white-space:nowrap;`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.transform = 'translateX(-50%) translateY(0)';
  toast.style.opacity   = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    toast.style.opacity   = '0';
  }, duration);
}


/* ── 12. STATS COUNTER ANIMATION ─────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let   start  = 0;
      const dur    = 1800;
      const step   = 16;
      const inc    = target / (dur / step);

      const timer = setInterval(() => {
        start = Math.min(start + inc, target);
        el.textContent = Math.floor(start).toLocaleString() + suffix;
        if (start >= target) clearInterval(timer);
      }, step);

      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
})();


/* ── 13. HERO CHARACTER CARD GLOW ON HOVER ────────────────── */
(function initCharGlow() {
  document.querySelectorAll('.char-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.zIndex = '10';
    });
    card.addEventListener('mouseleave', function () {
      this.style.zIndex = '';
    });
  });
})();


/* ── 14. SCROLL-TO-TOP BUTTON ─────────────────────────────── */
(function initScrollTop() {
  const btn = document.createElement('button');
  btn.id = 'scroll-top';
  btn.innerHTML = '▲';
  btn.setAttribute('aria-label', 'Scroll to top');
  btn.style.cssText = `
    position:fixed; bottom:2rem; right:2rem; width:44px; height:44px;
    border-radius:50%; border:1px solid #ff3cac;
    background:rgba(0,0,0,0.8); color:#ff3cac;
    font-size:1.1rem; cursor:pointer; z-index:999;
    opacity:0; transition:opacity 0.3s, transform 0.3s;
    box-shadow:0 0 14px #ff3cac55; transform:translateY(20px);`;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.style.opacity   = '1';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity   = '0';
      btn.style.transform = 'translateY(20px)';
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ── 15. INJECT SCROLL-REVEAL CSS ────────────────────────── */
(function injectRevealStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .nav-links a.active {
      color: #ff3cac !important;
      text-shadow: 0 0 8px #ff3cac88;
    }
    .navbar {
      transition: transform 0.35s ease, background 0.35s ease, box-shadow 0.35s ease;
    }
    .navbar.scrolled {
      background: rgba(0,0,0,0.97) !important;
      box-shadow: 0 2px 30px rgba(255,60,172,0.2);
    }
    .btn-download.downloading {
      animation: dl-pulse 0.4s ease;
    }
    @keyframes dl-pulse {
      0%   { transform: scale(1); }
      50%  { transform: scale(0.95); }
      100% { transform: scale(1); }
    }
    .form-message {
      margin-top: 1rem;
      padding: 0.8rem 1.2rem;
      border-radius: 8px;
      font-family: 'Rajdhani', sans-serif;
      font-size: 0.95rem;
      letter-spacing: 0.04em;
    }
    .form-message.success {
      background: rgba(57,255,20,0.12);
      border: 1px solid #39ff14;
      color: #39ff14;
    }
    .form-message.error {
      background: rgba(255,60,172,0.12);
      border: 1px solid #ff3cac;
      color: #ff3cac;
    }
    @media (max-width: 640px) {
      #scroll-top { bottom: 1.2rem; right: 1.2rem; }
    }
  `;
  document.head.appendChild(style);
})();


/* ── 16. PAGE LOAD COMPLETE ───────────────────────────────── */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  console.log('%cKODE-X SYSTEM ONLINE', 'color:#ff3cac;font-size:1.5rem;font-weight:bold;letter-spacing:0.1em;');
  console.log('%c8 Archetypes. One Truth.', 'color:#7b2fff;font-size:1rem;');
});
