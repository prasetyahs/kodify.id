/**
 * Testimonials Slider Module (Non-Module / file:// Compatible)
 * - Uses Embla Carousel (with physics drag/swipe inertia) on `#testi-wrapper` / `#testi-slider-track`
 * - Scales up the active testimonial card (`1.03`, `opacity: 1`) and dims inactive cards (`0.94`, `opacity: 0.56`)
 * - Includes autoplay & fallback drag support if Embla is unavailable
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initTestimonialsSlider() {
    const { gsap, ANIMATION_CONFIG, prefersReducedMotion } = app;
    const testiWrapper = document.getElementById('testi-wrapper');
    const testiTrack = document.getElementById('testi-slider-track');
    const prevBtn = document.getElementById('testi-prev');
    const nextBtn = document.getElementById('testi-next');

    if (!testiWrapper || !testiTrack) return () => {};

    const slides = Array.from(testiTrack.querySelectorAll('.testi-slide-item'));
    if (!slides.length) return () => {};

    const reduced = prefersReducedMotion();
    const activeScale = ANIMATION_CONFIG?.testimonials?.activeScale || 1.03;
    const inactiveScale = ANIMATION_CONFIG?.testimonials?.inactiveScale || 0.94;
    const activeOpacity = ANIMATION_CONFIG?.testimonials?.activeOpacity || 1;
    const inactiveOpacity = ANIMATION_CONFIG?.testimonials?.inactiveOpacity || 0.56;
    const animDuration = ANIMATION_CONFIG?.testimonials?.duration || 0.45;

    const updateActiveSlideVisuals = (selectedIndex) => {
      slides.forEach((slide, idx) => {
        const card = slide.firstElementChild || slide;
        const isActive = idx === selectedIndex;
        slide.classList.toggle('is-active-testimonial', isActive);

        if (reduced || !gsap) {
          card.style.opacity = '1';
          card.style.transform = 'none';
          return;
        }

        card.classList.add('gsap-controlled');
        gsap.to(card, {
          scale: isActive ? activeScale : inactiveScale,
          opacity: isActive ? activeOpacity : inactiveOpacity,
          duration: animDuration,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    };

    // Use EmblaCarousel if loaded from CDN
    if (typeof window.EmblaCarousel === 'function' && !reduced) {
      try {
        testiTrack.style.transition = 'none';
        testiWrapper.classList.add('cursor-grab', 'active:cursor-grabbing', 'select-none');

        const embla = window.EmblaCarousel(testiWrapper, {
          loop: true,
          align: 'center',
          dragFree: false,
          skipSnaps: false,
          duration: 28,
        });

        let autoplayTimer = null;
        const startAutoplay = () => {
          stopAutoplay();
          autoplayTimer = setInterval(() => {
            embla.scrollNext();
          }, 4200);
        };
        const stopAutoplay = () => {
          if (autoplayTimer) {
            clearInterval(autoplayTimer);
            autoplayTimer = null;
          }
        };

        const onSelect = () => {
          updateActiveSlideVisuals(embla.selectedScrollSnap());
        };

        embla.on('init', onSelect);
        embla.on('select', onSelect);
        embla.on('pointerDown', stopAutoplay);
        embla.on('pointerUp', startAutoplay);

        onSelect();
        startAutoplay();

        testiWrapper.addEventListener('mouseenter', stopAutoplay);
        testiWrapper.addEventListener('mouseleave', startAutoplay);

        const onPrev = (e) => {
          e.preventDefault();
          embla.scrollPrev();
          startAutoplay();
        };
        const onNext = (e) => {
          e.preventDefault();
          embla.scrollNext();
          startAutoplay();
        };

        prevBtn?.addEventListener('click', onPrev);
        nextBtn?.addEventListener('click', onNext);

        return () => {
          stopAutoplay();
          testiWrapper.removeEventListener('mouseenter', stopAutoplay);
          testiWrapper.removeEventListener('mouseleave', startAutoplay);
          prevBtn?.removeEventListener('click', onPrev);
          nextBtn?.removeEventListener('click', onNext);
          embla.destroy();
        };
      } catch (_err) {
        // Fallback below if Embla fails
      }
    }

    // Fallback: Pointer drag / swipe slider with active card focus
    let currentIndex = 0;
    const total = slides.length;

    const goToSlide = (index) => {
      currentIndex = ((index % total) + total) % total;
      const firstSlide = slides[0];
      const slideWidth = firstSlide ? firstSlide.getBoundingClientRect().width : testiWrapper.clientWidth / 3;
      const maxOffset = Math.max(0, slides.length * slideWidth - testiWrapper.clientWidth);
      const targetOffset = Math.min(currentIndex * slideWidth, maxOffset);

      if (gsap && !reduced) {
        testiTrack.style.transition = 'none';
        gsap.to(testiTrack, {
          x: -targetOffset,
          duration: 0.6,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else {
        testiTrack.style.transform = `translateX(-${targetOffset}px)`;
      }
      updateActiveSlideVisuals(currentIndex);
    };

    goToSlide(0);

    let startX = 0;
    let isDragging = false;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      testiWrapper.classList.add('cursor-grabbing');
    };
    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      testiWrapper.classList.remove('cursor-grabbing');
      const diff = e.clientX - startX;
      if (diff < -40) goToSlide(currentIndex + 1);
      else if (diff > 40) goToSlide(currentIndex - 1);
    };

    testiWrapper.classList.add('cursor-grab', 'select-none');
    testiWrapper.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      testiWrapper.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }

  app.initTestimonialsSlider = initTestimonialsSlider;
  app.initTestimonials = initTestimonialsSlider;
})();
