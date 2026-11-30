/**
 * Main Entrypoint - PT Kodify Teknologi Berkarya (kodify.web.id)
 * Mengorkestrasi seluruh lapisan animasi scroll-driven (Lenis + GSAP + ScrollTrigger)
 * Kompatibel penuh baik dibuka langsung via file:// maupun melalui HTTP server (tanpa CORS error).
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  document.addEventListener('DOMContentLoaded', () => {
    // (a) Setup Smooth Scroll (Lenis + GSAP Ticker Sync)
    if (app.initSmoothScroll) app.initSmoothScroll();

    // (b) Jalankan Preloader segera sambil menunggu @tailwindcss/browser@4 selesai menyusun layout
    if (app.prepareHeroIntro) app.prepareHeroIntro();

    let scrollModulesReady = false;
    const initScrollDrivenModules = () => {
      if (scrollModulesReady) return;
      scrollModulesReady = true;

      // (c) Reveal on Scroll, Statistik Counter & Marquee Tech Stack
      if (app.initTechMarquee) app.initTechMarquee();
      if (app.initScrollReveals) app.initScrollReveals();
      if (app.initCounters) app.initCounters();

      // (d) Horizontal Scroll Portofolio (#projects) dengan matchMedia Desktop/Mobile
      if (app.initProjectsPortfolio) app.initProjectsPortfolio();

      // (e) Motion Graphics berbasis Scroll (dijalankan setelah pin #projects agar posisi ScrollTrigger akurat)
      if (app.initMotionGraphics) app.initMotionGraphics();

      // (f) Navbar, Modal Detail Proyek, Testimoni Inertia Slider, Cursor Kustom, FAQ & Footer
      if (app.initNavbar) app.initNavbar();
      if (app.initProjectModal) app.initProjectModal();
      if (app.initTestimonialsSlider) app.initTestimonialsSlider();
      if (app.initCustomCursor) app.initCustomCursor();
      if (app.initFaqAccordion) app.initFaqAccordion();
      if (app.initFooterReveal) app.initFooterReveal();

      // Urutkan & refresh ScrollTrigger agar semua trigger di bawah #projects menghitung tinggi pin-spacer
      if (app.ScrollTrigger) {
        app.ScrollTrigger.sort();
        app.ScrollTrigger.refresh();
      }

      // Refresh ScrollTrigger setelah seluruh layout & gambar selesai dimuat
      setupScrollTriggerImageRefresh();
    };

    if (app.waitForTailwindReady) {
      app.waitForTailwindReady(initScrollDrivenModules);
    } else {
      initScrollDrivenModules();
    }

    if (app.initPreloader) {
      app.initPreloader((isReducedMotion) => {
        initScrollDrivenModules();
        if (app.playHeroIntro) app.playHeroIntro(isReducedMotion);
      });
    }

    // Form Konsultasi, Pricing Toggle & Filter Pills
    initInteractiveControls();
    initContactForm();
  });

  function initInteractiveControls() {
    // Pricing Toggle (Monthly / Yearly)
    const toggleButtons = document.querySelectorAll('.toggle-option-btn');
    const priceValues = document.querySelectorAll('.pricing-price-val');
    const pricePeriods = document.querySelectorAll('.pricing-period');

    toggleButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleButtons.forEach((b) => {
          b.classList.remove('active', 'bg-white', 'text-[#6576ff]', 'shadow-sm');
          b.classList.add('text-white');
        });

        btn.classList.add('active', 'bg-white', 'text-[#6576ff]', 'shadow-sm');
        btn.classList.remove('text-white');

        const isYearly = btn.dataset.period === 'yearly';
        priceValues.forEach((priceEl) => {
          priceEl.textContent = isYearly ? priceEl.dataset.yearly : priceEl.dataset.monthly;
        });

        pricePeriods.forEach((periodEl) => {
          periodEl.textContent = isYearly ? '/yr' : '/mo';
        });
      });
    });

    // Category / Service Filter Pills
    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => {
          p.classList.remove('active', 'bg-[#6576ff]', 'text-white', 'border-[#6576ff]', 'shadow-md', 'shadow-[#6576ff]/35');
          p.classList.add('bg-white', 'text-slate-700', 'border-slate-200', 'shadow-sm');
        });

        pill.classList.add('active', 'bg-[#6576ff]', 'text-white', 'border-[#6576ff]', 'shadow-md', 'shadow-[#6576ff]/35');
        pill.classList.remove('bg-white', 'text-slate-700', 'border-slate-200', 'shadow-sm');
      });
    });
  }

  function setupScrollTriggerImageRefresh() {
    const ScrollTrigger = app.ScrollTrigger;
    if (!ScrollTrigger) return;

    let refreshTimer = null;
    const requestRefresh = () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    window.addEventListener('load', () => {
      ScrollTrigger.refresh();
    });

    const images = document.querySelectorAll('img');
    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', requestRefresh, { once: true });
        img.addEventListener('error', requestRefresh, { once: true });
      }
    });

    requestRefresh();
  }

  function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-form-status');
    const contactSubmitBtn = document.getElementById('contact-submit-btn');
    const contactBtnText = document.getElementById('contact-btn-text');
    const contactBtnIcon = document.getElementById('contact-btn-icon');
    const contactBtnSpinner = document.getElementById('contact-btn-spinner');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('contact-name')?.value || '').trim();
      const phone = (document.getElementById('contact-phone')?.value || '').trim();
      const email = (document.getElementById('contact-email')?.value || '').trim();
      const service = (document.getElementById('contact-service')?.value || '').trim();
      const budget = (document.getElementById('contact-budget')?.value || '').trim();
      const message = (document.getElementById('contact-message')?.value || '').trim();

      if (!name || !phone || !email || !message) {
        if (contactStatus) {
          contactStatus.className =
            'mb-6 p-4 rounded-2xl text-sm border border-amber-200 bg-amber-50 text-amber-900 block';
          contactStatus.textContent =
            'Mohon lengkapi seluruh field bertanda bintang (*) sebelum mengirim.';
        }
        return;
      }

      if (contactSubmitBtn) contactSubmitBtn.disabled = true;
      if (contactBtnText) contactBtnText.textContent = 'Mengirim Permintaan...';
      if (contactBtnIcon) contactBtnIcon.classList.add('hidden');
      if (contactBtnSpinner) contactBtnSpinner.classList.remove('hidden');

      setTimeout(() => {
        const waText = encodeURIComponent(
          `Halo Kodify! Saya ${name} ingin konsultasi proyek:\n` +
            `• Layanan: ${service}\n` +
            `• Budget: ${budget}\n` +
            `• Email: ${email}\n` +
            `• No. WA: ${phone}\n` +
            `• Pesan: ${message}`
        );
        const waUrl = `https://wa.me/6289506277284?text=${waText}`;

        if (contactStatus) {
          contactStatus.className =
            'mb-6 p-5 rounded-2xl text-sm border border-emerald-200 bg-emerald-50 text-emerald-900 block';
          contactStatus.innerHTML = `
            <div class="flex items-start gap-3.5">
              <div class="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div class="flex-1">
                <h4 class="font-bold text-emerald-900 text-base mb-1">Permintaan Konsultasi Terkirim!</h4>
                <p class="text-emerald-800 text-xs sm:text-sm leading-relaxed mb-3">
                  Terima kasih <strong>${name}</strong>. Tim lead consultant Kodify telah menerima rincian proyek Anda dan akan segera menghubungi Anda.
                </p>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 px-3.5 rounded-xl shadow-sm transition-colors">
                  <span>Hubungkan via WhatsApp Sekarang</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
              </div>
            </div>
          `;
        }

        if (contactSubmitBtn) contactSubmitBtn.disabled = false;
        if (contactBtnText) contactBtnText.textContent = 'Kirim Pesan Konsultasi';
        if (contactBtnIcon) contactBtnIcon.classList.remove('hidden');
        if (contactBtnSpinner) contactBtnSpinner.classList.add('hidden');

        contactForm.reset();
      }, 700);
    });
  }
})();
