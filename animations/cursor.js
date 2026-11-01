/**
 * Custom Cursor & Magnetic CTA (Khusus Desktop Pointer Presisi)
 * - Titik kecil yang mengikuti kursor dengan lag halus (gsap.quickTo)
 * - Membesar dan menampilkan teks "Lihat" saat hover di atas kartu proyek (.project-card)
 * - Efek magnetic lembut pada tombol-tombol CTA utama
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initCustomCursor() {
    const { gsap, ANIMATION_CONFIG, prefersReducedMotion, hasFinePointer } = app;
    if (!gsap || prefersReducedMotion() || !hasFinePointer()) return;

    let cursorRoot = document.getElementById('kodify-custom-cursor');
    if (!cursorRoot) {
      cursorRoot = document.createElement('div');
      cursorRoot.id = 'kodify-custom-cursor';
      cursorRoot.className =
        'kodify-cursor pointer-events-none fixed top-0 left-0 z-[120] hidden lg:flex items-center justify-center';
      cursorRoot.setAttribute('aria-hidden', 'true');
      cursorRoot.innerHTML = `
        <div class="kodify-cursor-pill flex items-center justify-center rounded-full bg-[#6576ff] text-white font-bold text-xs tracking-wide shadow-lg shadow-[#6576ff]/40">
          <span class="kodify-cursor-label opacity-0 scale-75 transition-none select-none">Lihat</span>
        </div>
      `;
      document.body.appendChild(cursorRoot);
    }

    const cursorPill = cursorRoot.querySelector('.kodify-cursor-pill');
    const cursorLabel = cursorRoot.querySelector('.kodify-cursor-label');

    gsap.set(cursorRoot, { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(cursorPill, { scale: 0.16 });

    const xTo = gsap.quickTo(cursorRoot, 'x', {
      duration: ANIMATION_CONFIG.cursor.followDuration,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(cursorRoot, 'y', {
      duration: ANIMATION_CONFIG.cursor.followDuration,
      ease: 'power3.out',
    });

    let isVisible = false;
    let isProjectHover = false;

    window.addEventListener(
      'mousemove',
      (e) => {
        xTo(e.clientX);
        yTo(e.clientY);

        if (!isVisible) {
          isVisible = true;
          gsap.to(cursorRoot, { opacity: 1, duration: 0.25, ease: 'power2.out' });
        }

        const overProject = Boolean(e.target.closest('.project-card'));
        if (overProject !== isProjectHover) {
          isProjectHover = overProject;
          if (isProjectHover) {
            gsap.to(cursorPill, {
              scale: 1,
              duration: 0.35,
              ease: 'back.out(1.7)',
              overwrite: 'auto',
            });
            gsap.to(cursorLabel, {
              opacity: 1,
              scale: 1,
              duration: 0.25,
              delay: 0.05,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          } else {
            gsap.to(cursorPill, {
              scale: 0.16,
              duration: 0.3,
              ease: 'power3.out',
              overwrite: 'auto',
            });
            gsap.to(cursorLabel, {
              opacity: 0,
              scale: 0.75,
              duration: 0.18,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          }
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      isVisible = false;
      gsap.to(cursorRoot, { opacity: 0, duration: 0.2 });
    });

    const magneticButtons = document.querySelectorAll(
      'header a.btn-hover, #home .hero-enter-cta a.btn-hover, #contact-submit-btn, #modal-cta-btn'
    );

    magneticButtons.forEach((btn) => {
      btn.classList.add('magnetic-cta');

      const btnXTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      const btnYTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);

        btnXTo(relX * ANIMATION_CONFIG.cursor.magneticStrength);
        btnYTo(relY * ANIMATION_CONFIG.cursor.magneticStrength);

        if (!isProjectHover) {
          gsap.to(cursorPill, { scale: 0.32, opacity: 0.45, duration: 0.25, overwrite: 'auto' });
        }
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.4)',
          overwrite: 'auto',
        });
        if (!isProjectHover) {
          gsap.to(cursorPill, { scale: 0.16, opacity: 1, duration: 0.25, overwrite: 'auto' });
        }
      });
    });
  }

  app.initCustomCursor = initCustomCursor;
})();
