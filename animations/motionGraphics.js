/**
 * Scroll-Driven Motion Graphics System - Kodify (kodify.web.id)
 * Menambahkan lapisan motion graphic vektor & kinetik di seluruh halaman yang bereaksi terhadap scroll:
 * 1. Kinetic Scroll Progress Bar di puncak viewport
 * 2. Ambient Parallax Geometric Stage (wireframe hexagon, orbital ring, code badge, dot grid)
 * 3. Scroll-Drawing SVG Data-Flow Dividers antar section (garis vektor tergambar mengikuti scroll)
 * 4. Kinetic Outline Typography di belakang section #why-kodify (bergerak berlawanan arah saat scroll)
 * 5. Orbital & Radar SVG Rings di #about, .stats-banner, #testimonials, dan #contact
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function injectStyles() {
    if (document.getElementById('kodify-motion-graphics-styles')) return;
    const style = document.createElement('style');
    style.id = 'kodify-motion-graphics-styles';
    style.textContent = `
      .mg-scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        z-index: 70;
        pointer-events: none;
        transform-origin: left center;
        transform: scaleX(0);
        background: linear-gradient(90deg, #6576ff 0%, #8b5cf6 50%, #38bdf8 100%);
        box-shadow: 0 0 12px rgba(101, 118, 255, 0.55);
        will-change: transform;
      }
      .mg-ambient-stage {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
      }
      .mg-shape {
        position: absolute;
        will-change: transform;
        opacity: 0.55;
      }
      .mg-divider-wrap {
        position: relative;
        width: 100%;
        height: 52px;
        overflow: hidden;
        pointer-events: none;
        z-index: 5;
        margin: -18px 0;
      }
      .mg-divider-wrap.mg-divider-after-solid {
        margin: 14px 0 -18px 0;
      }
      .mg-divider-wrap.mg-divider-before-solid {
        margin: -18px 0 14px 0;
      }
      .mg-divider-wrap.mg-divider-before-footer {
        margin: -16px 0 16px 0;
      }
      .mg-kinetic-bg {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 1.5rem 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
        user-select: none;
      }
      .mg-kinetic-row {
        white-space: nowrap;
        font-weight: 900;
        font-size: clamp(3.5rem, 8vw, 7rem);
        line-height: 1;
        letter-spacing: 0.04em;
        color: transparent;
        -webkit-text-stroke: 1.25px rgba(101, 118, 255, 0.09);
        will-change: transform;
      }
      @keyframes mgPulseNode {
        0%, 100% { opacity: 0.55; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.35); }
      }
      .mg-pulse-node {
        transform-box: fill-box;
        transform-origin: center;
        animation: mgPulseNode 2.6s ease-in-out infinite;
      }
      @keyframes mgPulseDot {
        0%, 100% { opacity: 0.65; transform: translate(-50%, -50%) scale(1); }
        50% { opacity: 1; transform: translate(-50%, -50%) scale(1.35); }
      }
      .mg-divider-dot {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background-color: #6576ff;
        box-shadow: 0 0 10px rgba(101, 118, 255, 0.55);
        transform: translate(-50%, -50%);
        animation: mgPulseDot 2.6s ease-in-out infinite;
        pointer-events: none;
      }
      @media (max-width: 767px) {
        .mg-shape-desktop-only {
          display: none;
        }
        .mg-divider-wrap {
          height: 36px;
          margin: -10px 0;
        }
        .mg-divider-wrap.mg-divider-after-solid {
          margin: 10px 0 -10px 0;
        }
        .mg-divider-wrap.mg-divider-before-solid {
          margin: -10px 0 10px 0;
        }
        .mg-divider-wrap.mg-divider-before-footer {
          margin: -10px 0 12px 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .mg-scroll-progress {
          display: none;
        }
        .mg-pulse-node {
          animation: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * 1. Top Kinetic Scroll Progress Bar
   */
  function createScrollProgressBar(gsap, ScrollTrigger) {
    if (document.getElementById('mg-scroll-progress')) return;
    const bar = document.createElement('div');
    bar.id = 'mg-scroll-progress';
    bar.className = 'mg-scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });
  }

  /**
   * 2. Global Ambient Parallax Geometric Stage
   */
  function createAmbientGeometricStage(gsap, ScrollTrigger) {
    if (document.getElementById('mg-ambient-stage')) return;
    const stage = document.createElement('div');
    stage.id = 'mg-ambient-stage';
    stage.className = 'mg-ambient-stage';
    stage.setAttribute('aria-hidden', 'true');

    stage.innerHTML = `
      <!-- Top-Right Rotating Dashed Orbital Ring -->
      <svg class="mg-shape mg-orbit-tr mg-shape-desktop-only" style="top: 12vh; right: -45px; width: 220px; height: 220px;" viewBox="0 0 220 220" fill="none">
        <circle cx="110" cy="110" r="92" stroke="#6576ff" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="6 8"/>
        <circle cx="110" cy="110" r="64" stroke="#8b5cf6" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="3 6"/>
        <circle cx="202" cy="110" r="5" fill="#6576ff" fill-opacity="0.45" class="mg-pulse-node"/>
        <circle cx="46" cy="110" r="3.5" fill="#38bdf8" fill-opacity="0.5"/>
      </svg>

      <!-- Mid-Left Wireframe Hexagon -->
      <svg class="mg-shape mg-hex-ml mg-shape-desktop-only" style="top: 42vh; left: 2vw; width: 110px; height: 110px;" viewBox="0 0 120 120" fill="none">
        <polygon points="60,8 106,34 106,86 60,112 14,86 14,34" stroke="#6576ff" stroke-opacity="0.18" stroke-width="1.5" fill="rgba(101,118,255,0.03)"/>
        <polygon points="60,24 92,42 92,78 60,96 28,78 28,42" stroke="#8b5cf6" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="4 4"/>
      </svg>

      <!-- Mid-Right Floating Code Brackets -->
      <svg class="mg-shape mg-code-mr mg-shape-desktop-only" style="top: 66vh; right: 2.5vw; width: 88px; height: 88px;" viewBox="0 0 96 96" fill="none">
        <rect x="6" y="6" width="84" height="84" rx="22" stroke="#6576ff" stroke-opacity="0.15" stroke-width="1.5" fill="rgba(255,255,255,0.35)"/>
        <polyline points="36,34 22,48 36,62" stroke="#6576ff" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="60,34 74,48 60,62" stroke="#8b5cf6" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="52" y1="30" x2="44" y2="66" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="2.2" stroke-linecap="round"/>
      </svg>

      <!-- Bottom-Left Dot Matrix Cluster -->
      <svg class="mg-shape mg-dots-bl mg-shape-desktop-only" style="top: 78vh; left: 3vw; width: 120px; height: 120px;" viewBox="0 0 120 120" fill="none">
        <g fill="#6576ff" fill-opacity="0.18">
          <circle cx="15" cy="15" r="2.5"/><circle cx="45" cy="15" r="2.5"/><circle cx="75" cy="15" r="2.5"/><circle cx="105" cy="15" r="2.5"/>
          <circle cx="15" cy="45" r="2.5"/><circle cx="45" cy="45" r="2.5"/><circle cx="75" cy="45" r="2.5"/><circle cx="105" cy="45" r="2.5"/>
          <circle cx="15" cy="75" r="2.5"/><circle cx="45" cy="75" r="2.5"/><circle cx="75" cy="75" r="2.5"/><circle cx="105" cy="75" r="2.5"/>
          <circle cx="15" cy="105" r="2.5"/><circle cx="45" cy="105" r="2.5"/><circle cx="75" cy="105" r="2.5"/><circle cx="105" cy="105" r="2.5"/>
        </g>
      </svg>
    `;

    // Pastikan main berada di atas stage ambient
    const mainEl = document.querySelector('main');
    if (mainEl && !mainEl.classList.contains('relative')) {
      mainEl.classList.add('relative', 'z-10');
    }
    const footerEl = document.querySelector('footer');
    if (footerEl && !footerEl.classList.contains('relative')) {
      footerEl.classList.add('relative', 'z-10');
    }

    document.body.prepend(stage);

    const scrubConfig = {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
    };

    gsap.to(stage.querySelector('.mg-orbit-tr'), {
      rotation: 320,
      y: 120,
      ease: 'none',
      scrollTrigger: scrubConfig,
    });

    gsap.to(stage.querySelector('.mg-hex-ml'), {
      rotation: -220,
      y: -140,
      x: 24,
      ease: 'none',
      scrollTrigger: scrubConfig,
    });

    gsap.to(stage.querySelector('.mg-code-mr'), {
      rotation: 45,
      y: -180,
      x: -20,
      ease: 'none',
      scrollTrigger: scrubConfig,
    });

    gsap.to(stage.querySelector('.mg-dots-bl'), {
      y: -90,
      rotation: 25,
      ease: 'none',
      scrollTrigger: scrubConfig,
    });
  }

  /**
   * 3. Scroll-Drawing SVG Data-Flow Dividers di bawah setiap Section
   * Menyesuaikan margin otomatis jika berbatasan dengan section solid biru atau footer,
   * serta aman terhadap .pin-spacer milik GSAP pada section #projects.
   */
  function createScrollDrawDividers(gsap, ScrollTrigger) {
    const sections = Array.from(document.querySelectorAll('main section'));
    sections.forEach((section, idx) => {
      if (!section.parentElement) return;
      const anchor = section.parentElement.classList.contains('pin-spacer')
        ? section.parentElement
        : section;

      if (anchor.nextElementSibling && anchor.nextElementSibling.classList.contains('mg-divider-wrap')) {
        return;
      }

      const nextSection = sections[idx + 1] || null;
      const endsWithSolid =
        section.classList.contains('bg-[#6576ff]') || Boolean(section.querySelector('.stats-banner'));
      const nextIsSolid = Boolean(nextSection && nextSection.classList.contains('bg-[#6576ff]'));
      const isLastSection = idx === sections.length - 1;

      const flip = idx % 2 === 1;
      const wrap = document.createElement('div');
      wrap.className = 'mg-divider-wrap';
      if (endsWithSolid) {
        wrap.classList.add('mg-divider-after-solid');
      } else if (nextIsSolid) {
        wrap.classList.add('mg-divider-before-solid');
      } else if (isLastSection) {
        wrap.classList.add('mg-divider-before-footer');
      }
      wrap.setAttribute('aria-hidden', 'true');

      const pathD = flip
        ? 'M0,44 C260,8 480,52 720,28 C960,4 1180,48 1440,14'
        : 'M0,16 C280,52 480,4 720,28 C960,52 1220,10 1440,42';

      wrap.innerHTML = `
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" class="w-full h-full">
          <defs>
            <linearGradient id="mg-grad-${idx}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#6576ff" stop-opacity="0.05"/>
              <stop offset="30%" stop-color="#6576ff" stop-opacity="0.45"/>
              <stop offset="70%" stop-color="#8b5cf6" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.08"/>
            </linearGradient>
          </defs>
          <path d="${pathD}" fill="none" stroke="rgba(101,118,255,0.08)" stroke-width="1.5" stroke-dasharray="4 6"/>
          <path class="mg-draw-path" d="${pathD}" fill="none" stroke="url(#mg-grad-${idx})" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span class="mg-divider-dot"></span>
      `;

      anchor.insertAdjacentElement('afterend', wrap);

      const drawPath = wrap.querySelector('.mg-draw-path');
      if (drawPath && typeof drawPath.getTotalLength === 'function') {
        const len = drawPath.getTotalLength();
        gsap.set(drawPath, { strokeDasharray: len });
        gsap.fromTo(
          drawPath,
          { strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 92%',
              end: 'top 30%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });
  }

  /**
   * 4. Kinetic Outline Typography di belakang #why-kodify
   */
  function createWhyKodifyKineticBg(gsap, ScrollTrigger) {
    const section = document.querySelector('#why-kodify');
    if (!section || section.querySelector('.mg-kinetic-bg')) return;

    section.classList.add('relative', 'overflow-hidden');
    const inner = section.querySelector('.max-w-7xl');
    if (inner) inner.classList.add('relative', 'z-10');

    const bg = document.createElement('div');
    bg.className = 'mg-kinetic-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <div class="mg-kinetic-row mg-row-left">KODIFY • MOBILE APP • WEB SAAS • AI INTEGRATION • WMS •</div>
      <div class="mg-kinetic-row mg-row-right">CLEAN CODE • SCALABLE • FAST DELIVERY • DIRECT ENGINEER •</div>
    `;
    section.prepend(bg);

    gsap.fromTo(
      bg.querySelector('.mg-row-left'),
      { xPercent: 8 },
      {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      bg.querySelector('.mg-row-right'),
      { xPercent: -16 },
      {
        xPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  }

  /**
   * 5. Section-Specific Orbital & Radar Vector Motion Graphics
   */
  function createSectionAccents(gsap, ScrollTrigger) {
    // (a) Stats Banner: Counter-rotating white geometric arcs
    const statsBanner = document.querySelector('.stats-banner');
    if (statsBanner && !statsBanner.querySelector('.mg-stats-rings')) {
      statsBanner.classList.add('relative', 'overflow-hidden');
      const statsInner = statsBanner.querySelector('.max-w-7xl');
      if (statsInner) statsInner.classList.add('relative', 'z-10');

      const rings = document.createElement('div');
      rings.className = 'mg-stats-rings pointer-events-none absolute inset-0 overflow-hidden z-0';
      rings.setAttribute('aria-hidden', 'true');
      rings.innerHTML = `
        <svg class="mg-stats-ring-l absolute -left-24 -top-24 w-72 h-72 opacity-20" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="100" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10 10"/>
          <circle cx="120" cy="120" r="70" stroke="#ffffff" stroke-width="1" stroke-dasharray="4 8"/>
        </svg>
        <svg class="mg-stats-ring-r absolute -right-24 -bottom-24 w-80 h-80 opacity-20" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="105" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="14 8"/>
          <polygon points="120,28 200,74 200,166 120,212 40,166 40,74" stroke="#ffffff" stroke-width="1" stroke-opacity="0.7"/>
        </svg>
      `;
      statsBanner.prepend(rings);

      gsap.to(rings.querySelector('.mg-stats-ring-l'), {
        rotation: 120,
        ease: 'none',
        scrollTrigger: { trigger: statsBanner, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
      gsap.to(rings.querySelector('.mg-stats-ring-r'), {
        rotation: -120,
        ease: 'none',
        scrollTrigger: { trigger: statsBanner, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    }

    // (b) Contact Section: Concentric Radar / Signal Rings expanding on scroll
    const contact = document.querySelector('#contact');
    if (contact && !contact.querySelector('.mg-contact-radar')) {
      const radar = document.createElement('div');
      radar.className = 'mg-contact-radar pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden -z-10';
      radar.setAttribute('aria-hidden', 'true');
      radar.innerHTML = `
        <svg class="mg-radar-svg w-[760px] h-[760px] max-w-none opacity-40" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="130" stroke="#6576ff" stroke-opacity="0.16" stroke-width="1.2" stroke-dasharray="6 8"/>
          <circle cx="300" cy="300" r="205" stroke="#8b5cf6" stroke-opacity="0.12" stroke-width="1.2" stroke-dasharray="10 10"/>
          <circle cx="300" cy="300" r="280" stroke="#6576ff" stroke-opacity="0.09" stroke-width="1.2"/>
          <circle cx="430" cy="300" r="4" fill="#6576ff" fill-opacity="0.5"/>
          <circle cx="300" cy="95" r="4" fill="#8b5cf6" fill-opacity="0.45"/>
        </svg>
      `;
      contact.prepend(radar);

      gsap.fromTo(
        radar.querySelector('.mg-radar-svg'),
        { scale: 0.86, rotation: -25 },
        {
          scale: 1.08,
          rotation: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: contact,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );
    }

    // (c) Testimonials: Subtle floating geometric orbit synced with scroll
    const testimonials = document.querySelector('#testimonials');
    if (testimonials && !testimonials.querySelector('.mg-testi-orbit-wrap')) {
      const orbitWrap = document.createElement('div');
      orbitWrap.className = 'mg-testi-orbit-wrap pointer-events-none absolute right-[-80px] top-1/2 -translate-y-1/2 w-[360px] h-[360px] opacity-15 z-0';
      orbitWrap.setAttribute('aria-hidden', 'true');
      orbitWrap.innerHTML = `
        <svg class="mg-testi-orbit w-full h-full" viewBox="0 0 360 360" fill="none">
          <circle cx="180" cy="180" r="150" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="8 12"/>
          <circle cx="180" cy="180" r="105" stroke="#ffffff" stroke-width="1" stroke-dasharray="3 9"/>
          <circle cx="330" cy="180" r="5" fill="#ffffff"/>
        </svg>
      `;
      testimonials.prepend(orbitWrap);

      gsap.to(orbitWrap.querySelector('.mg-testi-orbit'), {
        rotation: 160,
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: testimonials,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
    }

    // (d) Subtle depth parallax on FAQ visual image frame
    const faqImg = document.querySelector('img[alt="FAQ Customer Support Specialist"]');
    if (faqImg) {
      gsap.fromTo(
        faqImg,
        { scale: 1.1, yPercent: -5 },
        {
          scale: 1.02,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: faqImg.closest('section') || faqImg,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );
    }
  }

  function initMotionGraphics() {
    const { gsap, ScrollTrigger, prefersReducedMotion } = app;
    if (!gsap || !ScrollTrigger) return;

    injectStyles();

    if (prefersReducedMotion && prefersReducedMotion()) {
      return;
    }

    createScrollProgressBar(gsap, ScrollTrigger);
    createAmbientGeometricStage(gsap, ScrollTrigger);
    createScrollDrawDividers(gsap, ScrollTrigger);
    createWhyKodifyKineticBg(gsap, ScrollTrigger);
    createSectionAccents(gsap, ScrollTrigger);
  }

  app.initMotionGraphics = initMotionGraphics;
})();
