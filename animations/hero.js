/**
 * Hero Animations (Split Text Mask Reveal, Staggered Intro & Scroll Parallax)
 * - Split judul H1 menjadi kata dengan mask reveal (overflow: hidden)
 * - Stagger masuk untuk kicker, H1, deskripsi, tombol CTA, dan foto hero (scale 1.15 -> 1)
 * - Scroll-driven parallax lembut dengan kecepatan berbeda untuk foto hero dan kartu badge
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  /**
   * Memecah teks di dalam elemen menjadi kata-kata dengan mask wrapper,
   * sambil mempertahankan elemen <br> dan aksesibilitas.
   */
  function splitElementWords(element) {
    if (!element) return [];
    if (element.dataset.splitDone === 'true') {
      return Array.from(element.querySelectorAll('.split-word-inner'));
    }

    const originalText = element.textContent.replace(/\s+/g, ' ').trim();
    if (!element.getAttribute('aria-label')) {
      element.setAttribute('aria-label', originalText);
    }

    const childNodes = Array.from(element.childNodes);
    const fragment = document.createDocumentFragment();
    const wordInners = [];

    function processNode(node, targetContainer) {
      if (node.nodeType === 3) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            targetContainer.appendChild(document.createTextNode(' '));
          } else {
            const mask = document.createElement('span');
            mask.className = 'split-word-mask';
            mask.setAttribute('aria-hidden', 'true');

            const inner = document.createElement('span');
            inner.className = 'split-word-inner';
            inner.textContent = part;

            mask.appendChild(inner);
            targetContainer.appendChild(mask);
            wordInners.push(inner);
          }
        });
      } else if (node.nodeType === 1) {
        if (node.tagName === 'BR') {
          targetContainer.appendChild(node.cloneNode(true));
        } else {
          const wrapperClone = node.cloneNode(false);
          Array.from(node.childNodes).forEach((child) => processNode(child, wrapperClone));
          targetContainer.appendChild(wrapperClone);
        }
      }
    }

    childNodes.forEach((node) => processNode(node, fragment));
    element.innerHTML = '';
    element.appendChild(fragment);
    element.dataset.splitDone = 'true';

    return wordInners;
  }

  /**
   * Menyiapkan state awal Hero sebelum preloader selesai
   */
  function prepareHeroIntro() {
    const { gsap, ANIMATION_CONFIG, prefersReducedMotion } = app;
    if (!gsap) return;

    const heroSection = document.getElementById('home');
    if (!heroSection) return;

    const kicker = heroSection.querySelector('.hero-enter-kicker');
    const title = heroSection.querySelector('h1');
    const desc = heroSection.querySelector('.hero-enter-desc');
    const ctaWrap = heroSection.querySelector('.hero-enter-cta');
    const heroCard = document.getElementById('hero-card-3d');
    const heroImg = heroCard ? heroCard.querySelector('img') : null;
    const badge1 = document.getElementById('hero-badge-1');
    const badge2 = document.getElementById('hero-badge-2');

    // Nonaktifkan keyframe & transition transform CSS bawaan agar dikontrol penuh oleh GSAP
    [kicker, title, desc, ctaWrap, heroCard, badge1, badge2].forEach((el) => {
      if (el) el.classList.add('gsap-controlled');
    });

    if (prefersReducedMotion()) {
      gsap.set([kicker, title, desc, ctaWrap, heroCard, badge1, badge2].filter(Boolean), {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      return;
    }

    const titleWords = splitElementWords(title);

    if (kicker) gsap.set(kicker, { opacity: 0, y: 20 });
    if (titleWords.length) gsap.set(titleWords, { yPercent: 115, opacity: 0 });
    if (desc) gsap.set(desc, { opacity: 0, y: 24 });
    if (ctaWrap) gsap.set(ctaWrap.children, { opacity: 0, y: 22 });
    if (heroCard) gsap.set(heroCard, { opacity: 0, scale: 0.95, y: 28 });
    if (heroImg) gsap.set(heroImg, { scale: ANIMATION_CONFIG.hero.imageScaleFrom });
    if (badge1) gsap.set(badge1, { opacity: 0, scale: 0.84, y: 22 });
    if (badge2) gsap.set(badge2, { opacity: 0, scale: 0.84, y: 22 });
  }

  /**
   * Menjalankan animasi masuk Hero dan mengaktifkan ScrollTrigger Parallax
   */
  function playHeroIntro(isReducedMotion = false) {
    const { gsap, ANIMATION_CONFIG, prefersReducedMotion } = app;
    if (!gsap) return;

    const heroSection = document.getElementById('home');
    if (!heroSection) return;

    const kicker = heroSection.querySelector('.hero-enter-kicker');
    const title = heroSection.querySelector('h1');
    const desc = heroSection.querySelector('.hero-enter-desc');
    const ctaWrap = heroSection.querySelector('.hero-enter-cta');
    const heroCard = document.getElementById('hero-card-3d');
    const heroImg = heroCard ? heroCard.querySelector('img') : null;
    const badge1 = document.getElementById('hero-badge-1');
    const badge2 = document.getElementById('hero-badge-2');

    if (isReducedMotion || prefersReducedMotion()) {
      gsap.to([kicker, title, desc, ctaWrap, heroCard, badge1, badge2].filter(Boolean), {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        stagger: 0.05,
        ease: 'power2.out',
      });
      return;
    }

    const titleWords = title ? Array.from(title.querySelectorAll('.split-word-inner')) : [];
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    // 1. Kicker badge
    if (kicker) {
      tl.to(kicker, { opacity: 1, y: 0, duration: 0.55 }, 0);
    }

    // 2. H1 split words mask reveal
    if (titleWords.length) {
      tl.to(
        titleWords,
        {
          yPercent: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.hero.titleDuration,
          stagger: ANIMATION_CONFIG.hero.titleStagger,
          ease: 'power4.out',
        },
        0.06
      );
    }

    // 3. Subtitle / deskripsi
    if (desc) {
      tl.to(desc, { opacity: 1, y: 0, duration: ANIMATION_CONFIG.hero.elementDuration }, 0.3);
    }

    // 4. Tombol CTA
    if (ctaWrap && ctaWrap.children.length) {
      tl.to(
        ctaWrap.children,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
        },
        0.42
      );
    }

    // 5. Gambar Hero (fade + scale dari 1.15 ke 1)
    if (heroCard) {
      tl.to(
        heroCard,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
        },
        0.16
      );
    }

    if (heroImg) {
      tl.to(
        heroImg,
        {
          scale: 1,
          duration: 1.3,
          ease: 'power3.out',
        },
        0.16
      );
    }

    // 6. Floating badges masuk dengan efek spring lembut
    if (badge1) {
      tl.to(
        badge1,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          ease: 'back.out(1.6)',
        },
        0.5
      );
    }

    if (badge2) {
      tl.to(
        badge2,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          ease: 'back.out(1.6)',
        },
        0.62
      );
    }

    initHeroParallax();
  }

  /**
   * Scroll-driven Parallax untuk gambar hero & kartu badge dengan kecepatan berbeda
   * Menggunakan yPercent agar tidak berbenturan dengan properti y dari intro timeline
   */
  function initHeroParallax() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion, hasFinePointer } = app;
    if (!gsap || !ScrollTrigger || prefersReducedMotion()) return;

    const heroSection = document.getElementById('home');
    const heroCard = document.getElementById('hero-card-3d');
    const badge1 = document.getElementById('hero-badge-1');
    const badge2 = document.getElementById('hero-badge-2');

    if (!heroSection) return;

    if (badge1) badge1.classList.remove('animate-float-gentle');
    if (badge2) badge2.classList.remove('animate-float-gentle-reverse');

    // Parallax untuk kartu gambar utama
    if (heroCard) {
      gsap.fromTo(
        heroCard,
        { yPercent: 0 },
        {
          yPercent: ANIMATION_CONFIG.hero.parallaxCardYPercent,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: ANIMATION_CONFIG.hero.parallaxScrub,
          },
        }
      );
    }

    // Parallax cepat untuk Badge 1 ("Arsitektur Production-Ready")
    if (badge1) {
      gsap.fromTo(
        badge1,
        { yPercent: 0 },
        {
          yPercent: ANIMATION_CONFIG.hero.parallaxBadge1YPercent,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: ANIMATION_CONFIG.hero.parallaxScrub,
          },
        }
      );
    }

    // Parallax kecepatan berbeda untuk Badge 2 ("Standar Kualitas & SLA")
    if (badge2) {
      gsap.fromTo(
        badge2,
        { yPercent: 0 },
        {
          yPercent: ANIMATION_CONFIG.hero.parallaxBadge2YPercent,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: ANIMATION_CONFIG.hero.parallaxScrub,
          },
        }
      );
    }

    // Spatial Mouse Tilt di desktop
    if (hasFinePointer() && heroCard) {
      const rotXTo = gsap.quickTo(heroCard, 'rotationX', { duration: 0.45, ease: 'power3.out' });
      const rotYTo = gsap.quickTo(heroCard, 'rotationY', { duration: 0.45, ease: 'power3.out' });
      const b1XTo = badge1 ? gsap.quickTo(badge1, 'x', { duration: 0.45, ease: 'power3.out' }) : null;
      const b2XTo = badge2 ? gsap.quickTo(badge2, 'x', { duration: 0.45, ease: 'power3.out' }) : null;

      heroSection.addEventListener(
        'mousemove',
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          rotXTo(-ny * 5);
          rotYTo(nx * 5);
          if (b1XTo) b1XTo(nx * 14);
          if (b2XTo) b2XTo(-nx * 12);
        },
        { passive: true }
      );

      heroSection.addEventListener(
        'mouseleave',
        () => {
          rotXTo(0);
          rotYTo(0);
          if (b1XTo) b1XTo(0);
          if (b2XTo) b2XTo(0);
        },
        { passive: true }
      );
    }
  }

  app.splitElementWords = splitElementWords;
  app.prepareHeroIntro = prepareHeroIntro;
  app.playHeroIntro = playHeroIntro;
})();
