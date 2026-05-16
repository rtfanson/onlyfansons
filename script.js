/* ===================================================
   CreatorHub — Interactive Script
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const isOpen = mobileMenu.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      // Animate the hamburger icon into an X
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity   = '';
        });
      });
    });
  }

  /* ---------- Posts filter tabs ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // In a real app, filter the posts grid here
    });
  });

  /* ---------- Like button toggle ---------- */
  document.querySelectorAll('.post-action-btn').forEach(btn => {
    const svg = btn.querySelector('path');
    if (!svg) return;

    btn.addEventListener('click', () => {
      const isLiked = btn.classList.toggle('liked');
      const countEl = btn.querySelector('span');
      if (!countEl) return;

      // Parse the count (handles "3.2K", "5.1K", etc.)
      const rawText  = countEl.dataset.count || countEl.textContent;
      countEl.dataset.count = rawText; // cache original
      const num = parseFloat(rawText) * (rawText.includes('K') ? 1000 : 1);

      const newNum   = isLiked ? num + 1 : num - 1;
      countEl.textContent = formatCount(newNum);

      // Visual feedback
      if (isLiked) {
        btn.style.color = 'var(--accent)';
      } else {
        btn.style.color = '';
      }
    });
  });

  /* ---------- Smooth-scroll for all in-page anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerOffset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Header shadow on scroll ---------- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 24px rgba(0,0,0,0.5)';
    } else {
      header.style.boxShadow = '';
    }
  }, { passive: true });

  /* ---------- Intersection observer — fade-in on scroll ---------- */
  const fadeEls = document.querySelectorAll(
    '.post-card, .tier-card, .profile-card, .about-inner'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  fadeEls.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });

  // Add .visible class handling via CSS would be cleaner, but we'll do it in JS:
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `.visible { opacity: 1 !important; transform: none !important; }`;
  document.head.appendChild(styleSheet);

  /* ---------- Helpers ---------- */
  function formatCount(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(Math.round(n));
  }

});
