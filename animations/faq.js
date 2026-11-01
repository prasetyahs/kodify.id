/**
 * FAQ Accordion Animation
 * - Transisi buka/tutup halus menggunakan CSS Grid (0fr <-> 1fr) + GSAP konten internal
 * - Ikon '+' berputar 45deg menjadi '×'
 * - Memanggil ScrollTrigger.refresh() setelah transisi agar kalkulasi posisi pin di bawahnya akurat
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initFaqAccordion() {
    const { gsap, ScrollTrigger, prefersReducedMotion } = app;
    const faqItems = Array.from(document.querySelectorAll('.faq-item'));
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const questionBtn = item.querySelector('.faq-question');
      const answerInner = item.querySelector('.faq-answer-inner > div');
      if (!questionBtn) return;

      const isInitiallyActive = item.classList.contains('active');
      questionBtn.setAttribute('aria-expanded', String(isInitiallyActive));

      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        faqItems.forEach((otherItem) => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        if (isActive) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');

          if (gsap && answerInner && !prefersReducedMotion()) {
            gsap.fromTo(
              answerInner,
              { y: -8, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: true }
            );
          }
        }

        if (ScrollTrigger) {
          setTimeout(() => {
            ScrollTrigger.refresh();
          }, 400);
        }
      });
    });
  }

  app.initFaqAccordion = initFaqAccordion;
})();
