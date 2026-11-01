/**
 * Marquee Tech Stack Animation
 * - Mengubah daftar pill tech stack di #about menjadi infinite horizontal marquee
 * - Kecepatan marquee merespons velocity scroll secara dinamis
 * - Pause halus saat kursor hover di atas barisan marquee
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initTechMarquee() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion, getLenis } = app;
    const aboutSection = document.getElementById('about');
    if (!aboutSection || !gsap) return;

    const pillsContainer = aboutSection.querySelector('.space-y-4.max-w-4xl') || aboutSection.querySelector('.tech-marquee-viewport');
    if (!pillsContainer || pillsContainer.dataset.marqueeInit === 'true') return;

    if (prefersReducedMotion()) {
      return;
    }

    const originalPills = Array.from(pillsContainer.querySelectorAll('.pill-hover'));
    if (!originalPills.length) return;

    pillsContainer.dataset.marqueeInit = 'true';
    pillsContainer.classList.remove('max-w-4xl', 'space-y-4');
    pillsContainer.classList.add('w-full', 'overflow-hidden', 'py-3', 'tech-marquee-viewport');

    const track = document.createElement('div');
    track.className = 'tech-marquee-track flex items-center gap-4 w-max will-change-transform';

    for (let setIndex = 0; setIndex < 3; setIndex++) {
      const group = document.createElement('div');
      group.className = 'tech-marquee-group flex items-center gap-4 shrink-0 pr-4';
      if (setIndex > 0) {
        group.setAttribute('aria-hidden', 'true');
      }

      originalPills.forEach((pill) => {
        const clonedPill = pill.cloneNode(true);
        clonedPill.classList.add('shrink-0');
        group.appendChild(clonedPill);
      });

      track.appendChild(group);
    }

    pillsContainer.innerHTML = '';
    pillsContainer.appendChild(track);

    const marqueeTween = gsap.to(track, {
      xPercent: -33.333333,
      duration: ANIMATION_CONFIG.marquee.baseDuration,
      ease: 'none',
      repeat: -1,
    });

    let isHovered = false;
    let velocityDecayCall = null;

    pillsContainer.addEventListener('mouseenter', () => {
      isHovered = true;
      gsap.to(marqueeTween, {
        timeScale: 0,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: true,
      });
    });

    pillsContainer.addEventListener('mouseleave', () => {
      isHovered = false;
      gsap.to(marqueeTween, {
        timeScale: 1,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: true,
      });
    });

    const applyScrollVelocity = (rawVelocity) => {
      if (isHovered) return;

      const absVel = Math.min(Math.abs(rawVelocity), 3500);
      const boost = (absVel / 1000) * ANIMATION_CONFIG.marquee.velocityMultiplier;
      const targetScale = Math.min(1 + boost, ANIMATION_CONFIG.marquee.maxTimeScale);

      gsap.to(marqueeTween, {
        timeScale: targetScale,
        duration: 0.18,
        ease: 'power1.out',
        overwrite: 'auto',
      });

      if (velocityDecayCall) velocityDecayCall.kill();
      velocityDecayCall = gsap.delayedCall(0.15, () => {
        if (!isHovered) {
          gsap.to(marqueeTween, {
            timeScale: 1,
            duration: 0.65,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      });
    };

    const lenis = getLenis ? getLenis() : null;
    if (lenis) {
      lenis.on('scroll', ({ velocity }) => {
        applyScrollVelocity(velocity * 55);
      });
    } else if (ScrollTrigger) {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          applyScrollVelocity(self.getVelocity());
        },
      });
    }
  }

  app.initTechMarquee = initTechMarquee;
})();
