(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = menu ? Array.from(menu.querySelectorAll('a[href^="#"]')) : [];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
  };

  const closeMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.sr-only').textContent = 'Open menu';
    menu.classList.remove('open');
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.querySelector('.sr-only').textContent = open ? 'Open menu' : 'Close menu';
      menu.classList.toggle('open', !open);
    });

    document.addEventListener('click', (e) => {
      if (!menu.classList.contains('open')) return;
      if (header && header.contains(e.target)) return;
      closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 760) closeMenu();
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
        else visible.delete(entry.target.id);
      });
      if (!visible.size) return;
      let current = null;
      let max = -1;
      visible.forEach((ratio, id) => {
        if (ratio > max) { max = ratio; current = id; }
      });
      if (current) setActive(current);
    }, { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.2, 0.4] });

    sections.forEach((section) => observer.observe(section));
  }

  const revealTargets = document.querySelectorAll(
    '.timeline-card, .skill-card, .edu-card, .project-card, .contact-card, .portrait-card, .section-heading, .prose'
  );

  if (!reduceMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
})();
