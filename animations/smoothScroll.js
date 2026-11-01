/**
 * Smooth Scroll Global (Lenis + GSAP ScrollTrigger Sync)
 * - Sinkronisasi Lenis dengan GSAP ticker dan ScrollTrigger.update
 * - Mendukung navigasi anchor (#home, #about, #services, #projects, #testimonials, #contact)
 * - Menyediakan stopSmoothScroll() dan startSmoothScroll() saat modal dibuka/ditutup
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});
  let lenisInstance = null;

  function initSmoothScroll() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion } = app;
    const reducedMotion = prefersReducedMotion();

    if (reducedMotion || typeof window.Lenis === 'undefined' || !gsap || !ScrollTrigger) {
      setupNativeAnchorNavigation();
      return null;
    }

    document.documentElement.classList.remove('scroll-smooth');

    lenisInstance = new window.Lenis({
      duration: ANIMATION_CONFIG.lenis.duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: ANIMATION_CONFIG.lenis.wheelMultiplier,
      touchMultiplier: ANIMATION_CONFIG.lenis.touchMultiplier,
      smoothWheel: true,
      syncTouch: false,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    setupLenisAnchorNavigation(lenisInstance);

    return lenisInstance;
  }

  function stopSmoothScroll() {
    if (lenisInstance) {
      lenisInstance.stop();
    }
  }

  function startSmoothScroll() {
    if (lenisInstance) {
      lenisInstance.start();
    }
  }

  function getLenis() {
    return lenisInstance;
  }

  function scrollToTarget(targetSelectorOrEl, customOffset) {
    const { ANIMATION_CONFIG, prefersReducedMotion } = app;
    const offset = typeof customOffset === 'number' ? customOffset : ANIMATION_CONFIG.lenis.anchorOffset;
    const targetEl =
      typeof targetSelectorOrEl === 'string'
        ? document.querySelector(targetSelectorOrEl)
        : targetSelectorOrEl;

    if (!targetEl) return;

    if (lenisInstance) {
      lenisInstance.scrollTo(targetEl, {
        offset,
        duration: ANIMATION_CONFIG.lenis.anchorDuration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top = targetEl.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }

  function setupLenisAnchorNavigation(lenis) {
    const { ANIMATION_CONFIG } = app;
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href) return;

      if (href === '#') {
        e.preventDefault();
        lenis.scrollTo(0, { duration: ANIMATION_CONFIG.lenis.anchorDuration });
        return;
      }

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();

      lenis.scrollTo(targetEl, {
        offset: ANIMATION_CONFIG.lenis.anchorOffset,
        duration: ANIMATION_CONFIG.lenis.anchorDuration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    });
  }

  function setupNativeAnchorNavigation() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();
      scrollToTarget(targetEl);
    });
  }

  app.initSmoothScroll = initSmoothScroll;
  app.stopSmoothScroll = stopSmoothScroll;
  app.startSmoothScroll = startSmoothScroll;
  app.getLenis = getLenis;
  app.scrollToTarget = scrollToTarget;
})();
