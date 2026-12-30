/**
 * Dois Z Fotografias — Lógica da Página Inicial (/)
 * Renderiza dinamicamente o Hero slideshow, Trabalhos em Destaque e Eventos
 * a partir do catálogo centralizado em data/portfolio-data.js.
 */
(function (window, document) {
  'use strict';

  function initHeroSlideshow() {
    var container = document.getElementById('hero-slides');
    var dotsContainer = document.getElementById('hero-dots');
    var captionEl = document.getElementById('hero-caption');
    if (!container || !window.DoisZPortfolio) return;

    var slides = window.DoisZPortfolio.getHeroSlides();
    if (!slides.length) return;

    var current = 0;
    var timer = null;
    var prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    container.innerHTML = '';
    if (dotsContainer) dotsContainer.innerHTML = '';

    slides.forEach(function (photo, index) {
      var slide = document.createElement('div');
      slide.className = 'hero-slide' + (index === 0 ? ' active' : '');
      var picture = window.DoisZUI.createPictureElement(photo, {
        size: 'full',
        eager: index === 0,
        fetchPriority: index === 0 ? 'high' : null
      });
      slide.appendChild(picture);
      container.appendChild(slide);

      if (dotsContainer) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Exibir fotografia ' + (index + 1) + ': ' + photo.eventName);
        dot.addEventListener('click', function () {
          goTo(index);
          restartTimer();
        });
        dotsContainer.appendChild(dot);
      }
    });

    function goTo(index) {
      var slideEls = container.querySelectorAll('.hero-slide');
      var dotEls = dotsContainer ? dotsContainer.querySelectorAll('.hero-dot') : [];
      slideEls.forEach(function (el, idx) {
        el.classList.toggle('active', idx === index);
      });
      dotEls.forEach(function (el, idx) {
        el.classList.toggle('active', idx === index);
      });
      current = index;
      if (captionEl && slides[index]) {
        captionEl.textContent = slides[index].heroSubtitle || slides[index].eventName;
      }
    }

    function restartTimer() {
      if (timer) clearInterval(timer);
      if (slides.length > 1 && !prefersReducedMotion) {
        timer = setInterval(function () {
          goTo((current + 1) % slides.length);
        }, 6500);
      }
    }

    goTo(0);
    restartTimer();
  }

  function renderFeaturedGrid() {
    var grid = document.getElementById('featured-grid');
    if (!grid || !window.DoisZPortfolio) return;

    var featured = window.DoisZPortfolio.getFeaturedPhotos().slice(0, 6);
    grid.innerHTML = '';

    featured.forEach(function (photo, index) {
      var media = window.DoisZPortfolio.resolveMedia(photo.media);
      var isWide = media.width && media.height && media.width > media.height && (index === 0 || index === 5);

      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'photo-card featured-card' + (isWide ? ' is-wide' : '');
      card.setAttribute('aria-label', 'Ampliar fotografia: ' + (photo.location || '') + (photo.date ? ' — ' + window.DoisZUI.formatDatePtBr(photo.date) : ''));

      card.appendChild(window.DoisZUI.createPictureElement(photo, { size: 'thumb' }));

      var overlay = document.createElement('div');
      overlay.className = 'photo-card-overlay';

      var meta = document.createElement('span');
      meta.className = 'photo-card-meta';
      meta.textContent = photo.location || '';

      var dateEl = document.createElement('span');
      dateEl.className = 'photo-card-date';
      dateEl.textContent = photo.date ? window.DoisZUI.formatDatePtBr(photo.date) : '';

      overlay.appendChild(meta);
      overlay.appendChild(dateEl);
      card.appendChild(overlay);

      card.addEventListener('click', function () {
        if (window.DoisZUI.lightbox) {
          window.DoisZUI.lightbox.open(featured, index, card);
        }
      });

      grid.appendChild(card);
    });
  }

  function renderHomeEvents() {
    var grid = document.getElementById('home-events-grid');
    if (!grid || !window.DoisZPortfolio) return;

    var events = window.DoisZPortfolio.events;
    grid.innerHTML = '';

    events.forEach(function (ev) {
      var cover = window.DoisZPortfolio.getPhotoById(ev.coverPhotoId);
      var count = window.DoisZPortfolio.getEventPhotoCount(ev.id);

      var card = document.createElement('article');
      card.className = 'event-card';

      var coverWrap = document.createElement('div');
      coverWrap.className = 'event-card-cover';
      if (cover) {
        coverWrap.appendChild(window.DoisZUI.createPictureElement(cover, { size: 'thumb' }));
      }
      var countBadge = document.createElement('span');
      countBadge.className = 'event-card-count';
      countBadge.textContent = count + ' fotos';
      coverWrap.appendChild(countBadge);

      var body = document.createElement('div');
      body.className = 'event-card-body';

      var dateEl = document.createElement('span');
      dateEl.className = 'event-card-date';
      dateEl.textContent = ev.categoryLabel + ' • ' + window.DoisZUI.formatDatePtBr(ev.date);

      var titleEl = document.createElement('h3');
      titleEl.className = 'event-card-title';
      titleEl.textContent = ev.title;

      var locEl = document.createElement('p');
      locEl.className = 'event-card-location';
      locEl.textContent = ev.location;

      var actions = document.createElement('div');
      actions.className = 'event-card-actions';

      var viewLink = document.createElement('a');
      var base = (window.DoisZPortfolio && window.DoisZPortfolio.siteBase) || './';
      viewLink.href = base + 'portfolio/' + (window.location.protocol === 'file:' ? 'index.html' : '') + '?evento=' + encodeURIComponent(ev.id);
      viewLink.className = 'btn btn-outline btn-sm';
      viewLink.textContent = 'Ver cobertura';
      viewLink.setAttribute('data-track', 'event_card');
      viewLink.setAttribute('data-track-location', 'home_events');
      viewLink.setAttribute('data-track-label', ev.title);
      actions.appendChild(viewLink);

      if (ev.externalAlbumUrl) {
        var extLink = document.createElement('a');
        extLink.href = ev.externalAlbumUrl;
        extLink.target = '_blank';
        extLink.rel = 'noopener';
        extLink.className = 'btn btn-outline btn-sm';
        extLink.textContent = 'Álbum completo';
        extLink.setAttribute('data-track-location', 'home_events');
        extLink.setAttribute('data-track-label', ev.title + ' (Banlek)');
        actions.appendChild(extLink);
      }

      body.appendChild(dateEl);
      body.appendChild(titleEl);
      body.appendChild(locEl);
      body.appendChild(actions);

      card.appendChild(coverWrap);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeroSlideshow();
    renderFeaturedGrid();
    renderHomeEvents();
  });
})(window, document);
