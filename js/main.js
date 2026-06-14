// ============================================================
//  RACHEAL ABAASA — PORTFOLIO · main.js
// ============================================================

// ---- NAV: scroll shadow ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- MOBILE MENU ----
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

navToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!mobileMenu.contains(e.target) && !navToggle.contains(e.target)) {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll(
  '.section-heading, .about-content p, .stat, .skill-card, .project-card, .timeline-item, .contact-card, .hero-inner > *'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ---- STAGGERED CARD ANIMATION ----
// Skill cards, project cards, contact cards get staggered delays
function staggerCards(selector, delayStep = 80) {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * delayStep}ms`;
  });
}

staggerCards('.skill-card', 60);
staggerCards('.project-card', 80);
staggerCards('.contact-card', 60);
staggerCards('.stat', 100);

// ---- SMOOTH NAV ACTIVE STATE ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--teal-accent)'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));

// ---- HERO TEXT ENTRANCE ----
// Quick fade-in sequence on page load
const heroChildren = document.querySelectorAll('.hero-inner > *');
heroChildren.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.7s ease ${i * 150 + 200}ms, transform 0.7s ease ${i * 150 + 200}ms`;
  setTimeout(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 100);
});
