/**
 * Portofolio Horizontal Scroll Animation (Efek Utama - Gaya Lando Norris)
 * - Desktop (>= 768px): Pin section #projects, geser kartu proyek secara horizontal (scrub: 1, pin: true, anticipatePin: 1)
 * - Parallax internal pada gambar di dalam tiap kartu (bergeser berlawanan arah scroll)
 * - Progress bar tipis (transform: scaleX) dan indikator nomor proyek "01 / 05" yang ter-update saat scroll
 * - Hover kartu: gambar zoom halus, judul bergeser, dan muncul label "Lihat Detail"
 * - Mobile (< 768px): Tanpa horizontal pin, menggunakan layout vertikal + scroll reveal biasa
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initProjectsPortfolio() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion } = app;
    const section = document.getElementById('projects');
    const track = document.getElementById('projects-slider-track');
    if (!section || !track || !gsap || !ScrollTrigger) return;

    track.querySelectorAll('.project-clone').forEach((clone) => clone.remove());
    track.classList.remove('transition-transform', 'duration-500', 'ease-out');
    track.style.transition = 'none';

    const slides = Array.from(track.querySelectorAll('.project-slide-item'));
    const totalProjects = slides.length;
    if (!totalProjects) return;

    slides.forEach((slide, index) => {
      const card = slide.querySelector('.project-card');
      if (!card) return;

      const imgBox = card.querySelector('div.relative.overflow-hidden');
      const img = imgBox ? imgBox.querySelector('img') : null;

      if (imgBox && img && !imgBox.querySelector('.project-img-parallax')) {
        const parallaxWrap = document.createElement('div');
        parallaxWrap.className = 'project-img-parallax w-full h-full will-change-transform';
        img.parentNode.insertBefore(parallaxWrap, img);
        parallaxWrap.appendChild(img);

        const indexBadge = document.createElement('span');
        indexBadge.className =
          'project-index-pill absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-xs font-extrabold tracking-wider';
        indexBadge.textContent = String(index + 1).padStart(2, '0');
        imgBox.appendChild(indexBadge);

        const hoverLabel = document.createElement('div');
        hoverLabel.className =
          'project-hover-label absolute bottom-3.5 right-3.5 z-10 px-3.5 py-1.5 rounded-full bg-[#6576ff] text-white text-xs font-bold shadow-lg flex items-center gap-1.5 pointer-events-none';
        hoverLabel.innerHTML = `
          <span>Lihat Detail</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        `;
        imgBox.appendChild(hoverLabel);
      }
    });

    let progressHud = document.getElementById('projects-scroll-hud');
    if (!progressHud) {
      const headerRow = section.querySelector('.flex.flex-col.sm\\:flex-row');
      progressHud = document.createElement('div');
      progressHud.id = 'projects-scroll-hud';
      progressHud.className = 'projects-hud flex flex-col items-start sm:items-end gap-2.5 shrink-0';
      progressHud.innerHTML = `
        <div class="flex items-baseline gap-1.5 font-extrabold tracking-tight select-none" aria-live="polite">
          <span id="projects-counter-current" class="text-2xl sm:text-3xl text-[#6576ff] tabular-nums">01</span>
          <span class="text-slate-300 text-lg font-bold">/</span>
          <span id="projects-counter-total" class="text-sm sm:text-base text-slate-400 tabular-nums">${String(totalProjects).padStart(2, '0')}</span>
        </div>
        <div class="w-40 sm:w-52 h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
          <div id="projects-progress-fill" class="w-full h-full bg-[#6576ff] rounded-full origin-left will-change-transform" style="transform: scaleX(0.2);"></div>
        </div>
      `;
      if (headerRow) {
        headerRow.appendChild(progressHud);
      }
    }

    const counterCurrentEl = document.getElementById('projects-counter-current');
    const progressFillEl = document.getElementById('projects-progress-fill');

    if (prefersReducedMotion()) {
      track.classList.add('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3', 'gap-6');
      track.classList.remove('flex');
      slides.forEach((s) => {
        s.className = 'project-slide-item w-full flex';
      });
      if (progressHud) progressHud.classList.add('hidden');
      return;
    }

    const mm = gsap.matchMedia();

    // DESKTOP (>= 768px): Horizontal Pin + Scrub + Internal Image Parallax
    mm.add(`(min-width: ${ANIMATION_CONFIG.projects.breakpoint}px)`, () => {
      if (progressHud) progressHud.classList.remove('hidden');

      const viewportWrapper = track.parentElement;
      track.classList.add('projects-horizontal-track');

      const getScrollDistance = () => {
        if (!viewportWrapper) return 0;
        return Math.max(0, track.scrollWidth - viewportWrapper.clientWidth);
      };

      const parallaxWraps = track.querySelectorAll('.project-img-parallax');
      gsap.set(parallaxWraps, {
        scale: 1.24,
        xPercent: -ANIMATION_CONFIG.projects.imageParallaxPercent,
      });

      const updateProgressUI = (progress) => {
        const clamped = Math.min(1, Math.max(0, progress));
        const minScale = 1 / totalProjects;
        const scaleVal = minScale + clamped * (1 - minScale);

        if (progressFillEl) {
          gsap.set(progressFillEl, { scaleX: scaleVal });
        }
        if (counterCurrentEl) {
          const activeIdx = Math.min(
            totalProjects,
            Math.max(1, Math.round(clamped * (totalProjects - 1)) + 1)
          );
          counterCurrentEl.textContent = String(activeIdx).padStart(2, '0');
        }
      };

      updateProgressUI(0);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: ANIMATION_CONFIG.projects.scrub,
          anticipatePin: 1,
          start: 'center center',
          end: () => `+=${Math.max(getScrollDistance() * 1.25, 950)}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            updateProgressUI(self.progress);
          },
        },
      });

      tl.to(
        track,
        {
          x: () => -getScrollDistance(),
          ease: 'none',
        },
        0
      );

      if (parallaxWraps.length) {
        tl.fromTo(
          parallaxWraps,
          { xPercent: -ANIMATION_CONFIG.projects.imageParallaxPercent },
          {
            xPercent: ANIMATION_CONFIG.projects.imageParallaxPercent,
            ease: 'none',
          },
          0
        );
      }

      return () => {
        gsap.set(track, { clearProps: 'transform' });
        gsap.set(parallaxWraps, { clearProps: 'transform' });
        track.classList.remove('projects-horizontal-track');
      };
    });

    // MOBILE (< 768px): Layout Vertikal + Scroll Reveal Biasa (Tanpa Pin)
    mm.add(`(max-width: ${ANIMATION_CONFIG.projects.breakpoint - 1}px)`, () => {
      if (progressHud) progressHud.classList.add('hidden');

      track.classList.add('projects-vertical-stack');
      const cards = slides.map((s) => s.querySelector('.project-card')).filter(Boolean);

      cards.forEach((c) => c.classList.add('gsap-reveal-pending'));
      gsap.set(cards, { y: 28, opacity: 0 });

      ScrollTrigger.batch(cards, {
        start: ANIMATION_CONFIG.reveal.start,
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            onComplete: () => {
              batch.forEach((c) => {
                c.classList.remove('gsap-reveal-pending');
                gsap.set(c, { clearProps: 'transform' });
              });
            },
          });
        },
      });

      return () => {
        track.classList.remove('projects-vertical-stack');
        gsap.set(cards, { clearProps: 'transform,opacity' });
      };
    });
  }

  app.initProjectsPortfolio = initProjectsPortfolio;
})();
