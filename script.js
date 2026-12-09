/* ==========================================
   Navigation
   ========================================== */
const header = document.getElementById('site-header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

// Menu mobile
navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.classList.toggle('active', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});

// Fermer le menu après clic sur un lien
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Ouvrir le menu');
  });
});

// Ombre du header au scroll
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ==========================================
   Reveal au scroll
   ========================================== */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReduced || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${Math.min((i % 5) * 60, 240)}ms`;
    observer.observe(el);
  });
}

// Animation des barres de langues
const langBars = document.querySelectorAll('.lang-fill');
if (langBars.length) {
  const targets = Array.from(langBars).map((bar) => ({
    bar,
    target: bar.style.width,
  }));
  langBars.forEach((bar) => (bar.dataset.target = bar.style.width));
  langBars.forEach((bar) => (bar.style.width = '0%'));

  const animateBars = () => {
    targets.forEach(({ bar, target }, i) => {
      setTimeout(() => {
        bar.style.width = target;
      }, i * 140);
    });
  };

  if (prefersReduced || !('IntersectionObserver' in window)) {
    animateBars();
  } else {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateBars();
            barObserver.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    if (langBars[0]) barObserver.observe(langBars[0].closest('.lang-list'));
  }
}

/* ==========================================
   Année du footer
   ========================================== */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
