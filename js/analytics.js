/**
 * Dois Z Fotografias — Módulo Centralizado de Analytics (GA4)
 *
 * Preserva integralmente a propriedade GA4 existente (G-THW66MFXLY),
 * mantém a detecção de canais/UTMs da página /links e adiciona eventos
 * padronizados com proteção contra disparos duplicados.
 */
(function (window, document) {
  'use strict';

  var GA_MEASUREMENT_ID = 'G-THW66MFXLY';
  var recentEvents = new Map();
  var DEDUPE_WINDOW_MS = 450;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  function detectAttribution() {
    var params = new URLSearchParams(window.location.search);
    var utmSource = params.get('utm_source') || '(direct)';
    var utmMedium = params.get('utm_medium') || '(none)';
    var utmCampaign = params.get('utm_campaign') || '(none)';
    var utmContent = params.get('utm_content') || '(none)';
    var fbclid = params.get('fbclid') || null;

    var sourceLabel = utmSource === 'ig' ? 'instagram' : utmSource;

    var canal = 'direto';
    if (utmContent === 'link_in_bio') canal = 'instagram_bio';
    else if (utmMedium === 'qrcode' && utmSource === 'cartao_visita') canal = 'qrcode_cartao';
    else if (utmMedium === 'qrcode' && utmSource === 'celular') canal = 'qrcode_celular';
    else if (utmMedium === 'qrcode') canal = 'qrcode';
    else if (utmMedium === 'social') canal = 'social';
    else if (utmMedium === 'mensagem') canal = 'whatsapp';
    else if (fbclid) canal = 'instagram_ad';

    return {
      canal_origem: canal,
      utm_source: sourceLabel,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      utm_content_custom: utmContent,
      fbclid_presente: fbclid ? 'sim' : 'nao',
      referrer: document.referrer || '(none)'
    };
  }

  var attribution = detectAttribution();

  function track(eventName, params) {
    if (!eventName || typeof window.gtag !== 'function') return;

    var payload = Object.assign(
      {
        canal_origem: attribution.canal_origem,
        utm_source: attribution.utm_source,
        utm_medium: attribution.utm_medium,
        utm_campaign: attribution.utm_campaign
      },
      params || {}
    );

    var signature = eventName + '|' + JSON.stringify(payload);
    var now = Date.now();
    var lastTime = recentEvents.get(signature);
    if (lastTime && now - lastTime < DEDUPE_WINDOW_MS) {
      return;
    }
    recentEvents.set(signature, now);

    window.gtag('event', eventName, payload);
  }

  function initPageTracking() {
    var pageType = document.body ? document.body.getAttribute('data-page') || 'page' : 'page';

    track('page_origin', {
      page_type: pageType,
      utm_content_custom: attribution.utm_content_custom,
      fbclid_presente: attribution.fbclid_presente,
      referrer: attribution.referrer
    });

    if (pageType === 'home') {
      track('home_view', { page_title: document.title });
    } else if (pageType === 'portfolio') {
      track('portfolio_view', { page_title: document.title });
    }
  }

  function bindGlobalClicks() {
    document.addEventListener('click', function (event) {
      var target = event.target.closest('a, button');
      if (!target) return;

      var href = target.tagName === 'A' ? target.getAttribute('href') || '' : '';
      var trackType = target.getAttribute('data-track') || '';
      var trackLocation = target.getAttribute('data-track-location') || 'page';
      var trackLabel =
        target.getAttribute('data-track-label') ||
        (target.textContent ? target.textContent.trim().replace(/\s+/g, ' ').slice(0, 80) : href);

      if (trackType === 'quote') {
        track('quote_cta_click', {
          location: trackLocation,
          label: trackLabel,
          link_url: href || undefined
        });
        return;
      }

      if (/api\.whatsapp\.com|wa\.me/i.test(href) || trackType === 'whatsapp') {
        track('whatsapp_click', {
          location: trackLocation,
          label: trackLabel,
          link_url: href
        });
        track('contact_click', {
          channel: 'whatsapp',
          location: trackLocation,
          label: trackLabel
        });
        return;
      }

      if (/instagram\.com/i.test(href) || trackType === 'instagram') {
        track('instagram_click', {
          location: trackLocation,
          label: trackLabel,
          link_url: href
        });
        track('external_link_click', {
          location: trackLocation,
          link_label: trackLabel,
          link_url: href
        });
        return;
      }

      if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || trackType === 'contact') {
        var channel = href.indexOf('mailto:') === 0 ? 'email' : href.indexOf('tel:') === 0 ? 'phone' : 'contact';
        track('contact_click', {
          channel: channel,
          location: trackLocation,
          label: trackLabel,
          link_url: href
        });
        return;
      }

      if (target.tagName === 'A' && /^https?:\/\//i.test(href)) {
        try {
          var url = new URL(href, window.location.origin);
          if (url.origin !== window.location.origin) {
            track('external_link_click', {
              location: trackLocation,
              link_label: trackLabel,
              link_url: href
            });
          }
        } catch (err) {
          // Ignorar URL malformada
        }
      }
    });
  }

  window.DoisZAnalytics = {
    measurementId: GA_MEASUREMENT_ID,
    attribution: attribution,
    track: track
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initPageTracking();
      bindGlobalClicks();
    });
  } else {
    initPageTracking();
    bindGlobalClicks();
  }
})(window, document);
