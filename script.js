/* ===========================
   URBAN BREW CAFÉ — script.js
   =========================== */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── MOBILE HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  navLinks.classList.contains('open')
    ? animateHamburger(spans, true)
    : animateHamburger(spans, false);
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    animateHamburger(hamburger.querySelectorAll('span'), false);
  });
});

function animateHamburger(spans, open) {
  if (open) {
    spans[0].style.cssText = 'transform: rotate(45deg) translate(5px, 5px)';
    spans[1].style.cssText = 'opacity: 0; transform: translateX(-8px)';
    spans[2].style.cssText = 'transform: rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => s.removeAttribute('style'));
  }
}

// ── MENU TABS ──
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.getElementById('coffee-tab').classList.toggle('hidden', tab !== 'coffee');
    document.getElementById('snacks-tab').classList.toggle('hidden', tab !== 'snacks');
  });
});

// ── ADD BUTTON FEEDBACK ──
document.addEventListener('click', e => {
  if (!e.target.classList.contains('add-btn')) return;
  const btn = e.target;
  const orig = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.style.background = '#22c55e';
  btn.style.borderColor = '#22c55e';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = orig;
    btn.removeAttribute('style');
  }, 1800);
});

// ── CONTACT FORM ──
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const btn     = document.getElementById('submit-btn');
  const success = document.getElementById('form-success');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message ✉️';
    btn.disabled = false;
    success.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => success.classList.add('hidden'), 5000);
  }, 1200);
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll(
  '.about-grid, .menu-card, .gallery-item, .contact-grid, .about-stats, .info-item'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.fontWeight = a.getAttribute('href') === `#${current}` ? '700' : '500';
  });
}, { passive: true });

// ── GALLERY LIGHTBOX (simple) ──
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    const lb  = document.createElement('div');
    lb.id = 'lightbox';
    lb.style.cssText = `
      position:fixed; inset:0; background:rgba(0,0,0,.92); z-index:9999;
      display:flex; align-items:center; justify-content:center; cursor:zoom-out;
      animation: fadeIn .2s ease;
    `;
    const img = document.createElement('img');
    img.src = src;
    img.style.cssText = `
      max-width:92vw; max-height:88vh; border-radius:12px;
      box-shadow:0 24px 80px rgba(0,0,0,.6);
    `;
    const close = document.createElement('button');
    close.textContent = '✕';
    close.style.cssText = `
      position:absolute; top:24px; right:28px; background:rgba(255,255,255,.12);
      border:none; color:#fff; font-size:1.4rem; width:44px; height:44px;
      border-radius:50%; cursor:pointer; display:flex; align-items:center;
      justify-content:center; transition:.2s;
    `;
    lb.appendChild(img);
    lb.appendChild(close);
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';

    const closeLb = () => {
      lb.remove();
      document.body.style.overflow = '';
    };
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    close.addEventListener('click', closeLb);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); }, { once: true });
  });
});
