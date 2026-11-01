/**
 * Central Animation Configuration & GSAP Plugin Registration
 * Ubah nilai di dalam ANIMATION_CONFIG untuk menyesuaikan kecepatan, durasi, dan intensitas animasi.
 */
(function () {
  window.KodifyApp = window.KodifyApp || {};

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const ANIMATION_CONFIG = {
    // 1. Smooth Scroll (Lenis)
    lenis: {
      duration: 1.15,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      anchorOffset: -80,
      anchorDuration: 1.2,
    },

    // 2. Preloader & Hero Intro
    preloader: {
      duration: 1.1, // Maks 1.5 detik sesuai spesifikasi
      exitDuration: 0.7,
      ease: 'power3.inOut',
    },

    // 3. Hero Reveal & Parallax
    hero: {
      titleStagger: 0.07,
      titleDuration: 0.85,
      elementDuration: 0.75,
      imageScaleFrom: 1.15,
      parallaxCardYPercent: -14,
      parallaxBadge1YPercent: -145,
      parallaxBadge2YPercent: -95,
      parallaxScrub: 0.6,
    },

    // 4. Scroll Reveal (All Sections)
    reveal: {
      start: 'top 85%',
      headingDuration: 0.8,
      headingLineDelay: 0.1,
      itemDuration: 0.7,
      itemStagger: 0.08,
      distanceY: 36,
      ease: 'power3.out',
    },

    // 5. Tech Stack Marquee
    marquee: {
      baseDuration: 24, // Detik untuk 1 siklus penuh (makin kecil = makin cepat)
      velocityMultiplier: 3.0, // Sensitivitas percepatan saat scroll cepat
      maxTimeScale: 5.0,
    },

    // 6. Portfolio Horizontal Scroll
    projects: {
      scrub: 1,
      imageParallaxPercent: 14, // Pergeseran internal gambar berlawanan arah (%)
      breakpoint: 768,
    },

    // 7. Modal Detail Proyek
    modal: {
      openDuration: 0.45,
      closeDuration: 0.32,
      contentStagger: 0.06,
    },

    // 8. Statistics Counter
    counter: {
      duration: 2.0,
      ease: 'power2.out',
      start: 'top 85%',
    },

    // 9. Custom Cursor & Magnetic CTA
    cursor: {
      followDuration: 0.2,
      magneticStrength: 0.3,
    },

    // 10. Footer Giant Text Reveal
    footer: {
      charStagger: 0.05,
      charDuration: 0.85,
      ease: 'power4.out',
    },
  };

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function hasFinePointer() {
    return window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
  }

  /**
   * Menunggu hingga @tailwindcss/browser@4 selesai mengompilasi CSS di browser
   * agar kalkulasi tinggi elemen, offsetTop, dan ScrollTrigger 100% akurat.
   */
  function waitForTailwindReady(callback) {
    const startTime = performance.now();
    const checkEl = document.getElementById('case-study-modal') || document.getElementById('site-header');

    function check() {
      const elapsed = performance.now() - startTime;
      let isReady = false;

      if (checkEl) {
        const pos = window.getComputedStyle(checkEl).position;
        isReady = pos === 'fixed' || pos === 'sticky';
      } else {
        isReady = true;
      }

      if (isReady || elapsed > 800) {
        requestAnimationFrame(() => {
          callback();
        });
      } else {
        requestAnimationFrame(check);
      }
    }

    check();
  }

  window.KodifyApp.gsap = gsap;
  window.KodifyApp.ScrollTrigger = ScrollTrigger;
  window.KodifyApp.ANIMATION_CONFIG = ANIMATION_CONFIG;
  window.KodifyApp.prefersReducedMotion = prefersReducedMotion;
  window.KodifyApp.hasFinePointer = hasFinePointer;
  window.KodifyApp.waitForTailwindReady = waitForTailwindReady;
})();
