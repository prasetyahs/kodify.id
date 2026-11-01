/**
 * Statistik Counter Animation
 * - Menghitung naik dari 0 saat masuk viewport dengan easing power2.out
 * - Mendukung seluruh angka statistik:
 *   15,000+, 1,200+, 150+, 100%, 99%, 500+, 4.9/5, 15+
 */
(function () {
  const app = (window.KodifyApp = window.KodifyApp || {});

  function parseCounterElement(el) {
    const rawText = (el.textContent || '').trim();
    const dataTarget = el.getAttribute('data-target');
    const dataSuffix = el.getAttribute('data-suffix');
    const dataPrefix = el.getAttribute('data-prefix');

    if (dataTarget !== null) {
      const target = parseFloat(dataTarget);
      const hasComma = rawText.includes(',') || target >= 1000;
      const decimals = dataTarget.includes('.') ? dataTarget.split('.')[1].length : 0;
      return {
        el,
        target,
        prefix: dataPrefix || '',
        suffix: dataSuffix || '',
        hasComma,
        decimals,
        finalText: rawText,
      };
    }

    const match = rawText.match(/^([^\d]*)([\d,.]+)(.*)$/);
    if (!match) return null;

    const prefix = match[1] || '';
    const numStr = match[2].replace(/,/g, '');
    const suffix = match[3] || '';
    const target = parseFloat(numStr);

    if (Number.isNaN(target)) return null;

    const hasComma = match[2].includes(',');
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;

    return {
      el,
      target,
      prefix,
      suffix,
      hasComma,
      decimals,
      finalText: rawText,
    };
  }

  function formatCounterValue(val, config) {
    let formattedNum;
    if (config.decimals > 0) {
      formattedNum = val.toFixed(config.decimals);
    } else {
      const rounded = Math.round(val);
      formattedNum = config.hasComma ? rounded.toLocaleString('en-US') : String(rounded);
    }
    return `${config.prefix}${formattedNum}${config.suffix}`;
  }

  function initCounters() {
    const { gsap, ScrollTrigger, ANIMATION_CONFIG, prefersReducedMotion } = app;
    if (!gsap || !ScrollTrigger) return;

    const bannerStatEls = Array.from(document.querySelectorAll('.stat-number'));
    const testiStatEls = Array.from(
      document.querySelectorAll('#testimonials .grid.grid-cols-2 > div > div:first-child')
    );

    const allStatEls = [...new Set([...bannerStatEls, ...testiStatEls])];
    const parsedCounters = allStatEls.map(parseCounterElement).filter(Boolean);

    if (!parsedCounters.length) return;

    if (prefersReducedMotion()) {
      parsedCounters.forEach((item) => {
        item.el.textContent = item.finalText;
      });
      return;
    }

    parsedCounters.forEach((item) => {
      const state = { value: 0 };
      item.el.textContent = formatCounterValue(0, item);

      ScrollTrigger.create({
        trigger: item.el,
        start: ANIMATION_CONFIG.counter.start,
        once: true,
        onEnter: () => {
          gsap.to(state, {
            value: item.target,
            duration: ANIMATION_CONFIG.counter.duration,
            ease: ANIMATION_CONFIG.counter.ease, // power2.out
            onUpdate: () => {
              item.el.textContent = formatCounterValue(state.value, item);
            },
            onComplete: () => {
              item.el.textContent = item.finalText;
            },
          });
        },
      });
    });
  }

  app.initCounters = initCounters;
})();
