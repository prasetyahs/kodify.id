/**
 * Reveal on Scroll di Semua Section
 * - Heading (h2): split per baris dengan mask reveal
 * - Paragraf, kartu layanan, kartu proses, kartu tim, FAQ, dan kontak: fade-up + stagger 0.08s
 * - Menggunakan ScrollTrigger dengan start: "top 85%" dan once: true
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function groupWordsByVisualLine(wordInners) {
    const lines = [];
    let currentLine = [];
    let lastTop = null;

    wordInners.forEach((inner) => {
      const mask = inner.parentElement;
      const top = mask ? mask.offsetTop : inner.offsetTop;

      if (lastTop === null || Math.abs(top - lastTop) <= 6) {
        currentLine.push(inner);
        if (lastTop === null) lastTop = top;
      } else {
        if (currentLine.length) lines.push(currentLine);
        currentLine = [inner];
        lastTop = top;
      }
    });

    if (currentLine.length) {
      lines.push(currentLine);
    }

    return lines;
  }

  function initScrollReveals() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion, splitElementWords } = app;
    if (!gsap || !ScrollTrigger) return;

    const isReduced = prefersReducedMotion();

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      el.classList.add('revealed');
    });

    if (isReduced) {
      const sections = document.querySelectorAll('main > section:not(#home)');
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.85 },
          {
            opacity: 1,
            duration: 0.4,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: sec,
              start: ANIMATION_CONFIG.reveal.start,
              once: true,
            },
          }
        );
      });
      return;
    }

    // 1. Heading (h2) di seluruh section: Split per baris dengan mask reveal
    const headings = document.querySelectorAll('main section h2');
    headings.forEach((heading) => {
      const wordInners = splitElementWords(heading);
      if (!wordInners.length) return;

      gsap.set(wordInners, { yPercent: 115, opacity: 0 });

      ScrollTrigger.create({
        trigger: heading,
        start: ANIMATION_CONFIG.reveal.start,
        once: true,
        onEnter: () => {
          const lines = groupWordsByVisualLine(wordInners);
          lines.forEach((lineWords, lineIndex) => {
            gsap.to(lineWords, {
              yPercent: 0,
              opacity: 1,
              duration: ANIMATION_CONFIG.reveal.headingDuration,
              delay: lineIndex * ANIMATION_CONFIG.reveal.headingLineDelay,
              stagger: 0.018,
              ease: 'power4.out',
            });
          });
        },
      });
    });

    // 2. Section Kickers & Paragraf pengantar di tiap section
    const introParagraphs = document.querySelectorAll(
      '#about p, #services .text-center p, #projects p.text-base, section p.leading-relaxed:not(.hero-enter-desc)'
    );
    introParagraphs.forEach((p) => {
      if (
        p.closest('.service-card-item') ||
        p.closest('.project-card') ||
        p.closest('.team-card-item') ||
        p.closest('.faq-item') ||
        p.closest('#testi-slider-track')
      ) {
        return;
      }

      p.classList.add('gsap-reveal-pending');
      gsap.set(p, { y: 26, opacity: 0 });

      ScrollTrigger.create({
        trigger: p,
        start: ANIMATION_CONFIG.reveal.start,
        once: true,
        onEnter: () => {
          gsap.to(p, {
            y: 0,
            opacity: 1,
            duration: ANIMATION_CONFIG.reveal.itemDuration,
            ease: ANIMATION_CONFIG.reveal.ease,
            onComplete: () => {
              p.classList.remove('gsap-reveal-pending');
              gsap.set(p, { clearProps: 'transform' });
            },
          });
        },
      });
    });

    // 3. Staggered Cards & Groups (stagger: 0.08 detik, start: "top 85%", once: true)
    const staggerGroups = [
      // Hero bottom features strip (4 item)
      {
        container: '#home .bg-\\[\\#6576ff\\].grid',
        items: ':scope > div',
      },
      // Kartu layanan di #services (6 kartu)
      {
        container: '#services .grid',
        items: '.service-card-item',
      },
      // Kartu langkah alur kerja (2 kartu)
      {
        container: 'section:not(#services) .grid',
        items: '.service-card-item',
      },
      // Kartu anggota tim (4 kartu)
      {
        container: 'section .grid',
        items: '.team-card-item',
      },
      // FAQ items (4 accordion)
      {
        container: '.space-y-4',
        items: '.faq-item',
      },
      // Kolom kontak (info & form)
      {
        container: '#contact .grid.lg\\:grid-cols-12',
        items: ':scope > div',
      },
    ];

    const animatedItems = new WeakSet();

    staggerGroups.forEach(({ container, items }) => {
      document.querySelectorAll(container).forEach((groupEl) => {
        const children = Array.from(groupEl.querySelectorAll(items)).filter(
          (el) => !animatedItems.has(el)
        );
        if (!children.length) return;

        children.forEach((el) => {
          animatedItems.add(el);
          el.classList.add('gsap-reveal-pending');
        });
        gsap.set(children, { y: ANIMATION_CONFIG.reveal.distanceY, opacity: 0 });

        ScrollTrigger.create({
          trigger: groupEl,
          start: ANIMATION_CONFIG.reveal.start,
          once: true,
          onEnter: () => {
            gsap.to(children, {
              y: 0,
              opacity: 1,
              duration: ANIMATION_CONFIG.reveal.itemDuration,
              stagger: ANIMATION_CONFIG.reveal.itemStagger, // 0.08 detik
              ease: ANIMATION_CONFIG.reveal.ease,
              onComplete: () => {
                children.forEach((el) => {
                  el.classList.remove('gsap-reveal-pending');
                  gsap.set(el, { clearProps: 'transform' });
                });
              },
            });
          },
        });
      });
    });

    // 4. Visual FAQ kiri
    const faqImg = document.querySelector('img[alt="FAQ Customer Support Specialist"]');
    const faqVisual = faqImg ? faqImg.closest('.lg\\:col-span-5') : null;
    if (faqVisual) {
      faqVisual.classList.add('gsap-reveal-pending');
      gsap.set(faqVisual, { y: 36, opacity: 0 });
      ScrollTrigger.create({
        trigger: faqVisual,
        start: ANIMATION_CONFIG.reveal.start,
        once: true,
        onEnter: () => {
          gsap.to(faqVisual, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            onComplete: () => {
              faqVisual.classList.remove('gsap-reveal-pending');
              gsap.set(faqVisual, { clearProps: 'transform' });
            },
          });
        },
      });
    }
  }

  app.initScrollReveals = initScrollReveals;
})();
