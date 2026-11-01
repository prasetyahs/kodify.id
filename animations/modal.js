/**
 * Case Study Modal Animation Module (Non-Module / file:// Compatible)
 * - Populates case study detail data for projects 1..5 when clicking `.project-card` or `.open-case-study-btn`
 * - Smooth GSAP open/close (scale + fade + backdrop overlay) & staggered inner content entrance
 * - Pauses Lenis (`stopSmoothScroll`) when open and resumes (`startSmoothScroll`) when closed
 * - Closes via close buttons (`#modal-close-btn`, `#modal-secondary-close`), backdrop click (`#case-study-backdrop`), or Escape key
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  const caseStudies = {
    1: {
      category: 'Aplikasi Mobile',
      title: 'Buku Catatan Arisan',
      image: 'assets/buku-arisan.png',
      client: 'Komunitas & UMKM Nusantara',
      timeline: '6 Minggu',
      deliverable: 'Aplikasi Mobile & Sistem Manajemen',
      bannerGradient: 'from-blue-100 via-indigo-50 to-blue-200',
      overview:
        'Aplikasi Buku Catatan Arisan dirancang untuk memudahkan pengurus dan anggota arisan mencatat pembayaran, mengundi pemenang secara transparan, menjadwalkan putaran, hingga membuat laporan keuangan otomatis.',
      challenge:
        'Pengelolaan arisan tradisional rawan kesalahan pencatatan manual di buku fisik, keraguan transparansi undian giliran, serta kesulitan pemantauan status pembayaran antar anggota.',
      solution:
        'Membangun aplikasi mobile interaktif dengan sistem sinkronisasi cloud real-time, pengundian acak terverifikasi, pelacakan pembayaran visual, dan laporan berkala yang transparan.',
      metrics: [
        { label: 'Efisiensi Catat', value: '10x' },
        { label: 'Transparansi', value: '100%' },
        { label: 'Kepuasan Anggota', value: '4.9 ★' },
      ],
      tags: ['Mobile App', 'FinTech', 'Cloud Sync', 'UI/UX Design', 'Payment Tracker'],
    },
    2: {
      category: 'Game Mobile 2D',
      title: 'Candy Blast Game',
      image: 'assets/candy-blast.jpg',
      client: 'GameStudio Entertainment',
      timeline: '10 Minggu',
      deliverable: 'Game Mobile Kasual 2D',
      bannerGradient: 'from-pink-100 via-rose-50 to-amber-100',
      overview:
        'Candy Blast adalah game puzzle blok kasual bertema buah dan permen manis dengan grafis memukau, efek kilau menarik, kontrol responsif, dan gameplay yang menyenangkan untuk melatih ketangkasan berpikir.',
      challenge:
        'Memastikan game berukuran ringan dengan loading instan tanpa mengorbankan kualitas animasi partikel, kelancaran 60 FPS di berbagai perangkat, serta retensi harian pemain.',
      solution:
        'Mengoptimalkan rendering sprite 2D, logika game state modular, dynamic particle emitter yang hemat daya, serta sistem pencapaian skor dan leaderboard yang kompetitif.',
      metrics: [
        { label: 'Kelancaran', value: '60 FPS' },
        { label: 'Retensi Pemain', value: '+65%' },
        { label: 'Rating Pemain', value: '4.8 ★' },
      ],
      tags: ['Game Development', 'Casual Game', 'Animation', 'UI/UX Game', 'Mobile'],
    },
    3: {
      category: 'Aplikasi Islami & EdTech',
      title: 'Mutqin - Hafalan Quran',
      image: 'assets/mutqin.jpg',
      client: 'Yayasan Tahfidz Digital',
      timeline: '8 Minggu',
      deliverable: 'Aplikasi Tracker Tahfidz & Quran Companion',
      bannerGradient: 'from-emerald-100 via-teal-50 to-emerald-200',
      overview:
        "Mutqin adalah aplikasi pendamping santri dan muslim untuk membantu menghafal, membaca, menyetorkan hafalan ke pembimbing, serta menjaga kualitas hafalan Al-Qur'an secara istiqomah dan teratur.",
      challenge:
        "Banyak penghafal kesulitan menjaga ritme istiqomah muraja'ah harian dan pembimbing kesulitan memantau riwayat setoran serta detail perkembangan hafalan santri.",
      solution:
        'Mengembangkan sistem tracking target hafalan per juz/halaman, pencatatan evaluasi setoran terstruktur, indikator streak motivasional harian, dan ringkasan pencapaian yang rapi.',
      metrics: [
        { label: "Kepatuhan Muraja'ah", value: '+85%' },
        { label: 'Efisiensi Evaluasi', value: '4x' },
        { label: 'Review Pengguna', value: '4.9 ★' },
      ],
      tags: ['EdTech', 'Islamic App', 'Progress Tracker', 'Mobile UI', 'Cloud Data'],
    },
    4: {
      category: 'Logistik & Rantai Pasok',
      title: 'Warehouse Management System (WMS)',
      image: 'assets/warehouse.png',
      client: 'RAY Cargo Logistics',
      timeline: '12 Minggu',
      deliverable: 'Sistem Pergudangan Web & Mobile (WMS)',
      bannerGradient: 'from-blue-100 via-indigo-50 to-slate-200',
      overview:
        'Sistem manajemen pergudangan (Warehouse Management System) cerdas untuk mengelola seluruh siklus operasional logistik, mulai dari penerimaan barang (Inbound), alokasi palet & rak penyimpanan, hingga proses pengiriman kargo (Outbound) dengan pelacakan real-time.',
      challenge:
        'Tantangan operasional gudang bertrafik tinggi mencakup pelacakan alur barang masuk/keluar yang kompleks, pemindahan palet antar invoice, serta risiko selisih stok (discrepancy) dalam pencatatan manual.',
      solution:
        'Membangun aplikasi web & mobile WMS terintegrasi dengan pemindaian barcode/QR palet instan, alur verifikasi digital Inbound & Outbound, transfer palet antar invoice dinamis, serta laporan mutasi stok otomatis.',
      metrics: [
        { label: 'Akurasi Stok', value: '99.8%' },
        { label: 'Efisiensi Inbound', value: '3x' },
        { label: 'Human Error', value: '-85%' },
      ],
      tags: ['Warehouse System', 'Inbound & Outbound', 'Logistik', 'Pallet Management', 'QR Scan', 'Inventory'],
    },
    5: {
      category: 'HR Tech & Payroll',
      title: 'KlikSalary - HRIS & Payroll',
      image: 'assets/kliksalary.jpg',
      client: 'KlikSalary Enterprise',
      timeline: '12 Minggu',
      deliverable: 'Aplikasi HRIS Mobile & Web Dashboard Payroll',
      bannerGradient: 'from-rose-100 via-red-50 to-amber-100',
      overview:
        'KlikSalary adalah solusi HRIS (Human Resource Information System) terintegrasi untuk mengelola SDM perusahaan secara lebih efisien. Mengotomatiskan absensi clock-in/out berbasis GPS & shift kerja, pengajuan cuti, hingga kalkulasi payroll dan penggajian karyawan yang akurat.',
      challenge:
        'Pencatatan kehadiran manual dan fingerprint fisik rawan kecurangan lokasi, lambatnya rekap bulanan oleh tim HR, serta kompleksitas perhitungan komponen gaji, lembur, tunjangan, dan pajak PPh 21.',
      solution:
        'Membangun aplikasi mobile absensi interaktif dengan validasi geofencing GPS dan foto selfie, pengajuan izin/cuti online berjenjang, serta dashboard HR untuk perhitungan otomatis payroll dan penerbitan e-slip gaji.',
      metrics: [
        { label: 'Efisiensi Payroll', value: '5x Lebih Cepat' },
        { label: 'Akurasi Absensi', value: '99.9%' },
        { label: 'Waktu Rekap HR', value: '-80%' },
      ],
      tags: ['HRIS', 'Payroll System', 'Mobile App', 'Web Dashboard', 'GPS Geofencing', 'Digital Slip Gaji'],
    },
  };

  app.initProjectModal = function initProjectModal() {
    const { gsap, ANIMATION_CONFIG, prefersReducedMotion } = app;
    const caseModal = document.getElementById('case-study-modal');
    const caseDialog = document.getElementById('case-study-dialog');
    const caseBackdrop = document.getElementById('case-study-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalSecondaryClose = document.getElementById('modal-secondary-close');
    const modalCtaBtn = document.getElementById('modal-cta-btn');

    if (!caseModal || !caseDialog) return () => {};

    // Allow native scrolling inside the modal body when Lenis is paused
    const scrollContainer = caseDialog.querySelector('.custom-scrollbar');
    if (scrollContainer) {
      scrollContainer.setAttribute('data-lenis-prevent', 'true');
    }

    // Disable CSS transition on modal & dialog so GSAP controls scale/opacity cleanly
    caseModal.classList.add('gsap-controlled');
    caseDialog.classList.add('gsap-controlled');
    if (caseBackdrop) caseBackdrop.classList.add('gsap-controlled');

    let isOpen = false;
    let activeTimeline = null;

    function populateModalData(projectId) {
      const data = caseStudies[projectId];
      if (!data) return false;

      const categoryEl = document.getElementById('modal-category');
      const titleEl = document.getElementById('modal-title');
      const clientEl = document.getElementById('modal-client');
      const timelineEl = document.getElementById('modal-timeline');
      const deliverableEl = document.getElementById('modal-deliverable');
      const overviewEl = document.getElementById('modal-overview');
      const challengeEl = document.getElementById('modal-challenge');
      const solutionEl = document.getElementById('modal-solution');
      const bannerEl = document.getElementById('modal-banner');
      const bannerImgEl = document.getElementById('modal-banner-img');
      const bannerOverlayEl = document.getElementById('modal-banner-overlay');
      const glow1 = document.getElementById('modal-glow-1');
      const glow2 = document.getElementById('modal-glow-2');
      const metricsEl = document.getElementById('modal-metrics');
      const tagsEl = document.getElementById('modal-tags');

      if (categoryEl) categoryEl.textContent = data.category;
      if (titleEl) titleEl.textContent = data.title;
      if (clientEl) clientEl.textContent = data.client;
      if (timelineEl) timelineEl.textContent = data.timeline;
      if (deliverableEl) deliverableEl.textContent = data.deliverable;
      if (overviewEl) overviewEl.textContent = data.overview;
      if (challengeEl) challengeEl.textContent = data.challenge;
      if (solutionEl) solutionEl.textContent = data.solution;

      if (bannerEl) {
        if (data.image) {
          if (bannerImgEl) {
            bannerImgEl.src = data.image;
            bannerImgEl.alt = data.title;
            bannerImgEl.classList.remove('hidden');
          }
          if (bannerOverlayEl) bannerOverlayEl.classList.remove('hidden');
          if (glow1) glow1.classList.add('hidden');
          if (glow2) glow2.classList.add('hidden');
          bannerEl.className =
            'relative w-full h-64 sm:h-72 md:h-80 bg-slate-950 p-6 sm:p-8 flex flex-col justify-end overflow-hidden';
          if (titleEl) {
            titleEl.className = 'text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight';
          }
        } else {
          if (bannerImgEl) {
            bannerImgEl.src = '';
            bannerImgEl.classList.add('hidden');
          }
          if (bannerOverlayEl) bannerOverlayEl.classList.add('hidden');
          if (glow1) glow1.classList.remove('hidden');
          if (glow2) glow2.classList.remove('hidden');
          bannerEl.className = `relative w-full h-56 sm:h-64 bg-gradient-to-br ${data.bannerGradient} p-6 sm:p-8 flex flex-col justify-end overflow-hidden`;
          if (titleEl) {
            titleEl.className = 'text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-tight';
          }
        }
      }

      if (metricsEl && Array.isArray(data.metrics)) {
        metricsEl.innerHTML = data.metrics
          .map(
            (m) => `
          <div class="bg-white rounded-2xl p-4 text-center border border-slate-100 shadow-sm">
            <span class="block text-xl sm:text-2xl font-extrabold text-[#6576ff] mb-1">${m.value}</span>
            <span class="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">${m.label}</span>
          </div>
        `
          )
          .join('');
      }

      if (tagsEl && Array.isArray(data.tags)) {
        tagsEl.innerHTML = data.tags
          .map(
            (tag) => `
          <span class="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/60">
            ${tag}
          </span>
        `
          )
          .join('');
      }

      if (scrollContainer) {
        scrollContainer.scrollTop = 0;
      }

      return true;
    }

    function getStaggerElements() {
      return Array.from(
        caseDialog.querySelectorAll(
          '#modal-category, #modal-title, .grid.grid-cols-3 > div, .space-y-7 > div, .border-t.border-slate-100'
        )
      );
    }

    function openCaseStudyModal(projectId) {
      if (!populateModalData(projectId)) return;

      if (activeTimeline) activeTimeline.kill();
      isOpen = true;

      if (typeof app.stopSmoothScroll === 'function') {
        app.stopSmoothScroll();
      }
      document.body.classList.add('overflow-hidden');

      caseModal.classList.remove('opacity-0', 'pointer-events-none');
      caseModal.classList.add('opacity-100');
      caseDialog.classList.remove('scale-95');
      caseDialog.classList.add('scale-100');

      if (!gsap || prefersReducedMotion()) {
        if (caseBackdrop) caseBackdrop.style.opacity = '1';
        caseDialog.style.opacity = '1';
        caseDialog.style.transform = 'none';
        return;
      }

      const staggerEls = getStaggerElements();
      const openDuration = ANIMATION_CONFIG?.modal?.openDuration || 0.45;
      const openEase = ANIMATION_CONFIG?.modal?.openEase || 'power3.out';
      const staggerDelay = ANIMATION_CONFIG?.modal?.stagger || 0.05;

      gsap.set(caseModal, { opacity: 1 });
      if (caseBackdrop) gsap.set(caseBackdrop, { opacity: 0 });
      gsap.set(caseDialog, {
        opacity: 0,
        scale: 0.92,
        y: 24,
        willChange: 'transform, opacity',
      });
      if (staggerEls.length) {
        gsap.set(staggerEls, {
          opacity: 0,
          y: 16,
          willChange: 'transform, opacity',
        });
      }

      const tl = gsap.timeline({ defaults: { ease: openEase } });
      activeTimeline = tl;

      if (caseBackdrop) {
        tl.to(
          caseBackdrop,
          {
            opacity: 1,
            duration: openDuration * 0.75,
            ease: 'power2.out',
          },
          0
        );
      }

      tl.to(
        caseDialog,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: openDuration,
          onComplete: () => {
            caseDialog.style.willChange = 'auto';
          },
        },
        0.03
      );

      if (staggerEls.length) {
        tl.to(
          staggerEls,
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: staggerDelay,
            ease: 'power3.out',
            onComplete: () => {
              staggerEls.forEach((el) => {
                el.style.willChange = 'auto';
              });
            },
          },
          0.12
        );
      }
    }

    function closeCaseStudyModal(onDone) {
      if (!isOpen) return;
      isOpen = false;
      if (activeTimeline) activeTimeline.kill();

      const finishClose = () => {
        caseModal.classList.remove('opacity-100');
        caseModal.classList.add('opacity-0', 'pointer-events-none');
        caseDialog.classList.remove('scale-100');
        caseDialog.classList.add('scale-95');
        document.body.classList.remove('overflow-hidden');

        if (gsap) {
          gsap.set([caseModal, caseBackdrop, caseDialog].filter(Boolean), { clearProps: 'all' });
        }

        if (typeof app.startSmoothScroll === 'function') {
          app.startSmoothScroll();
        }
        if (typeof onDone === 'function') {
          onDone();
        }
      };

      if (!gsap || prefersReducedMotion()) {
        finishClose();
        return;
      }

      const closeDuration = ANIMATION_CONFIG?.modal?.closeDuration || 0.32;
      const closeEase = ANIMATION_CONFIG?.modal?.closeEase || 'power2.inOut';

      const tl = gsap.timeline({
        defaults: { ease: closeEase },
        onComplete: finishClose,
      });
      activeTimeline = tl;

      tl.to(
        caseDialog,
        {
          opacity: 0,
          scale: 0.94,
          y: 16,
          duration: closeDuration,
        },
        0
      );

      if (caseBackdrop) {
        tl.to(
          caseBackdrop,
          {
            opacity: 0,
            duration: closeDuration,
          },
          0
        );
      }
    }

    // Event delegation for clicking any `.project-card` or `.open-case-study-btn`
    const onDocumentClick = (e) => {
      const trigger = e.target.closest('.project-card, .open-case-study-btn');
      if (!trigger) return;
      e.preventDefault();
      const projectId =
        trigger.getAttribute('data-project-id') ||
        trigger.closest('[data-project-id]')?.getAttribute('data-project-id');
      if (projectId) {
        openCaseStudyModal(projectId);
      }
    };

    const onCloseClick = (e) => {
      e.preventDefault();
      closeCaseStudyModal();
    };

    const onCtaClick = (e) => {
      e.preventDefault();
      closeCaseStudyModal(() => {
        if (typeof app.scrollToSection === 'function') {
          app.scrollToSection('#contact');
        } else {
          const contactEl = document.getElementById('contact');
          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closeCaseStudyModal();
      }
    };

    document.addEventListener('click', onDocumentClick);
    modalCloseBtn?.addEventListener('click', onCloseClick);
    modalSecondaryClose?.addEventListener('click', onCloseClick);
    caseBackdrop?.addEventListener('click', onCloseClick);
    modalCtaBtn?.addEventListener('click', onCtaClick);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('click', onDocumentClick);
      modalCloseBtn?.removeEventListener('click', onCloseClick);
      modalSecondaryClose?.removeEventListener('click', onCloseClick);
      caseBackdrop?.removeEventListener('click', onCloseClick);
      modalCtaBtn?.removeEventListener('click', onCtaClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  };
})();
