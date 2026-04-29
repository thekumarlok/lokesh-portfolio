// ===== Preloader =====
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hidden'), 2000);
});

// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  lastScroll = y;
}, { passive: true });

// ===== Mobile nav toggle =====
const toggle = document.getElementById('nav-toggle');
const links = document.getElementById('nav-links');
if (toggle) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('active');
  });
}

// ===== Parallax on mouse move (hero visual) =====
const heroVisual = document.getElementById('hero-visual');
const cards = document.querySelectorAll('.floating-card, .floating-stat');

document.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 1024) return;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  cards.forEach((card, i) => {
    const depth = 8 + (i * 4);
    const rx = dy * depth * -0.5;
    const ry = dx * depth * 0.5;
    card.style.transform += ''; // keep CSS animation; we'll use a different approach
    requestAnimationFrame(() => {
      card.style.marginLeft = `${dx * depth}px`;
      card.style.marginTop = `${dy * depth}px`;
    });
  });
});

// ===== Smooth CTA hover ripple =====
document.querySelectorAll('.cta-btn--primary').forEach(btn => {
  btn.addEventListener('mouseenter', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--ripple-x', `${x}px`);
    btn.style.setProperty('--ripple-y', `${y}px`);
  });
});

// ===== Intersection Observer for scroll animations =====
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      // For staggered children, add delay
      const children = entry.target.querySelectorAll('[data-animate]');
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * 0.12}s`;
        setTimeout(() => child.classList.add('in-view'), 50);
      });
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ===== Counter animation for stats =====
function animateValue(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  const step = (timestamp) => {
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = start + range * eased;
    if (end % 1 !== 0) {
      el.textContent = current.toFixed(1) + '×';
    } else {
      el.textContent = Math.floor(current) + '+';
    }
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target.querySelector('.stat-value');
      if (!el || el.dataset.animated) return;
      el.dataset.animated = 'true';
      const text = el.textContent.trim();
      if (text.includes('×')) {
        animateValue(el, 0, parseFloat(text), 2000);
      } else if (text.includes('+')) {
        animateValue(el, 0, parseInt(text), 2000);
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.floating-stat').forEach(el => statObserver.observe(el));
