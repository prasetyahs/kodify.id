/**
 * Sticky-Top Navbar Behavior
 * - Tetap menempel di atas (sticky top-0) saat halaman di-scroll
 * - Saat posisi di atas (scrollY <= 20): transparan mengikuti warna latar Hero
 * - Saat di-scroll (scrollY > 20) atau menu mobile terbuka: berubah menjadi latar putih bersih + bayangan halus
 * - Highlight link navigasi aktif mengikuti section yang sedang terlihat (mendukung section yang di-pin)
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function initNavbar() {
    const { ScrollTrigger } = app;
    const siteHeader = document.getElementById('site-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!siteHeader) return;

    siteHeader.style.transition = 'background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease';

    function handleNavbarScroll() {
      const currentScrollY = window.scrollY;
      const mobileMenuOpen = mobileMenu && !mobileMenu.classList.contains('hidden');

      if (currentScrollY > 20 || mobileMenuOpen) {
        siteHeader.classList.add(
          'navbar-scrolled',
          'bg-white',
          'border-slate-200/80',
          'shadow-md',
          'shadow-slate-900/5'
        );
        siteHeader.classList.remove('bg-transparent', 'border-transparent');
      } else {
        siteHeader.classList.remove(
          'navbar-scrolled',
          'bg-white',
          'border-slate-200/80',
          'shadow-md',
          'shadow-slate-900/5'
        );
        siteHeader.classList.add('bg-transparent', 'border-transparent');
      }
    }

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
        handleNavbarScroll();
      });

      mobileNavLinks.forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.add('hidden');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
          handleNavbarScroll();
        });
      });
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
