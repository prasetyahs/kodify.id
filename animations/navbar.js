/**
 * Smart Navbar Animation
 * - Sembunyi saat scroll turun (translateY -100%), muncul kembali saat scroll naik (translateY 0%)
 * - Menambahkan background blur & elevasi bayangan setelah scroll > 80px
 * - Highlight link navigasi aktif mengikuti section yang sedang terlihat (mendukung section yang di-pin)
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initNavbar() {
    const { gsap, ScrollTrigger, prefersReducedMotion } = app;
    const siteHeader = document.getElementById('site-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!siteHeader) return;

    // Hapus transition-all bawaan agar tidak berbenturan dengan GSAP yPercent
    siteHeader.classList.remove('transition-all');
    siteHeader.style.transition = 'background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      });

      mobileNavLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    let lastScrollY = window.scrollY;
    let isHidden = false;
    const isReduced = prefersReducedMotion();

    function handleNavbarScroll() {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY > 80) {
        siteHeader.classList.add(
          'navbar-scrolled',
          'shadow-lg',
          'shadow-slate-900/5',
          'bg-white/90',
          'backdrop-blur-xl'
        );
        siteHeader.classList.remove('bg-white/80');
      } else {
        siteHeader.classList.remove(
          'navbar-scrolled',
          'shadow-lg',
          'shadow-slate-900/5',
          'bg-white/90',
          'backdrop-blur-xl'
        );
        siteHeader.classList.add('bg-white/80');
      }

      const mobileMenuOpen = mobileMenu && !mobileMenu.classList.contains('hidden');

      if (currentScrollY <= 100 || mobileMenuOpen) {
        if (isHidden) {
          isHidden = false;
          animateHeaderVisibility(true);
        }
      } else if (delta > 6 && !isHidden) {
        isHidden = true;
        animateHeaderVisibility(false);
      } else if (delta < -6 && isHidden) {
        isHidden = false;
        animateHeaderVisibility(true);
      }

      lastScrollY = Math.max(0, currentScrollY);
    }

    function animateHeaderVisibility(visible) {
      if (gsap && !isReduced) {
        gsap.to(siteHeader, {
          yPercent: visible ? 0 : -100,
          duration: 0.35,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else {
        siteHeader.style.transform = visible ? 'translateY(0%)' : 'translateY(-100%)';
      }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll();

    const navIds = ['home', 'about', 'services', 'projects', 'testimonials', 'contact'];

    function setActiveNavLink(activeId) {
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', isMatch);
      });

      mobileNavLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${activeId}`;
        if (isMatch) {
          link.classList.add('active', 'text-[#6576ff]', 'font-semibold', 'bg-[#6576ff]/10');
          link.classList.remove('text-slate-700');
        } else {
          link.classList.remove('active', 'text-[#6576ff]', 'font-semibold', 'bg-[#6576ff]/10');
          link.classList.add('text-slate-700');
        }
      });
    }

    function updateActiveSectionOnScroll() {
      const scrollY = window.scrollY;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY < 140) {
        setActiveNavLink('home');
        return;
      }

      if (viewportH + scrollY >= docH - 120) {
        setActiveNavLink('contact');
        return;
      }

      const probeLine = viewportH * 0.35;
      let matchedId = 'home';

      for (const id of navIds) {
        const el = document.getElementById(id);
        if (!el) continue;

        const pinWrapper = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
        const rect = pinWrapper.getBoundingClientRect();

        if (rect.top <= probeLine) {
          matchedId = id;
        }
      }

      setActiveNavLink(matchedId);
    }

    window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveSectionOnScroll, { passive: true });
    if (ScrollTrigger) {
      ScrollTrigger.addEventListener('refresh', updateActiveSectionOnScroll);
    }
    updateActiveSectionOnScroll();
  }

  app.initNavbar = initNavbar;
})();
