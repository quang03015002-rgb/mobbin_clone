// Tab switching
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Chip switching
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

// Search keyboard shortcut (Cmd/Ctrl + K)
const search = document.querySelector('.search-input');
window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    search?.focus();
  }
  if (e.key === 'Escape') search?.blur();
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

document.querySelectorAll('.card, .browse-tile').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = `opacity .5s ease ${(i % 8) * 0.04}s, transform .5s ease ${(i % 8) * 0.04}s`;
  io.observe(el);
});
