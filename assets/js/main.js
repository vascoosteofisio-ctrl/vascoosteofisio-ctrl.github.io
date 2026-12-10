/* Menu toggle, question anchors, header state and cookie consent. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Mobile menu ----------
     While the panel is open, the page behind it is made inert, so the keyboard
     and screen readers stay inside the header and the menu. */

  var header = document.querySelector('[data-header]');
  // Same width as the desktop navigation breakpoint in main.css (set in vars.html).
  var DESKTOP = (header && header.getAttribute('data-desktop-nav')) || '(min-width: 80rem)';

  var toggle = document.querySelector('[data-nav-toggle]');
  var menu = document.getElementById('menu');
  var behind = document.querySelectorAll('.skip-link, main, .site-footer, .wa-fab');

  function setMenu(open, moveFocus) {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    Array.prototype.forEach.call(behind, function (element) {
      element.inert = open;
    });
    if (!moveFocus) return;
    if (open) {
      var first = menu.querySelector('a');
      if (first) first.focus();
    } else {
      toggle.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function (event) {
      var open = !root.classList.contains('menu-open');
      // event.detail is 0 when the button is activated from the keyboard.
      setMenu(open, open && event.detail === 0);
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false, false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && root.classList.contains('menu-open')) {
        setMenu(false, true);
      }
    });

    // The panel only exists below the desktop breakpoint.
    window.matchMedia(DESKTOP).addEventListener('change', function (query) {
      if (query.matches) setMenu(false, false);
    });
  }

  /* ---------- Frequently asked questions ----------
     A link to one question (…/#its-id) opens that answer. */

  function openTargetQuestion() {
    var id = window.location.hash.slice(1);
    if (!id) return;
    var target = document.getElementById(decodeURIComponent(id));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }

  openTargetQuestion();
  window.addEventListener('hashchange', openTargetQuestion);

  /* ---------- Header hairline once the page is scrolled ---------- */

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  if (header) {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Cookie consent ----------
     Nothing optional loads before the visitor says yes. The banner markup is
     only present when Analytics or the reviews widget is configured, and the
     choice is kept in localStorage (no cookie is set to remember it). */

  var STORAGE_KEY = 'vo-consent';
  var banner = document.querySelector('[data-cookie-banner]');
  var gaId = document.body.getAttribute('data-ga-id') || '';
  var widgetTemplate = document.getElementById('reviews-widget-template');
  var widgetSlot = document.querySelector('[data-reviews-slot]');
  var analyticsLoaded = false;
  var widgetMounted = false;

  function readConsent() {
    try {
      return JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  }

  function writeConsent(consent) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
    } catch (error) {
      /* Private mode: the choice simply lasts for this page only. */
    }
  }

  function loadAnalytics() {
    if (!gaId || analyticsLoaded) return;
    analyticsLoaded = true;
    window['ga-disable-' + gaId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
    document.head.appendChild(script);
  }

  function stopAnalytics() {
    if (!gaId) return;
    window['ga-disable-' + gaId] = true;
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      var expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = expired;
      document.cookie = expired + '; domain=' + window.location.hostname;
      document.cookie = expired + '; domain=.' + window.location.hostname.split('.').slice(-2).join('.');
    });
  }

  function mountWidget() {
    if (!widgetTemplate || !widgetSlot || widgetMounted) return;
    widgetMounted = true;
    var fragment = widgetTemplate.content.cloneNode(true);
    // Scripts copied out of a <template> must be rebuilt to be executed.
    fragment.querySelectorAll('script').forEach(function (inert) {
      var script = document.createElement('script');
      Array.prototype.forEach.call(inert.attributes, function (attribute) {
        script.setAttribute(attribute.name, attribute.value);
      });
      script.text = inert.text;
      inert.parentNode.replaceChild(script, inert);
    });
    widgetSlot.innerHTML = '';
    widgetSlot.appendChild(fragment);
  }

  function applyConsent(consent) {
    if (consent.analytics) loadAnalytics();
    else stopAnalytics();
    if (consent.external) mountWidget();
  }

  function showBanner(show) {
    if (!banner) return;
    banner.hidden = !show;
    root.classList.toggle('consent-open', show);
  }

  function decide(consent) {
    writeConsent(consent);
    applyConsent(consent);
    showBanner(false);
  }

  if (banner) {
    var saved = readConsent();
    if (saved) applyConsent(saved);
    else showBanner(true);

    banner.addEventListener('click', function (event) {
      var button = event.target.closest('[data-consent]');
      if (!button) return;
      var accepted = button.getAttribute('data-consent') === 'accept';
      decide({ analytics: accepted, external: accepted });
    });
  }

  document.addEventListener('click', function (event) {
    if (event.target.closest('[data-cookie-settings]')) {
      showBanner(true);
      return;
    }
    // "Show reviews" grants external content only, leaving analytics as it was.
    if (event.target.closest('[data-consent-external]')) {
      var current = readConsent() || { analytics: false, external: false };
      decide({ analytics: !!current.analytics, external: true });
    }
  });
})();
