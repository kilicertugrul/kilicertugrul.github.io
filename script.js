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
        title: "Ertuğrul Kılıç | Garment Production, Sourcing & Key Accounts",
        description: "Istanbul-based international business and key account manager with experience in garment and denim production, apparel sourcing coordination, fabric and trim requirements, and supply chain operations in Türkiye.",
        openMenu: 'Open navigation',
        closeMenu: 'Close navigation',
        copied: 'Email address copied.',
        copyFailed: 'Could not copy automatically. Email: kilic4@yahoo.com',
        pauseBrands: 'Pause',
        resumeBrands: 'Resume',
        pauseBrandsLabel: 'Pause brand logos',
        resumeBrandsLabel: 'Resume brand logos',
        showAllBrands: 'View all brands',
        hideBrands: 'Show fewer brands',
        locale: 'en_US'
      },
      tr: {
        title: "Ertuğrul Kılıç | Hazır Giyim Üretimi ve Kilit Müşteri Yönetimi",
        description: "İstanbul merkezli uluslararası iş ve kilit müşteri yöneticisi. Türkiye'de denim ve hazır giyim üretimi, kumaş ve aksesuar tedarik koordinasyonu ile tedarik zinciri deneyimi.",
        openMenu: 'Gezinme menüsünü aç',
        closeMenu: 'Gezinme menüsünü kapat',
        copied: 'E-posta adresi kopyalandı.',
        copyFailed: 'Otomatik kopyalanamadı. E-posta: kilic4@yahoo.com',
        pauseBrands: 'Duraklat',
        resumeBrands: 'Devam et',
        pauseBrandsLabel: 'Marka şeridini duraklat',
        resumeBrandsLabel: 'Marka şeridini devam ettir',
        showAllBrands: 'Tüm markaları gör',
        hideBrands: 'Markaları gizle',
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
    const brandRenderers = [];
    const panelControllers = new Map();
    const profileTabs = document.querySelector('[data-profile-tabs]');
    const panelRoutes = {
      profile: 'panel-overview',
      expertise: 'panel-overview',
      experience: 'panel-career',
      credentials: 'panel-credentials',
      perspectives: 'panel-impact',
      impact: 'panel-impact'
    };
    const panelFragments = {
      'panel-overview': 'profile',
      'panel-career': 'experience',
      'panel-credentials': 'credentials',
      'panel-impact': 'perspectives'
    };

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
      brandRenderers.forEach((render) => render());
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

    const revealPanel = (panel) => {
      if (!panel) return;
      const ancestors = [];
      let current = panel.closest('[role="tabpanel"]');
      while (current) {
        ancestors.unshift(current);
        current = current.parentElement?.closest('[role="tabpanel"]');
      }
      ancestors.forEach((ancestor) => panelControllers.get(ancestor.id)?.());
    };

    const revealTarget = (fragment, requestedPanel) => {
      const panelId = requestedPanel || panelRoutes[fragment];
      if (panelId) revealPanel(document.getElementById(panelId));
      const target = document.getElementById(fragment);
      if (target) revealPanel(target);
      return target;
    };

    const currentFragment = () => {
      try { return decodeURIComponent(window.location.hash.slice(1)); }
      catch (_) { return ''; }
    };

    const cancelLandingScroll = () => {
      landingInterrupted = true;
      window.cancelAnimationFrame(landingFrame);
      landingFrame = 0;
    };

    const scrollToLanding = () => {
      const fragment = currentFragment();
      const target = fragment && fragment !== 'top' ? revealTarget(fragment) : null;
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
      } else {
        const target = revealTarget(currentFragment());
        if (target && !target.closest('[hidden]')) {
          target.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        }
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
        .filter((tab) => tab.closest('[role="tablist"]') === tablist && document.getElementById(tab.dataset.panel));
      if (!tabs.length) return;
      const selectTab = (selectedTab, { focus = false, updateAddress = false } = {}) => {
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
        if (updateAddress) {
          const previousFragment = currentFragment();
          const previousTarget = document.getElementById(previousFragment);
          const previousPanel = previousTarget?.closest('[role="tabpanel"]');
          const fragment = tablist === profileTabs ? panelFragments[selectedTab.dataset.panel]
            : tabs.some((tab) => tab.id === previousFragment || tab.dataset.panel === previousPanel?.id)
              ? selectedTab.dataset.panel : '';
          if (fragment) {
            try {
              const address = new URL(window.location.href);
              address.hash = fragment;
              window.history.replaceState(window.history.state, '', address);
            } catch (_) { /* Tabs remain usable without URL changes. */ }
          }
        }
        requestScrollUpdate();
      };
      tabs.forEach((tab, index) => {
        panelControllers.set(tab.dataset.panel, () => selectTab(tab));
        tab.addEventListener('click', (event) => {
          event.preventDefault();
          selectTab(tab, { updateAddress: true });
        });
        tab.addEventListener('keydown', (event) => {
          let nextIndex;
          const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
          if (event.key === (vertical ? 'ArrowDown' : 'ArrowRight')) nextIndex = (index + 1) % tabs.length;
          else if (event.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) nextIndex = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') nextIndex = 0;
          else if (event.key === 'End') nextIndex = tabs.length - 1;
          if (nextIndex !== undefined) {
            event.preventDefault();
            selectTab(tabs[nextIndex], { focus: true, updateAddress: true });
          }
        });
      });
      selectTab(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
    });

    // Reveal compact content before following a link, including repeated links
    // whose hash is already present and would not fire another hashchange.
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey) return;
      let fragment = '';
      try { fragment = decodeURIComponent(link.getAttribute('href').slice(1)); } catch (_) { return; }
      if (!fragment || fragment === 'top' || fragment === 'main') return;
      const target = document.getElementById(fragment);
      if (!target || !(link.dataset.navPanel || panelRoutes[fragment] || target.closest('[role="tabpanel"]'))) return;
      event.preventDefault();
      cancelLandingScroll();
      setMenu(false);
      revealTarget(fragment, link.dataset.navPanel);
      try {
        const address = new URL(window.location.href);
        address.hash = fragment;
        if (window.location.hash !== address.hash) window.history.pushState(window.history.state, '', address);
      } catch (_) { /* The selected content still remains accessible. */ }
      target.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      requestScrollUpdate();
    });

    document.querySelectorAll('[data-brand-strip]').forEach((strip) => {
      const marquee = strip.querySelector('[data-brand-marquee]');
      const track = strip.querySelector('[data-brand-track]');
      const group = strip.querySelector('[data-brand-group]');
      const name = strip.querySelector('[data-brand-name]');
      const toggle = strip.querySelector('[data-brand-toggle]');
      const directory = strip.querySelector('[data-brand-directory]');
      const directoryLabel = strip.querySelector('[data-brand-directory-label]');
      if (!marquee || !track || !group || !name || !toggle) return;

      const links = [...group.querySelectorAll('a[data-brand]')];
      // The original 19-logo strip took 100 seconds per cycle. Account for
      // the longer group so its visible travel speed is exactly twice as fast.
      track.style.setProperty('--brand-duration', `${100 * links.length / (19 * 2)}s`);
      const clone = group.cloneNode(true);
      clone.removeAttribute('data-brand-group');
      clone.setAttribute('data-brand-clone', '');
      clone.setAttribute('aria-hidden', 'true');
      clone.removeAttribute('id');
      clone.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
      // Keep real links in the visual copy so touch navigation remains native.
      // Hide the duplicate from assistive technology and keyboard tab order.
      clone.querySelectorAll('a, button, input, select, textarea, [tabindex]').forEach((element) => {
        element.setAttribute('tabindex', '-1');
      });
      track.append(clone);

      let manualPaused = false;
      let hovering = false;
      let hoveredBrand = '';
      let focusedBrand = '';
      let selectedBrand = '';
      let keyboardInput = false;
      let keyboardBrowsing = false;
      let pointerType = 'mouse';
      let touchPaused = false;
      let touchTimer = 0;
      const coarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)');
      const toggleLabel = toggle.querySelector('[data-brand-toggle-label]') || toggle;

      const render = () => {
        const activeBrand = hoveredBrand || focusedBrand || selectedBrand;
        const paused = manualPaused || hovering || touchPaused || Boolean(focusedBrand) || reducedMotion.matches;
        strip.classList.toggle('is-paused', paused);
        strip.classList.toggle('is-manually-paused', manualPaused);
        strip.classList.toggle('is-reduced-motion', reducedMotion.matches);
        strip.classList.toggle('is-keyboard-browsing', keyboardBrowsing);
        strip.classList.toggle('has-brand-selection', Boolean(activeBrand));
        clone.hidden = reducedMotion.matches || keyboardBrowsing;
        toggle.hidden = reducedMotion.matches;
        toggle.setAttribute('aria-pressed', String(manualPaused));
        toggle.setAttribute('aria-label', copy[language][manualPaused ? 'resumeBrandsLabel' : 'pauseBrandsLabel']);
        toggleLabel.textContent = copy[language][manualPaused ? 'resumeBrands' : 'pauseBrands'];
        if (directoryLabel) directoryLabel.textContent = copy[language][directory?.open ? 'hideBrands' : 'showAllBrands'];
        const status = activeBrand || name.getAttribute(`data-${language}`) || '';
        if (name.textContent !== status) name.textContent = status;
        track.querySelectorAll('[data-brand]').forEach((item) => {
          item.classList.toggle('is-active', item.dataset.brand === activeBrand);
          item.classList.toggle('is-selected', item.dataset.brand === selectedBrand);
        });
      };

      const finishKeyboardBrowsing = () => {
        if (!keyboardBrowsing) return;
        keyboardBrowsing = false;
        if (!reducedMotion.matches) marquee.scrollTo({ left: 0, behavior: 'instant' });
      };

      const releaseTouch = () => {
        window.clearTimeout(touchTimer);
        touchPaused = false;
        render();
      };

      document.addEventListener('keydown', (event) => {
        if (['Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) keyboardInput = true;
      }, true);
      document.addEventListener('pointerdown', (event) => {
        keyboardInput = false;
        pointerType = event.pointerType || 'mouse';
        focusedBrand = '';
        if (!marquee.contains(event.target)) {
          selectedBrand = '';
          finishKeyboardBrowsing();
        }
        render();
      }, true);
      marquee.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') { hovering = true; render(); }
      });
      marquee.addEventListener('pointerleave', () => {
        hovering = false;
        hoveredBrand = '';
        if (!keyboardInput) {
          focusedBrand = '';
          if (!touchPaused) selectedBrand = '';
          finishKeyboardBrowsing();
        }
        render();
      });
      marquee.addEventListener('pointerover', (event) => {
        if (event.pointerType !== 'mouse') return;
        const item = event.target.closest('[data-brand]');
        hoveredBrand = item?.dataset.brand || '';
        render();
      });
      marquee.addEventListener('pointerdown', (event) => {
        if (!['touch', 'pen'].includes(event.pointerType)) return;
        window.clearTimeout(touchTimer);
        touchPaused = true;
        // Hold the link still between contact and the browser's native click.
        touchTimer = window.setTimeout(releaseTouch, 2000);
        render();
      }, { passive: true });
      marquee.addEventListener('pointerup', (event) => {
        if (!['touch', 'pen'].includes(event.pointerType)) return;
        window.clearTimeout(touchTimer);
        // The click normally releases the strip; this also covers a gesture
        // that ends without a click, without moving the target before activation.
        touchTimer = window.setTimeout(releaseTouch, 350);
      }, { passive: true });
      marquee.addEventListener('pointercancel', releaseTouch, { passive: true });
      marquee.addEventListener('focusin', (event) => {
        const link = event.target.closest('a[data-brand]');
        if (!link || !keyboardInput) return;
        focusedBrand = link.dataset.brand;
        keyboardBrowsing = true;
        render();
        if (keyboardBrowsing || reducedMotion.matches) {
          const bounds = link.getBoundingClientRect();
          const viewport = marquee.getBoundingClientRect();
          marquee.scrollTo({ left: marquee.scrollLeft + bounds.left - viewport.left - (marquee.clientWidth - bounds.width) / 2, behavior: 'instant' });
        }
      });
      marquee.addEventListener('focusout', (event) => {
        if (marquee.contains(event.relatedTarget)) return;
        focusedBrand = '';
        finishKeyboardBrowsing();
        render();
      });
      marquee.addEventListener('keydown', (event) => {
        const current = links.indexOf(event.target.closest('a[data-brand]'));
        if (current < 0) return;
        let next;
        if (event.key === 'ArrowRight') next = (current + 1) % links.length;
        else if (event.key === 'ArrowLeft') next = (current - 1 + links.length) % links.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = links.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          keyboardInput = true;
          links[next].focus({ preventScroll: true });
        }
      });
      marquee.addEventListener('click', (event) => {
        const item = event.target.closest('a[data-brand]');
        if (!item) return;
        const inputType = event.pointerType || pointerType;
        const touchActivation = ['touch', 'pen'].includes(inputType)
          || (!event.pointerType && coarsePointer.matches);
        releaseTouch();
        // Touch, pen, keyboard, modified clicks and the second mouse click all
        // use the link's native navigation. No popup API or double tap is needed.
        if (touchActivation || event.detail === 0 || event.detail === 2 || event.button !== 0
          || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectedBrand = item.dataset.brand;
        render();
      });
      directory?.addEventListener('toggle', () => {
        render();
        requestScrollUpdate();
      });
      toggle.addEventListener('click', () => {
        manualPaused = !manualPaused;
        if (!manualPaused) {
          selectedBrand = '';
          finishKeyboardBrowsing();
        }
        render();
      });
      const onMotionChange = () => {
        if (!reducedMotion.matches && !keyboardBrowsing) marquee.scrollTo({ left: 0, behavior: 'instant' });
        render();
      };
      if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionChange);
      else if (reducedMotion.addListener) reducedMotion.addListener(onMotionChange);
      brandRenderers.push(render);
      render();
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
    const sections = [...new Set(sectionLinks.map((link) => document.getElementById(link.dataset.section)).filter(Boolean))];
    function updateScroll() {
      frameRequested = false;
      const pageHeight = root.scrollHeight - window.innerHeight;
      const fraction = pageHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / pageHeight)) : 0;
      if (progress) progress.style.transform = `scaleX(${fraction})`;

      let visibleSection = null;
      const readingLine = Math.min(window.innerHeight * 0.4, 320);
      sections.forEach((section) => {
        if (section.closest('[hidden]')) return;
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= readingLine && bounds.bottom > 0) visibleSection = section.id;
      });
      const hub = document.getElementById('experience');
      if (profileTabs && hub) {
        const bounds = hub.getBoundingClientRect();
        if (bounds.top <= readingLine && bounds.bottom > readingLine) {
          visibleSection = profileTabs.querySelector('[role="tab"][aria-selected="true"]')?.dataset.panel === 'panel-overview' ? 'profile' : 'experience';
        }
      }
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
