/* ============================================================
   script.js – Advocate Sukhwinder Khurana Portfolio
   Handles: sticky nav shadow · mobile menu · scroll fade-in
            counter animation (dashboard) · active nav link
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Sticky nav: add shadow on scroll ──────────────────
  const nav = document.getElementById('siteNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.style.boxShadow = window.scrollY > 20
        ? '0 2px 20px rgba(11,29,53,.12)'
        : 'none';
    });
  }

  // ── 2. Mobile hamburger toggle ────────────────────────────
  const toggler = document.getElementById('navToggler');
  const links   = document.getElementById('navLinks');
  if (toggler && links) {
    toggler.addEventListener('click', () => {
      links.classList.toggle('open');
      const open = links.classList.contains('open');
      // Animate hamburger → X
      const spans = toggler.querySelectorAll('span');
      if (open) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // Close menu when a link is clicked
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggler.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      })
    );
  }

  // ── 3. Scroll fade-in for elements with .fade-in class ───
  const fadeEls = document.querySelectorAll('.scard, .tcard, .bcard, .ach-card');
  if (fadeEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.animation = `fadeUp .5s ${i * 0.06}s both`;
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => io.observe(el));
  }

  // ── 4. Counter animation (dashboard stats strip) ─────────
  const counters = document.querySelectorAll('.stat-n[data-target]');
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  }

  function animateCounter(el) {
    const target   = +el.dataset.target;
    const duration = 1800;
    const stepTime = 16;
    const steps    = duration / stepTime;
    const inc      = target / steps;
    let current    = 0;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current);
      }
    }, stepTime);
  }

  // ── 5. Smooth scroll for in-page anchors ─────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const el  = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
