/* Ertuğrul Kılıç — progressive, dependency-free portfolio interactions. */
(() => {
  'use strict';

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
    const dialog = document.getElementById('photo-dialog');
    const dialogImage = document.getElementById('dialog-image');
    const dialogCaption = document.getElementById('dialog-caption');
    const copyButton = document.getElementById('copy-email');
    const copyStatus = document.getElementById('copy-status');
    let activePhoto = null;
    let returnFocus = null;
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

    const updatePhotoCaption = () => {
      if (!activePhoto) return;
      const caption = activePhoto.getAttribute(`data-${language}-caption`)
        || activePhoto.getAttribute('data-en-caption')
        || activePhoto.querySelector('img')?.alt
        || '';
      if (dialogCaption) dialogCaption.textContent = caption;
      if (dialogImage) dialogImage.alt = caption;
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
      updatePhotoCaption();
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

    if (dialog && dialogImage && typeof dialog.showModal === 'function') {
      document.querySelectorAll('[data-gallery][data-image]').forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
          event.preventDefault();
          activePhoto = trigger;
          returnFocus = trigger;
          dialogImage.src = trigger.dataset.image;
          updatePhotoCaption();
          if (!dialog.open) dialog.showModal();
          document.body.classList.add('photo-open');
        });
      });
      dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right
          || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
      dialog.addEventListener('close', () => {
        document.body.classList.remove('photo-open');
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
        activePhoto = null;
        returnFocus = null;
      });
    }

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
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
