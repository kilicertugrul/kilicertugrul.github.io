/* Ertuğrul Kılıç — progressive, dependency-free portfolio interactions. */
(() => {
  'use strict';

  // Stop browsers restoring a previous footer position on reload or mobile reopen.
  try { window.history.scrollRestoration = 'manual'; } catch (_) { /* Optional browser support. */ }

  const init = () => {
    const root = document.documentElement;
    const languages = new Set(['en', 'tr']);
    const copy = {
      en: {
        title: 'Ertuğrul Kılıç — International Business & Executive Portfolio',
        description: 'Ertuğrul Kılıç — Senior Key Account Manager in international trade, B2B sales, denim and apparel supply chains. Based in Istanbul, working across U.S. and European markets.',
        openMenu: 'Open navigation',
        closeMenu: 'Close navigation',
        copied: 'Email address copied.',
        copyFailed: 'Could not copy automatically. Email: kilic4@yahoo.com',
        locale: 'en_US'
      },
      tr: {
        title: 'Ertuğrul Kılıç — Uluslararası İş ve Yönetici Portfolyosu',
        description: 'Ertuğrul Kılıç — Uluslararası ticaret, B2B satış, denim ve hazır giyim tedarik zincirlerinde stratejik müşteri yönetimi. İstanbul merkezli; ABD ve Avrupa pazarlarında deneyimli.',
        openMenu: 'Gezinme menüsünü aç',
        closeMenu: 'Gezinme menüsünü kapat',
        copied: 'E-posta adresi kopyalandı.',
        copyFailed: 'Otomatik kopyalanamadı. E-posta: kilic4@yahoo.com',
        locale: 'tr_TR'
      }
    };

    let language = 'en';
    try {
      const queryLanguage = new URLSearchParams(window.location.search).get('lang');
      if (languages.has(queryLanguage)) {
        language = queryLanguage;
      } else {
        const savedLanguage = window.localStorage.getItem('ek-language');
        if (languages.has(savedLanguage)) language = savedLanguage;
      }
    } catch (_) {
      // Storage can be disabled without affecting access to either language.
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const navigation = document.getElementById('main-nav');
    const desktop = window.matchMedia('(min-width: 960px)');
    const languageButtons = [...document.querySelectorAll('[data-language]')];
    const copyButton = document.getElementById('copy-email');
    const copyStatus = document.getElementById('copy-status');
    let copyOutcome = '';
    let frameRequested = false;
    let currentSection = null;

    const updateMenuLabel = () => {
      if (!menuToggle) return;
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', copy[language][open ? 'closeMenu' : 'openMenu']);
    };

    const setMenu = (open) => {
      if (!menuToggle || !navigation) return;
      const expanded = Boolean(open && !desktop.matches);
      document.body.classList.toggle('nav-open', expanded);
      menuToggle.setAttribute('aria-expanded', String(expanded));
      updateMenuLabel();
    };

    const setMeta = (selector, content) => {
      const element = document.querySelector(selector);
      if (element) element.setAttribute('content', content);
    };

    const applyLanguage = (nextLanguage, persist = false) => {
      if (!languages.has(nextLanguage)) return;
      language = nextLanguage;
      root.lang = language;
      document.querySelectorAll('[data-en][data-tr]').forEach((element) => {
        element.textContent = element.getAttribute(`data-${language}`);
      });
      ['aria-label', 'alt', 'title'].forEach((attribute) => {
        document.querySelectorAll(`[data-${language}-${attribute}]`).forEach((element) => {
          element.setAttribute(attribute, element.getAttribute(`data-${language}-${attribute}`));
        });
      });
      languageButtons.forEach((button) => {
        const selected = button.dataset.language === language;
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('is-active', selected);
      });
      document.title = copy[language].title;
      setMeta('meta[name="description"]', copy[language].description);
      setMeta('meta[property="og:title"]', copy[language].title);
      setMeta('meta[name="twitter:title"]', copy[language].title);
      setMeta('meta[property="og:description"]', copy[language].description);
      setMeta('meta[name="twitter:description"]', copy[language].description);
      setMeta('meta[property="og:locale"]', copy[language].locale);
      setMeta('meta[property="og:locale:alternate"]', language === 'tr' ? 'en_US' : 'tr_TR');
      updateMenuLabel();
      if (copyStatus && copyOutcome) copyStatus.textContent = copy[language][copyOutcome];
      if (persist) {
        try {
          window.localStorage.setItem('ek-language', language);
        } catch (_) { /* Language selection still works for the current visit. */ }
        try {
          const address = new URL(window.location.href);
          address.searchParams.set('lang', language);
          window.history.replaceState(window.history.state, '', address);
        } catch (_) { /* A restricted preview may not allow URL updates. */ }
      }
      requestScrollUpdate();
    };

    languageButtons.forEach((button) => {
      button.addEventListener('click', () => applyLanguage(button.dataset.language, true));
    });

    if (menuToggle && navigation) {
      menuToggle.setAttribute('aria-controls', 'main-nav');
      menuToggle.addEventListener('click', () => {
        setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
      });
      navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenu(false);
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
          setMenu(false);
          menuToggle.focus({ preventScroll: true });
        }
      });
      const onBreakpoint = (event) => {
        if (event.matches) setMenu(false);
      };
      if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
      else if (desktop.addListener) desktop.addListener(onBreakpoint);
      setMenu(false);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let landingFrame = 0;
    let landingInterrupted = false;

    const cancelLandingScroll = () => {
      landingInterrupted = true;
      window.cancelAnimationFrame(landingFrame);
      landingFrame = 0;
    };

    const scrollToLanding = () => {
      let fragment = '';
      try { fragment = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { /* Invalid fragment. */ }
      const target = fragment && fragment !== 'top' ? document.getElementById(fragment) : null;
      if (target && !target.closest('[hidden]')) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      requestScrollUpdate();
    };

    const settleLandingScroll = () => {
      if (landingInterrupted) return;
      window.cancelAnimationFrame(landingFrame);
      scrollToLanding();
      // Native restoration can finish after pageshow; settle across two frames.
      landingFrame = window.requestAnimationFrame(() => {
        if (landingInterrupted) return;
        scrollToLanding();
        landingFrame = window.requestAnimationFrame(() => {
          landingFrame = 0;
          if (!landingInterrupted) scrollToLanding();
        });
      });
    };

    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((type) => {
      window.addEventListener(type, cancelLandingScroll, { capture: true, passive: true });
    });
    window.addEventListener('hashchange', () => {
      cancelLandingScroll();
      if (!window.location.hash || window.location.hash === '#top') {
        window.scrollTo({ top: 0, left: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      }
    });
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) {
        landingInterrupted = false;
        setMenu(false);
      }
      settleLandingScroll();
    });
    window.addEventListener('load', settleLandingScroll, { once: true });

    document.querySelectorAll('a[data-scroll-top], a[href="#top"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
          || event.shiftKey || event.altKey) return;
        event.preventDefault();
        cancelLandingScroll();
        setMenu(false);
        try {
          const address = new URL(window.location.href);
          address.hash = '';
          window.history.replaceState(window.history.state, '', address);
        } catch (_) { /* Scrolling remains available in restricted previews. */ }
        // Move keyboard focus home only after this explicit navigation action.
        document.querySelector('.brand')?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, left: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      });
    });

    document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
      const tabs = [...tablist.querySelectorAll('[role="tab"][data-panel]')]
        .filter((tab) => document.getElementById(tab.dataset.panel));
      if (!tabs.length) return;
      const selectTab = (selectedTab, focus = false) => {
        tabs.forEach((tab) => {
          const selected = tab === selectedTab;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
          tab.classList.toggle('is-active', selected);
          const panel = document.getElementById(tab.dataset.panel);
          panel.hidden = !selected;
          tab.setAttribute('aria-controls', panel.id);
          if (tab.id) panel.setAttribute('aria-labelledby', tab.id);
        });
        if (focus) selectedTab.focus({ preventScroll: true });
        requestScrollUpdate();
      };
      tabs.forEach((tab, index) => {
        tab.addEventListener('click', (event) => {
          event.preventDefault();
          selectTab(tab);
        });
        tab.addEventListener('keydown', (event) => {
          let nextIndex;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') nextIndex = 0;
          else if (event.key === 'End') nextIndex = tabs.length - 1;
          if (nextIndex !== undefined) {
            event.preventDefault();
            selectTab(tabs[nextIndex], true);
          }
        });
      });
      selectTab(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    });

    if (copyButton && copyStatus) {
      copyStatus.setAttribute('role', 'status');
      copyStatus.setAttribute('aria-live', 'polite');
      copyButton.addEventListener('click', async () => {
        copyButton.disabled = true;
        copyStatus.textContent = '';
        try {
          if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
          await navigator.clipboard.writeText('kilic4@yahoo.com');
          copyOutcome = 'copied';
        } catch (_) {
          copyOutcome = 'copyFailed';
        } finally {
          copyStatus.textContent = copy[language][copyOutcome];
          copyButton.disabled = false;
        }
      });
    }

    document.querySelectorAll('[data-year]').forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });

    const progress = document.querySelector('.scroll-progress');
    const sectionLinks = [...document.querySelectorAll('a[data-section]')];
    const sections = [...document.querySelectorAll('section[id]')]
      .filter((section) => sectionLinks.some((link) => link.dataset.section === section.id));
    function updateScroll() {
      frameRequested = false;
      const pageHeight = root.scrollHeight - window.innerHeight;
      const fraction = pageHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / pageHeight)) : 0;
      if (progress) progress.style.transform = `scaleX(${fraction})`;

      let visibleSection = null;
      const readingLine = Math.min(window.innerHeight * 0.4, 320);
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= readingLine && bounds.bottom > 0) visibleSection = section.id;
      });
      if (fraction > 0.99 && sections.length) visibleSection = sections[sections.length - 1].id;
      if (visibleSection !== currentSection) {
        currentSection = visibleSection;
        sectionLinks.forEach((link) => {
          const active = link.dataset.section === currentSection;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }

    function requestScrollUpdate() {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(updateScroll);
    }

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });
    window.addEventListener('load', requestScrollUpdate, { once: true });
    document.addEventListener('toggle', requestScrollUpdate, true);
    applyLanguage(language);
    root.classList.add('js-ready');
    settleLandingScroll();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
