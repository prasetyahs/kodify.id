/**
 * Footer Giant Brand Text Reveal Animation
 * - Menampilkan teks besar "KODIFY" di footer dengan reveal per huruf (character mask reveal)
 *   saat masuk ke dalam viewport
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initFooterReveal() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion } = app;
    const footerWordEl = document.getElementById('footer-giant-brand');
    if (!footerWordEl || !gsap || !ScrollTrigger) return;

    const text = (footerWordEl.getAttribute('data-brand-text') || footerWordEl.textContent || 'KODIFY').trim();
    footerWordEl.setAttribute('aria-label', text);
    footerWordEl.innerHTML = '';

    const chars = text.split('').map((ch) => {
      const mask = document.createElement('span');
      mask.className = 'inline-block overflow-hidden align-bottom px-[0.015em]';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'footer-char-inner inline-block will-change-transform';
      inner.textContent = ch;

      mask.appendChild(inner);
      footerWordEl.appendChild(mask);
      return inner;
    });

    if (prefersReducedMotion()) {
      gsap.set(chars, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(chars, { yPercent: 115, opacity: 0 });

    ScrollTrigger.create({
      trigger: footerWordEl,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(chars, {
          yPercent: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.footer.charDuration,
          stagger: ANIMATION_CONFIG.footer.charStagger,
          ease: ANIMATION_CONFIG.footer.ease,
        });
      },
    });
  }

  app.initFooterReveal = initFooterReveal;
})();
