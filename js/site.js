/**
 * Dois Z Fotografias — Scripts Compartilhados de UI, Tema, Navegação e Lightbox
 */
(function (window, document) {
  'use strict';

  var THEME_STORAGE_KEY = 'theme_doisz';
  var MOON_PATH = 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z';
  var SUN_PATH = 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z';

  function trackEvent(name, params) {
    if (window.DoisZAnalytics && typeof window.DoisZAnalytics.track === 'function') {
      window.DoisZAnalytics.track(name, params);
    }
  }

  function applyTheme(theme) {
    var themeIcon = document.getElementById('theme-icon');
    var themeMeta = document.getElementById('theme-meta-color');
    var toggleBtn = document.getElementById('theme-toggle');

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.innerHTML = '<path d="' + SUN_PATH + '"/>';
      if (themeMeta) themeMeta.setAttribute('content', '#12100e');
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.innerHTML = '<path d="' + MOON_PATH + '"/>';
      if (themeMeta) themeMeta.setAttribute('content', '#f7f2ef');
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'false');
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      // Ignorar caso storage esteja bloqueado
    }
  }

  function initTheme() {
    var saved = 'light';
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
    } catch (err) {
      saved = 'light';
    }
    applyTheme(saved);

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        trackEvent('theme_toggle', { theme: next });
      });
    }
  }

  function initMobileMenu() {
    var menuBtn = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (!menuBtn || !drawer) return;

    function setOpen(isOpen) {
      drawer.classList.toggle('open', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    menuBtn.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('open'));
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  function createPictureElement(photo, options) {
    var opts = options || {};
    var size = opts.size === 'full' ? 'full' : 'thumb';
    var eager = Boolean(opts.eager);
    var media = window.DoisZPortfolio.resolveMedia(photo.media);

    var picture = document.createElement('picture');
    var avifSrc = size === 'full' ? media.fullAvif : media.thumbAvif;
    var jpgSrc = size === 'full' ? media.fullJpg : media.thumbJpg;
    var width = size === 'full' ? media.width : media.thumbWidth;
    var height = size === 'full' ? media.height : media.thumbHeight;

    if (avifSrc) {
      var source = document.createElement('source');
      source.type = 'image/avif';
      source.srcset = avifSrc;
      picture.appendChild(source);
    }

    var img = document.createElement('img');
    img.src = jpgSrc;
    img.alt = photo.alt || photo.title;
    img.decoding = 'async';
    img.loading = eager ? 'eager' : 'lazy';
    if (opts.fetchPriority) {
      img.setAttribute('fetchpriority', opts.fetchPriority);
    }
    if (width && height) {
      img.width = width;
      img.height = height;
    }

    picture.appendChild(img);
    return picture;
  }

  function formatDatePtBr(isoDate) {
    if (!isoDate) return '';
    var parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    var months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    var monthIndex = parseInt(parts[1], 10) - 1;
    return parts[2] + ' ' + (months[monthIndex] || parts[1]) + ' ' + parts[0];
  }

  // =========================================================================
  // Lightbox Reutilizável (Home Destaques & /portfolio)
  // =========================================================================
  function createLightbox() {
    var root = document.getElementById('lightbox');
    if (!root) return null;

    var figure = root.querySelector('.lightbox-figure');
    var counter = root.querySelector('.lightbox-counter');
    var metaEl = root.querySelector('.lightbox-caption-meta');
    var titleEl = root.querySelector('.lightbox-caption-title');
    var descEl = root.querySelector('.lightbox-caption-desc');
    var closeBtn = root.querySelector('.lightbox-close');
    var prevBtn = root.querySelector('.lightbox-nav.prev');
    var nextBtn = root.querySelector('.lightbox-nav.next');

    var items = [];
    var currentIndex = 0;
    var triggerEl = null;
    var touchStartX = null;

    function renderSlide() {
      var photo = items[currentIndex];
      if (!photo) return;

      figure.innerHTML = '';
      var pic = createPictureElement(photo, { size: 'full', eager: true, fetchPriority: 'high' });
      figure.appendChild(pic);

      counter.textContent = (currentIndex + 1) + ' / ' + items.length;
      var locText = photo.location || '';
      var dateText = photo.date ? formatDatePtBr(photo.date) : '';
      metaEl.textContent = locText && dateText ? (locText + ' • ' + dateText) : (locText || dateText);
      if (titleEl) {
        titleEl.textContent = '';
        titleEl.hidden = true;
      }
      if (descEl) {
        descEl.textContent = '';
        descEl.hidden = true;
      }

      var showNav = items.length > 1;
      prevBtn.style.display = showNav ? 'inline-flex' : 'none';
      nextBtn.style.display = showNav ? 'inline-flex' : 'none';
    }

    function open(list, startIndex, opener) {
      if (!list || !list.length) return;
      items = list;
      currentIndex = Math.max(0, Math.min(startIndex || 0, list.length - 1));
      triggerEl = opener || document.activeElement;

      renderSlide();
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();

      var current = items[currentIndex];
      trackEvent('photo_open', {
        photo_id: current.id,
        category: current.category,
        subcategory: current.subcategory || undefined,
        event_name: current.eventName
      });
    }

    function close() {
      if (!root.classList.contains('open')) return;
      root.classList.remove('open');
      root.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    }

    function step(delta, method) {
      if (items.length <= 1) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      renderSlide();
      var current = items[currentIndex];
      trackEvent('photo_navigation', {
        direction: delta > 0 ? 'next' : 'prev',
        method: method || 'button',
        photo_id: current.id,
        category: current.category,
        subcategory: current.subcategory || undefined,
        event_name: current.eventName
      });
    }

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () {
      step(-1, 'button');
    });
    nextBtn.addEventListener('click', function () {
      step(1, 'button');
    });

    root.addEventListener('click', function (event) {
      if (event.target === root || event.target.classList.contains('lightbox-stage')) {
        close();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (!root.classList.contains('open')) return;
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft') {
        step(-1, 'keyboard');
      } else if (event.key === 'ArrowRight') {
        step(1, 'keyboard');
      }
    });

    root.addEventListener('touchstart', function (event) {
      if (event.touches && event.touches.length === 1) {
        touchStartX = event.touches[0].clientX;
      }
    }, { passive: true });

    root.addEventListener('touchend', function (event) {
      if (touchStartX === null || !event.changedTouches || !event.changedTouches.length) return;
      var deltaX = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(deltaX) > 48) {
        step(deltaX < 0 ? 1 : -1, 'swipe');
      }
    }, { passive: true });

    return { open: open, close: close };
  }

  function initServiceWorker() {
    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      var swUrl = (window.DoisZPortfolio && window.DoisZPortfolio.siteBase)
        ? window.DoisZPortfolio.siteBase + 'service-worker.js'
        : './service-worker.js';
      window.addEventListener('load', function () {
        navigator.serviceWorker.register(swUrl).catch(function () {
          // Falha silenciosa caso SW não esteja disponível
        });
      });
    }
  }

  function initFileProtocolLinks() {
    if (window.location.protocol !== 'file:') return;
    document.querySelectorAll('a[href]').forEach(function (anchor) {
      var href = anchor.getAttribute('href');
      if (!href || /^(https?:|mailto:|tel:|#)/i.test(href)) return;
      var parts = href.split('#');
      var queryParts = parts[0].split('?');
      var path = queryParts[0];
      if (path === '.' || path === '..' || path.endsWith('/')) {
        var nextPath = (path === '.' || path === '..' ? path + '/' : path) + 'index.html';
        var query = queryParts[1] ? '?' + queryParts[1] : '';
        var hash = parts[1] ? '#' + parts[1] : '';
        anchor.setAttribute('href', nextPath + query + hash);
      }
    });
  }

  // =========================================================================
  // Popup de Solicitação de Orçamento
  // =========================================================================
  function createQuoteModal() {
    var existing = document.getElementById('quote-modal');
    if (existing) return existing;

    var modal = document.createElement('div');
    modal.id = 'quote-modal';
    modal.className = 'quote-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-labelledby', 'quote-modal-title');
    modal.hidden = true;

    modal.innerHTML =
      '<div class="quote-dialog">' +
        '<div class="quote-header">' +
          '<div>' +
            '<span class="eyebrow">Atendimento Personalizado</span>' +
            '<h2 class="quote-title" id="quote-modal-title">Solicitar Orçamento</h2>' +
            '<p class="quote-subtitle">Preencha os detalhes do seu evento para enviarmos uma proposta sob medida pelo WhatsApp.</p>' +
          '</div>' +
          '<button type="button" class="quote-close" id="quote-close-btn" aria-label="Fechar formulário de orçamento">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>' +
          '</button>' +
        '</div>' +
        '<form class="quote-form" id="quote-form">' +
          '<div class="form-field">' +
            '<label class="form-label" for="quote-event-name">1. Nome do evento</label>' +
            '<input type="text" id="quote-event-name" class="form-input" required placeholder="Ex.: Casamento Ana &amp; Pedro, Corrida 10km, Aniversário 5 anos">' +
          '</div>' +

          '<div class="form-field">' +
            '<label class="form-label" for="quote-guests">2. Quantidade de pessoas</label>' +
            '<input type="number" id="quote-guests" class="form-input" min="1" step="1" required placeholder="Ex.: 80">' +
            '<div class="form-inline-check">' +
              '<label class="check-label">' +
                '<input type="checkbox" id="quote-guests-approx">' +
                '<span>Quantidade aproximada</span>' +
              '</label>' +
              '<button type="button" class="info-trigger" id="quote-guests-info-btn" aria-label="Saiba o que significa quantidade aproximada" aria-expanded="false" aria-controls="quote-guests-info-text">i</button>' +
            '</div>' +
            '<div class="info-popover" id="quote-guests-info-text" hidden>' +
              'Marque <strong>Quantidade aproximada</strong> se você ainda não fechou a lista exata de convidados ou participantes. Uma estimativa já nos ajuda a dimensionar a equipe e os equipamentos ideais.' +
            '</div>' +
          '</div>' +

          '<div class="form-field">' +
            '<label class="form-label" for="quote-location">3. Local do evento (pesquisa Google Locais)</label>' +
            '<div class="location-input-wrap">' +
              '<input type="text" id="quote-location" class="form-input" required autocomplete="off" placeholder="Digite o nome do espaço, rua ou bairro...">' +
              '<a href="https://www.google.com/maps/search/?api=1&amp;query=Curitiba+PR" target="_blank" rel="noopener" class="location-google-btn" id="quote-google-maps-link" title="Pesquisar local no Google Maps / Google Locais">Google Locais</a>' +
            '</div>' +
            '<ul class="location-suggestions" id="quote-location-suggestions" hidden></ul>' +
          '</div>' +

          '<div class="form-row-2">' +
            '<div class="form-field">' +
              '<label class="form-label" for="quote-date">4. Data do evento</label>' +
              '<input type="date" id="quote-date" class="form-input" required>' +
            '</div>' +
            '<div class="form-row-2">' +
              '<div class="form-field">' +
                '<label class="form-label" for="quote-start-time">5. Início</label>' +
                '<input type="time" id="quote-start-time" class="form-input" required>' +
              '</div>' +
              '<div class="form-field">' +
                '<label class="form-label" for="quote-end-time">Término</label>' +
                '<input type="time" id="quote-end-time" class="form-input" required>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="coverage-box">' +
            '<span class="form-label">6. Horário da cobertura fotográfica</span>' +
            '<label class="check-label">' +
              '<input type="checkbox" id="quote-full-coverage" checked>' +
              '<span>Cobertura durante todo o evento</span>' +
            '</label>' +
            '<div class="coverage-details" id="quote-coverage-details" hidden>' +
              '<div class="form-row-2">' +
                '<div class="form-field">' +
                  '<label class="form-label" for="quote-coverage-hours">Duração da cobertura (horas)</label>' +
                  '<input type="number" id="quote-coverage-hours" class="form-input" min="0.5" max="24" step="0.5" placeholder="Ex.: 4">' +
                '</div>' +
                '<div class="form-field">' +
                  '<label class="form-label" for="quote-coverage-start">Horário de início da cobertura</label>' +
                  '<input type="time" id="quote-coverage-start" class="form-input">' +
                '</div>' +
              '</div>' +
              '<label class="check-label">' +
                '<input type="checkbox" id="quote-coverage-approx">' +
                '<span>Duração aproximada</span>' +
              '</label>' +
            '</div>' +
          '</div>' +

          '<div class="quote-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" id="quote-cancel-btn">Cancelar</button>' +
            '<button type="submit" class="btn btn-primary btn-sm">Enviar pelo WhatsApp</button>' +
          '</div>' +
        '</form>' +
      '</div>';

    document.body.appendChild(modal);

    var closeBtn = modal.querySelector('#quote-close-btn');
    var cancelBtn = modal.querySelector('#quote-cancel-btn');
    var form = modal.querySelector('#quote-form');
    var eventInput = modal.querySelector('#quote-event-name');
    var guestsInput = modal.querySelector('#quote-guests');
    var guestsApprox = modal.querySelector('#quote-guests-approx');
    var infoBtn = modal.querySelector('#quote-guests-info-btn');
    var infoText = modal.querySelector('#quote-guests-info-text');
    var locationInput = modal.querySelector('#quote-location');
    var suggestionsList = modal.querySelector('#quote-location-suggestions');
    var googleMapsLink = modal.querySelector('#quote-google-maps-link');
    var dateInput = modal.querySelector('#quote-date');
    var startInput = modal.querySelector('#quote-start-time');
    var endInput = modal.querySelector('#quote-end-time');
    var fullCoverageCheck = modal.querySelector('#quote-full-coverage');
    var coverageDetails = modal.querySelector('#quote-coverage-details');
    var coverageHoursInput = modal.querySelector('#quote-coverage-hours');
    var coverageStartInput = modal.querySelector('#quote-coverage-start');
    var coverageApproxCheck = modal.querySelector('#quote-coverage-approx');

    var openerEl = null;
    var searchTimer = null;

    function openQuote(opener) {
      openerEl = opener || document.activeElement;
      modal.hidden = false;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(function () {
        eventInput.focus();
      }, 40);
      trackEvent('quote_modal_open', {
        source_label: opener && opener.getAttribute ? (opener.getAttribute('data-track-label') || 'cta') : 'cta'
      });
    }

    function closeQuote() {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modal.hidden = true;
      document.body.style.overflow = '';
      suggestionsList.hidden = true;
      if (openerEl && typeof openerEl.focus === 'function') {
        openerEl.focus();
      }
    }

    closeBtn.addEventListener('click', closeQuote);
    cancelBtn.addEventListener('click', closeQuote);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeQuote();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeQuote();
      }
    });

    infoBtn.addEventListener('click', function () {
      var isHidden = infoText.hidden;
      infoText.hidden = !isHidden;
      infoBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });

    fullCoverageCheck.addEventListener('change', function () {
      var isFull = fullCoverageCheck.checked;
      coverageDetails.hidden = isFull;
      coverageHoursInput.required = !isFull;
    });

    // Pesquisa de locais (Google Places quando chave configurada + busca assistida e link direto Google Locais)
    function updateGoogleMapsHref(query) {
      var q = (query || '').trim() || 'Curitiba PR';
      googleMapsLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
    }

    locationInput.addEventListener('input', function () {
      var val = locationInput.value.trim();
      updateGoogleMapsHref(val);

      if (searchTimer) clearTimeout(searchTimer);
      if (val.length < 3) {
        suggestionsList.hidden = true;
        suggestionsList.innerHTML = '';
        return;
      }

      searchTimer = setTimeout(function () {
        if (window.google && window.google.maps && window.google.maps.places) {
          return;
        }
        var url =
          'https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&countrycodes=br&limit=5&q=' +
          encodeURIComponent(val);
        fetch(url, { headers: { 'Accept-Language': 'pt-BR' } })
          .then(function (res) { return res.ok ? res.json() : []; })
          .then(function (items) {
            suggestionsList.innerHTML = '';
            if (!Array.isArray(items) || !items.length) {
              suggestionsList.hidden = true;
              return;
            }
            items.forEach(function (item) {
              var li = document.createElement('li');
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.textContent = item.display_name;
              btn.addEventListener('click', function () {
                locationInput.value = item.display_name;
                updateGoogleMapsHref(item.display_name);
                suggestionsList.hidden = true;
              });
              li.appendChild(btn);
              suggestionsList.appendChild(li);
            });
            suggestionsList.hidden = false;
          })
          .catch(function () {
            suggestionsList.hidden = true;
          });
      }, 360);
    });

    document.addEventListener('click', function (e) {
      if (!modal.contains(e.target) || (!locationInput.contains(e.target) && !suggestionsList.contains(e.target))) {
        suggestionsList.hidden = true;
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var eventName = eventInput.value.trim();
      var guests = guestsInput.value.trim();
      var guestsLabel = guests + (guestsApprox.checked ? ' pessoas (aproximado)' : ' pessoas');
      var locationVal = locationInput.value.trim();
      var dateParts = dateInput.value.split('-');
      var formattedDate = dateParts.length === 3 ? dateParts[2] + '/' + dateParts[1] + '/' + dateParts[0] : dateInput.value;
      var timeRange = startInput.value + ' às ' + endInput.value;

      var coverageLine;
      if (fullCoverageCheck.checked) {
        coverageLine = 'Todo o evento';
      } else {
        var hrs = coverageHoursInput.value.trim();
        coverageLine = hrs + 'h' + (coverageApproxCheck.checked ? ' (aproximado)' : '');
        if (coverageStartInput.value) {
          coverageLine += ' a partir das ' + coverageStartInput.value;
        }
      }

      var msg =
        'Olá, Dois Z Fotografias! Gostaria de solicitar um orçamento:\n\n' +
        '• *Evento:* ' + eventName + '\n' +
        '• *Quantidade de pessoas:* ' + guestsLabel + '\n' +
        '• *Local:* ' + locationVal + '\n' +
        '• *Data:* ' + formattedDate + '\n' +
        '• *Horário do evento:* ' + timeRange + '\n' +
        '• *Cobertura fotográfica:* ' + coverageLine;

      trackEvent('quote_submit', {
        event_name: eventName,
        guests_count: Number(guests) || 0,
        guests_approx: guestsApprox.checked,
        full_coverage: fullCoverageCheck.checked
      });
      trackEvent('whatsapp_click', {
        location: 'quote_modal',
        label: eventName
      });
      trackEvent('contact_click', {
        channel: 'whatsapp',
        location: 'quote_modal',
        label: eventName
      });

      var waUrl = 'https://api.whatsapp.com/send?phone=5541995802399&text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank', 'noopener');
      closeQuote();
    });

    document.querySelectorAll('[data-track="quote"]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var drawer = document.getElementById('mobile-drawer');
        var menuBtn = document.getElementById('menu-toggle');
        if (drawer && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        }
        openQuote(trigger);
      });
    });

    return modal;
  }

  function initPhotoProtection() {
    var protectedSelector =
      'img, .photo-card, .lightbox-figure, .hero-slides, .about-media, .specialty-thumb, .event-card-cover';

    document.addEventListener('contextmenu', function (event) {
      if (event.target && event.target.closest && event.target.closest(protectedSelector)) {
        event.preventDefault();
      }
    });

    document.addEventListener('dragstart', function (event) {
      if (event.target && event.target.tagName === 'IMG') {
        event.preventDefault();
      }
    });

    document.addEventListener('keydown', function (event) {
      var key = (event.key || '').toLowerCase();
      var hasModifier = event.ctrlKey || event.metaKey;

      if (key === 'printscreen') {
        var lb = document.getElementById('lightbox');
        if (lb && lb.classList.contains('open')) {
          lb.classList.add('is-privacy-blur');
          setTimeout(function () {
            lb.classList.remove('is-privacy-blur');
          }, 1200);
        }
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText('').catch(function () {});
        }
      }

      if (hasModifier && (key === 's' || key === 'p' || key === 'u')) {
        event.preventDefault();
      }
    });

    window.addEventListener('blur', function () {
      var lb = document.getElementById('lightbox');
      if (lb && lb.classList.contains('open')) {
        lb.classList.add('is-privacy-blur');
      }
    });

    window.addEventListener('focus', function () {
      var lb = document.getElementById('lightbox');
      if (lb) {
        lb.classList.remove('is-privacy-blur');
      }
    });
  }

  window.DoisZUI = {
    createPictureElement: createPictureElement,
    formatDatePtBr: formatDatePtBr,
    lightbox: null
  };

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initMobileMenu();
    initFileProtocolLinks();
    initServiceWorker();
    initPhotoProtection();
    window.DoisZUI.lightbox = createLightbox();
    createQuoteModal();
  });
})(window, document);
