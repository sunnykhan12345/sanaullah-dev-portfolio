'use client';

import { useEffect } from 'react';

export default function PortfolioEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Sliding Nav Pill
    const navPill = document.querySelector('[data-hero-nav]');
    const navSlider = navPill ? navPill.querySelector('.nav-slider') : null;
    const navLinks = navPill ? Array.from(navPill.querySelectorAll('.nav-link')) : [];

    function moveSliderTo(target) {
      if (!navPill || !navSlider || !target) return;
      const pillRect = navPill.getBoundingClientRect();
      const linkRect = target.getBoundingClientRect();
      const offsetLeft = linkRect.left - pillRect.left - parseFloat(getComputedStyle(navPill).paddingLeft);
      navSlider.style.width = linkRect.width + 'px';
      navSlider.style.transform = 'translateX(' + offsetLeft + 'px)';
      navLinks.forEach((l) => l.classList.toggle('is-highlighted', l === target));
    }

    const activeNav = () => (navPill ? navPill.querySelector('.nav-link.is-active') || navLinks[0] : null);
    const rafId = requestAnimationFrame(() => moveSliderTo(activeNav()));
    const onResize = () => moveSliderTo(activeNav());
    window.addEventListener('resize', onResize);

    const linkCleanups = navLinks.map((link) => {
      const onEnter = () => moveSliderTo(link);
      const onFocus = () => moveSliderTo(link);
      const onClick = () => {
        navLinks.forEach((l) => l.classList.remove('is-active'));
        link.classList.add('is-active');
        moveSliderTo(link);
      };
      link.addEventListener('mouseenter', onEnter);
      link.addEventListener('focus', onFocus);
      link.addEventListener('click', onClick);
      return () => {
        link.removeEventListener('mouseenter', onEnter);
        link.removeEventListener('focus', onFocus);
        link.removeEventListener('click', onClick);
      };
    });

    const onNavLeave = () => moveSliderTo(activeNav());
    if (navPill) navPill.addEventListener('mouseleave', onNavLeave);

    // Project Filter Pills
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
    const filterCleanups = filterBtns.map((btn) => {
      const onClick = () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        projectCards.forEach((card) => {
          const cats = (card.dataset.category || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      };
      btn.addEventListener('click', onClick);
      return () => btn.removeEventListener('click', onClick);
    });

    // Copy Email Button
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyEmailLabel = document.getElementById('copyEmailLabel');
    let copyTimer = null;
    const onCopyClick = () => {
      if (!copyEmailBtn || !copyEmailLabel) return;
      const email = copyEmailBtn.dataset.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyEmailLabel.textContent = 'Copied: ' + email;
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyEmailLabel.textContent = email;
      }, 2200);
    };
    if (copyEmailBtn) copyEmailBtn.addEventListener('click', onCopyClick);

    // Contact Form Submit
    const contactForm = document.getElementById('portfolioContactForm');
    const formStatus = document.getElementById('formStatus');
    const onFormSubmit = (e) => {
      e.preventDefault();
      if (!contactForm || !formStatus) return;
      const nameInput = document.getElementById('contactName');
      const name = (nameInput?.value || '').trim() || 'there';
      formStatus.textContent = `Message received — thanks, ${name}. I’ll reply within 24h.`;
      contactForm.reset();
    };
    if (contactForm) contactForm.addEventListener('submit', onFormSubmit);

    // Statement Word Spans
    const statementEl = document.getElementById('statementText');
    let wordSpans = [];
    if (statementEl) {
      const rawWords = statementEl.textContent.trim().split(/\s+/);
      statementEl.innerHTML = rawWords.map((word) => `<span class="statement-word">${word}</span>`).join(' ');
      wordSpans = Array.from(statementEl.querySelectorAll('.statement-word'));
    }

    function paintStatementProgress(progress) {
      const clamped = Math.max(0, Math.min(1, progress));
      const total = wordSpans.length;
      const softEdge = 3;
      const head = clamped * (total + softEdge);
      for (let i = 0; i < total; i++) {
        const t = Math.max(0, Math.min(1, (head - i) / softEdge));
        const c = Math.round(111 + (244 - 111) * t);
        wordSpans[i].style.color = `rgb(${c}, ${c}, ${c})`;
      }
    }

    // Counters
    function animateCounter(el, duration) {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      if (reducedMotion) {
        el.textContent = target + suffix;
        return;
      }
      const start = performance.now();
      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    const heroCounters = Array.from(document.querySelectorAll('.counter'));
    const trustCounters = Array.from(document.querySelectorAll('.trust-counter'));
    const avatarItems = Array.from(document.querySelectorAll('#avatarGrid .avatar-item'));
    const heroPhotoWrap = document.getElementById('heroPhotoWrap');

    let onScroll = null;
    let observer = null;

    if (reducedMotion) {
      paintStatementProgress(1);
      heroCounters.forEach((c) => (c.textContent = (c.dataset.target || 0) + (c.dataset.suffix || '')));
      trustCounters.forEach((c) => (c.textContent = (c.dataset.target || 0) + (c.dataset.suffix || '')));
      avatarItems.forEach((a) => a.classList.add('is-visible'));
    } else {
      // Load Animations
      document.querySelectorAll('.title-line').forEach((line, idx) => {
        line.animate([{ transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }], {
          duration: 1000,
          delay: idx * 110,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
        });
      });

      if (heroPhotoWrap) {
        heroPhotoWrap.animate(
          [
            { opacity: 0, filter: 'blur(10px)', transform: 'translateY(40px)' },
            { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0px)' },
          ],
          { duration: 1300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        );
      }

      if (navPill) {
        navPill.animate(
          [{ opacity: 0, transform: 'translateY(-16px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        );
      }

      document.querySelectorAll('[data-hero-reveal]').forEach((el, idx) => {
        el.animate(
          [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0px)' }],
          { duration: 700, delay: 120 + idx * 55, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        );
      });

      const qProgressFill = document.getElementById('qProgressFill');
      if (qProgressFill) {
        qProgressFill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
          duration: 1100,
          delay: 350,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'both',
        });
      }

      heroCounters.forEach((c) => animateCounter(c, 1400));

      // Scroll-driven photo parallax & statement fill
      onScroll = () => {
        const sy = window.scrollY || window.pageYOffset;
        if (heroPhotoWrap) {
          heroPhotoWrap.style.transform = `translateY(${(sy * 0.12).toFixed(2)}px)`;
        }
        if (statementEl) {
          const rect = statementEl.getBoundingClientRect();
          const vh = window.innerHeight;
          const startY = vh * 0.82;
          const endY = vh * 0.24;
          const totalSpan = startY - endY + rect.height * 0.65;
          paintStatementProgress((startY - rect.top) / totalSpan);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // Trust Panel Observer
      let trustTriggered = false;
      const trustPanel = document.getElementById('trustPanel');
      if (trustPanel) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !trustTriggered) {
                trustTriggered = true;
                trustCounters.forEach((c) => animateCounter(c, 1400));
                avatarItems.forEach((item, idx) => {
                  setTimeout(() => item.classList.add('is-visible'), idx * 75);
                });
                observer.disconnect();
              }
            });
          },
          { threshold: 0.25 }
        );
        observer.observe(trustPanel);
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      linkCleanups.forEach((fn) => fn());
      if (navPill) navPill.removeEventListener('mouseleave', onNavLeave);
      filterCleanups.forEach((fn) => fn());
      if (copyEmailBtn) copyEmailBtn.removeEventListener('click', onCopyClick);
      if (copyTimer) clearTimeout(copyTimer);
      if (contactForm) contactForm.removeEventListener('submit', onFormSubmit);
      if (onScroll) window.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  return null;
}
