// Theme toggle (default dark)
const themeBtn = document.querySelector('.theme-btn');
const body = document.body;
const saved = localStorage.getItem('mobbin-theme');
if (saved) body.dataset.theme = saved;
themeBtn?.addEventListener('click', () => {
  const next = body.dataset.theme === 'dark' ? 'light' : 'dark';
  body.dataset.theme = next;
  themeBtn.textContent = next === 'dark' ? '☾' : '☀';
  localStorage.setItem('mobbin-theme', next);
});
if (themeBtn) themeBtn.textContent = body.dataset.theme === 'dark' ? '☾' : '☀';

// Platform tabs in hero
document.querySelectorAll('.ptab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Filter chips
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// Bookmark toggle
document.querySelectorAll('.bookmark').forEach((b) => {
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    const filled = b.textContent.trim() === '♥';
    b.textContent = filled ? '♡' : '♥';
    b.style.color = filled ? '' : 'var(--accent)';
  });
});

// Cmd/Ctrl+K to focus search
const search = document.querySelector('.search-mega-input');
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    search?.focus();
  }
  if (e.key === 'Escape') search?.blur();
});

// Sticky Pro upsell dismiss
const proSticky = document.getElementById('proSticky');
const proClose = document.getElementById('proStickyClose');
if (localStorage.getItem('pro-dismissed') === '1') {
  proSticky?.classList.add('hidden');
}
proClose?.addEventListener('click', () => {
  proSticky.classList.add('hidden');
  localStorage.setItem('pro-dismissed', '1');
});

// Scroll-reveal cards
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.card, .browse-tile, .coll-card, .update').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity .6s cubic-bezier(.2,.8,.2,1), transform .6s cubic-bezier(.2,.8,.2,1)`;
  io.observe(el);
});

// === Stat counter animation ===
const animateCount = (el) => {
  const orig = el.textContent.trim();
  // Prefer data-n if present (clean integer), else parse from text
  const dataN = el.getAttribute('data-n');
  const target = dataN ? parseFloat(dataN) : (() => {
    const m = orig.match(/([\d,.]+)/);
    return m ? parseFloat(m[1].replace(/,/g,'')) : null;
  })();
  if (target === null || isNaN(target)) return;
  const isK = /k/i.test(orig);
  const isPlus = /\+/.test(orig);
  const dur = 1800;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const n = target * eased;
    const out = n >= 1000 ? Math.round(n).toLocaleString() : n.toFixed(0);
    el.textContent = out + (isK ? 'k' : '') + (isPlus ? '+' : '');
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = orig;
  };
  requestAnimationFrame(tick);
};
const statIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      animateCount(e.target);
      statIO.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach((s) => statIO.observe(s));

// === Mouse parallax on hero ===
const hero = document.querySelector('.hero');
hero?.addEventListener('mousemove', (e) => {
  const r = hero.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  hero.style.setProperty('--px', x);
  hero.style.setProperty('--py', y);
  const h1 = hero.querySelector('h1');
  if (h1) h1.style.transform = `translate(${x*8}px, ${y*8}px)`;
});
hero?.addEventListener('mouseleave', () => {
  const h1 = hero.querySelector('h1');
  if (h1) h1.style.transform = '';
});

// === Card 3D tilt + cursor spotlight + magnetic icon ===
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const x = px / r.width - 0.5;
    const y = py / r.height - 0.5;
    // Spotlight (used by .card::before radial gradient)
    card.style.setProperty('--mx', px + 'px');
    card.style.setProperty('--my', py + 'px');
    // Magnetic icon parallax — moves opposite to tilt for depth feel
    card.style.setProperty('--ix', (-x).toFixed(3));
    card.style.setProperty('--iy', (-y).toFixed(3));
    // 3D tilt + lift + tiny scale
    card.style.transform = `translateY(-8px) rotateX(${-y*6}deg) rotateY(${x*6}deg) scale(1.015)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.setProperty('--ix', 0);
    card.style.setProperty('--iy', 0);
  });
});

// === Collection cards: 3D tilt + cursor spotlight (mouse-tracked) ===
document.querySelectorAll('.coll-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    const x = px / r.width - 0.5;
    const y = py / r.height - 0.5;
    card.style.setProperty('--mx', px + 'px');
    card.style.setProperty('--my', py + 'px');
    card.style.transform =
      `translateY(-10px) rotateX(${-y*7}deg) rotateY(${x*7}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// === Heart burst on bookmark click (in addition to existing toggle) ===
document.querySelectorAll('.bookmark').forEach((b) => {
  b.style.position = 'relative';
  b.addEventListener('click', () => {
    b.classList.remove('burst');
    void b.offsetWidth; // restart animation
    b.classList.add('burst');
  });
});

// === Ripple effect on buttons ===
document.querySelectorAll('.btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const r = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(r.width, r.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - r.left - size/2) + 'px';
    ripple.style.top = (e.clientY - r.top - size/2) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});
