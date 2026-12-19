/* ==========================================================================
   Axel Juaneda — Portfolio Interactive Controls
   Theme toggle · Multi-image galleries · Domain filtering · Lightbox · Nav
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;

  /* --- 1. Theme Persistence & Toggle ------------------------------------- */
  const THEME_KEY = 'aj-portfolio-theme';
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* --- 2. Mobile Navigation Menu ----------------------------------------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- 3. Multi-Image Switcher on Project Case Studies ------------------- */
  document.querySelectorAll('.case-media').forEach((mediaBlock) => {
    const stage = mediaBlock.querySelector('.media-stage');
    const img = stage ? stage.querySelector('img') : null;
    const captionEl = mediaBlock.querySelector('.media-caption');
    const thumbBtns = mediaBlock.querySelectorAll('.thumb-btn');

    if (!stage || !img || thumbBtns.length === 0) return;

    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        thumbBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const newSrc = btn.getAttribute('data-src');
        const newAlt = btn.getAttribute('data-alt') || '';
        const newShort = btn.getAttribute('data-short') || '';
        const newCaption = btn.getAttribute('data-caption') || newShort;
        const mode = btn.getAttribute('data-mode') || 'photo';

        if (newSrc) img.setAttribute('src', newSrc);
        img.setAttribute('alt', newAlt);
        stage.setAttribute('data-caption', newCaption);

        stage.classList.toggle('is-plot', mode === 'plot');
        if (captionEl) captionEl.textContent = newShort;
      });
    });
  });

  /* --- 4. Full-Resolution Lightbox Modal --------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxWrap = document.getElementById('lightbox-wrap');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(stage) {
    const img = stage.querySelector('img');
    if (!img || !lightbox || !lightboxImg) return;

    lightboxImg.src = img.getAttribute('src') || '';
    lightboxImg.alt = img.getAttribute('alt') || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = stage.getAttribute('data-caption') || img.getAttribute('alt') || '';
    }
    if (lightboxWrap) {
      lightboxWrap.classList.toggle('is-plot', stage.classList.contains('is-plot'));
    }

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.media-stage').forEach((stage) => {
    stage.addEventListener('click', () => openLightbox(stage));
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(stage);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* --- 5. Domain Filter Bar ---------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('[data-categories]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
        const match = selected === 'all' || cats.includes(selected);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* --- 6. Copy Email Button ---------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'axel.juaneda@epfl.ch';
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) {
          copyFeedback.classList.add('visible');
          setTimeout(() => copyFeedback.classList.remove('visible'), 2400);
        }
      } catch (_) {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  /* --- 7. Active Section Scroll-Spy & Footer Year ------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
