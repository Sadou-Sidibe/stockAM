/* ==========================================================================
   STOCKAM — script du site vitrine (aucune dépendance)
   /assets/* est mis en cache un an : après une modification, incrémentez
   le ?v= dans les balises <script> des pages HTML.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Outils de mesure — laissez vide tant que vous n'avez pas l'identifiant.
     Tant que les trois sont vides, rien n'est chargé et aucun bandeau
     de consentement n'apparaît.
     ------------------------------------------------------------------ */
  var TRACKING = {
    GA4_ID: '',          // {{A_FOURNIR: identifiant GA4, ex. G-XXXXXXXXXX}}
    META_PIXEL_ID: '',   // {{A_FOURNIR: identifiant du pixel Meta, ex. 123456789012345}}
    TIKTOK_PIXEL_ID: ''  // {{A_FOURNIR: identifiant du pixel TikTok, ex. C1ABCDEF2GHIJK3LMN4O}}
  };
  var CONSENT_KEY = 'stockam-consent';

  var doc = document;
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  /* 0. Nettoyage d'un ancien service worker laissé par une version précédente du site */
  if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    }).catch(function () {});
  }

  /* 1. Menu mobile */
  var toggle = $('.nav-toggle');
  var menu = $('#menu');
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* 2. Barre fixe mobile : masquée tant que le bouton principal de l'accroche est visible */
  var bar = $('.mobile-bar');
  var heroCta = $('[data-hero-cta]');
  if (bar && heroCta && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      bar.classList.toggle('is-hidden', visible);
      bar.setAttribute('aria-hidden', visible ? 'true' : 'false');
      $$('a', bar).forEach(function (a) { a.tabIndex = visible ? -1 : 0; });
    }).observe(heroCta);
  }

  /* 3. Tarifs : bascule mensuel / annuel */
  var billingBtns = $$('[data-billing]');
  if (billingBtns.length) {
    var setBilling = function (mode) {
      billingBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.billing === mode ? 'true' : 'false');
      });
      $$('[data-monthly][data-annual]').forEach(function (el) {
        el.textContent = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
      });
    };
    billingBtns.forEach(function (b) {
      b.addEventListener('click', function () { setBilling(b.dataset.billing); });
    });
  }

  /* 4. Vidéo de démonstration : rien n'est chargé avant le clic */
  $$('[data-video]').forEach(function (box) {
    var btn = $('.video-btn', box);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var src = (box.dataset.video || '').trim();
      var title = box.dataset.title || 'Vidéo de démonstration de STOCKAM';
      if (!src || src.indexOf('{{') !== -1) {
        var msg = doc.createElement('div');
        msg.className = 'video-msg';
        msg.setAttribute('role', 'status');
        msg.innerHTML = '<p>La vidéo de démonstration arrive bientôt. En attendant, nous pouvons vous montrer STOCKAM directement sur WhatsApp.</p>';
        var wa = $('[data-wa-demo]');
        if (wa) {
          var link = wa.cloneNode(true);
          link.removeAttribute('data-wa-demo');
          msg.appendChild(link);
        }
        box.replaceChild(msg, btn);
        return;
      }
      var player;
      if (/\.(mp4|webm)(\?|$)/i.test(src)) {
        player = doc.createElement('video');
        player.src = src;
        player.controls = true;
        player.autoplay = true;
        player.playsInline = true;
        player.setAttribute('title', title);
      } else {
        var m = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
        var id = m ? m[1] : src;
        player = doc.createElement('iframe');
        player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
        player.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
        player.allowFullscreen = true;
        player.title = title;
      }
      box.replaceChild(player, btn);
      track('video_demo', {});
    });
  });

  /* 5. Consentement et outils de mesure (chargés après acceptation, en différé) */
  var hasTracking = !!(TRACKING.GA4_ID || TRACKING.META_PIXEL_ID || TRACKING.TIKTOK_PIXEL_ID);
  var loaded = false;

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }
  function addScript(src) {
    var s = doc.createElement('script');
    s.async = true;
    s.src = src;
    doc.head.appendChild(s);
  }
  function loadTracking() {
    if (loaded || !hasTracking) return;
    loaded = true;
    if (TRACKING.GA4_ID) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', TRACKING.GA4_ID);
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TRACKING.GA4_ID));
    }
    if (TRACKING.META_PIXEL_ID) {
      var fbq = window.fbq = function () {
        fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = fbq;
      fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
      fbq('init', TRACKING.META_PIXEL_ID);
      fbq('track', 'PageView');
      addScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    if (TRACKING.TIKTOK_PIXEL_ID) {
      // Reprise du code officiel du pixel TikTok, réécrit lisiblement.
      window.TiktokAnalyticsObject = 'ttq';
      var ttq = window.ttq = window.ttq || [];
      ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent'];
      ttq.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat(Array.prototype.slice.call(arguments, 0))); }; };
      ttq.methods.forEach(function (m) { ttq.setAndDefer(ttq, m); });
      ttq.instance = function (id) {
        var inst = ttq._i[id] || [];
        ttq.methods.forEach(function (m) { ttq.setAndDefer(inst, m); });
        return inst;
      };
      ttq.load = function (id, opts) {
        var url = 'https://analytics.tiktok.com/i18n/pixel/events.js';
        ttq._i = ttq._i || {}; ttq._i[id] = []; ttq._i[id]._u = url;
        ttq._t = ttq._t || {}; ttq._t[id] = +new Date();
        ttq._o = ttq._o || {}; ttq._o[id] = opts || {};
        addScript(url + '?sdkid=' + encodeURIComponent(id) + '&lib=ttq');
      };
      ttq.load(TRACKING.TIKTOK_PIXEL_ID);
      ttq.page();
    }
  }
  function loadTrackingLater() {
    var go = function () {
      if ('requestIdleCallback' in window) requestIdleCallback(loadTracking, { timeout: 4000 });
      else setTimeout(loadTracking, 2500);
    };
    if (doc.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  }

  var banner = null;
  function closeBanner() {
    if (banner) { banner.remove(); banner = null; }
  }
  function openBanner() {
    if (banner) return;
    banner = doc.createElement('section');
    banner.className = 'consent';
    banner.setAttribute('aria-labelledby', 'consent-title');
    if (!hasTracking) {
      banner.innerHTML = '<h2 id="consent-title">Mesure d’audience</h2>' +
        '<p>Aucun outil de mesure ni aucun pixel publicitaire n’est actif sur ce site pour le moment.</p>' +
        '<div class="consent-actions"><button type="button" class="btn btn-sm btn-dark" data-consent="close">Fermer</button></div>';
    } else {
      banner.innerHTML = '<h2 id="consent-title">Votre accord</h2>' +
        '<p>Nous aimerions mesurer les visites du site et l’efficacité de nos publicités (Google, Facebook, TikTok). Rien n’est activé sans votre accord. <a href="/confidentialite#mesure">En savoir plus</a></p>' +
        '<div class="consent-actions">' +
        '<button type="button" class="btn btn-sm btn-outline-dark" data-consent="denied">Refuser</button>' +
        '<button type="button" class="btn btn-sm btn-dark" data-consent="granted">Accepter</button></div>';
    }
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (!b) return;
      var choice = b.dataset.consent;
      if (choice === 'granted' || choice === 'denied') setConsent(choice);
      if (choice === 'granted') loadTrackingLater();
      if (choice === 'denied' && loaded) {
        // Les scripts déjà chargés restent en mémoire jusqu'au prochain chargement de page.
        location.reload();
        return;
      }
      closeBanner();
    });
    doc.body.appendChild(banner);
  }

  if (hasTracking) {
    var choice = getConsent();
    if (choice === 'granted') loadTrackingLater();
    else if (choice !== 'denied') {
      if (doc.readyState === 'complete') setTimeout(openBanner, 1200);
      else window.addEventListener('load', function () { setTimeout(openBanner, 1200); }, { once: true });
    }
  }
  $$('[data-consent-open]').forEach(function (b) { b.addEventListener('click', openBanner); });

  /* 6. Événements : clics « Essai gratuit », « Choisir un plan » et « WhatsApp » */
  var META_EVENTS = { essai_gratuit: 'StartTrial', choisir_plan: 'InitiateCheckout', whatsapp: 'Contact' };
  var TIKTOK_EVENTS = { essai_gratuit: 'ClickButton', choisir_plan: 'InitiateCheckout', whatsapp: 'Contact' };
  function track(name, params) {
    if (!loaded) return;
    try {
      if (window.gtag) window.gtag('event', name, params);
      if (window.fbq) {
        if (META_EVENTS[name]) window.fbq('track', META_EVENTS[name], params);
        else window.fbq('trackCustom', name, params);
      }
      if (window.ttq && window.ttq.track) window.ttq.track(TIKTOK_EVENTS[name] || 'ClickButton', params);
    } catch (e) {}
  }
  doc.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    var params = { emplacement: el.dataset.place || '' };
    if (el.dataset.plan) params.plan = el.dataset.plan;
    track(el.dataset.track, params);
  });
})();
