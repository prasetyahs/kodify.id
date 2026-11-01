/**
 * Preloader / Intro Animation
 * - Menampilkan hanya tulisan "KODIFY" dengan warna existing (bg-white bg-mesh-aura & #6576ff / slate-900)
 * - Animasi per huruf (staggered mask reveal + wave + exit slide-up)
 * - Reveal ke halaman utama dengan animasi clip-path halus
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initPreloader(onRevealStart) {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion, stopSmoothScroll, startSmoothScroll } = app;
    const preloader = document.getElementById('kodify-preloader');
    const brandWrap = document.getElementById('preloader-brand');
    const chars = preloader ? Array.from(preloader.querySelectorAll('.preloader-char')) : [];

    if (!preloader || !gsap || prefersReducedMotion()) {
      if (preloader) {
        preloader.style.display = 'none';
      }
      document.documentElement.classList.remove('preloader-lock');
      if (typeof onRevealStart === 'function') {
        onRevealStart(true);
      }
      return;
    }

    stopSmoothScroll();
    document.documentElement.classList.add('preloader-lock');

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    if (chars.length) {
      gsap.set(chars, {
        yPercent: 115,
        opacity: 0,
        rotateZ: 4,
        transformOrigin: 'left bottom',
        willChange: 'transform, opacity',
      });

      // 1. Huruf K-O-D-I-F-Y muncul naik per karakter dengan stagger
      tl.to(
        chars,
        {
          yPercent: 0,
          opacity: 1,
          rotateZ: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: 'power4.out',
        },
        0.05
      );

      // 2. Efek pulse/wave warna brand existing (#6576ff <-> #0f172a slate-900)
      tl.to(
        chars,
        {
          color: '#0f172a',
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
        },
        0.42
      ).to(
        chars,
        {
          color: '#6576ff',
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
        },
        0.62
      );

      // 3. Huruf K-O-D-I-F-Y naik keluar mask sebelum tirai membuka
      tl.to(
        chars,
        {
          yPercent: -115,
          opacity: 0,
          duration: 0.35,
          stagger: 0.03,
          ease: 'power3.in',
        },
        0.95
      );
    } else if (brandWrap) {
      gsap.set(brandWrap, { y: 24, opacity: 0 });
      tl.to(brandWrap, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }, 0.05)
        .to(brandWrap, { y: -24, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.95);
    }

    // 4. Buka kunci scroll, refresh ScrollTrigger, dan jalankan animasi Hero
    tl.add(() => {
      document.documentElement.classList.remove('preloader-lock');
      startSmoothScroll();
      if (ScrollTrigger) {
        ScrollTrigger.refresh(true);
      }
      if (typeof onRevealStart === 'function') {
        onRevealStart(false);
      }
    }, 1.05);

    // 5. Tirai preloader naik dengan clip-path
    tl.to(
      preloader,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: ANIMATION_CONFIG.preloader.exitDuration,
        ease: ANIMATION_CONFIG.preloader.ease,
        onComplete: () => {
          preloader.style.display = 'none';
          if (ScrollTrigger) {
            ScrollTrigger.refresh();
          }
        },
      },
      1.05
    );
  }

  app.initPreloader = initPreloader;
})();
