/**
 * Dois Z Fotografias — Controlador da Página /portfolio
 *
 * Responsável por:
 * - Filtros por categoria e subcategoria (padrão "Todos")
 * - Agrupamento e filtragem por evento (nome, data, local, categoria)
 * - Grade Masonry responsiva respeitando a proporção original de cada fotografia
 * - Exibição exclusiva de local e data nas fotografias (sem títulos/descrições)
 * - Sincronização de URL (?categoria= & ?subcategoria= & ?evento=)
 * - Rastreamento GA4 (portfolio_category_select, portfolio_subcategory_select, portfolio_event_select)
 */
(function (window, document) {
  'use strict';

  var state = {
    category: 'todos',
    subcategory: 'todos',
    eventId: '',
    lastColumnCount: 0
  };

  function track(eventName, params) {
    if (window.DoisZAnalytics && typeof window.DoisZAnalytics.track === 'function') {
      window.DoisZAnalytics.track(eventName, params);
    }
  }

  function getColumnCount() {
    var width = window.innerWidth;
    if (width >= 1320) return 4;
    if (width >= 960) return 3;
    if (width >= 600) return 2;
    return 1;
  }

  function getCategoryObject(catId) {
    return window.DoisZPortfolio.categories.find(function (c) {
      return c.id === catId;
    }) || null;
  }

  function readQueryParams() {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('categoria') || 'todos';
    var sub = params.get('subcategoria') || 'todos';
    var ev = params.get('evento') || '';

    var catObj = getCategoryObject(cat);
    state.category = catObj ? cat : 'todos';

    if (catObj && Array.isArray(catObj.subcategories)) {
      var validSub = catObj.subcategories.some(function (s) {
        return s.id === sub;
      });
      state.subcategory = validSub ? sub : 'todos';
    } else {
      state.subcategory = 'todos';
    }

    state.eventId = window.DoisZPortfolio.getEventById(ev) ? ev : '';
  }

  function syncUrl() {
    if (!window.history || !window.history.replaceState) return;
    var url = new URL(window.location.href);
    if (state.category && state.category !== 'todos') {
      url.searchParams.set('categoria', state.category);
    } else {
      url.searchParams.delete('categoria');
    }
    if (state.subcategory && state.subcategory !== 'todos') {
      url.searchParams.set('subcategoria', state.subcategory);
    } else {
      url.searchParams.delete('subcategoria');
    }
    if (state.eventId) {
      url.searchParams.set('evento', state.eventId);
    } else {
      url.searchParams.delete('evento');
    }
    window.history.replaceState({}, '', url.toString());
  }

  function renderStats() {
    var totalEl = document.getElementById('stat-total-photos');
    var eventsEl = document.getElementById('stat-total-events');
    if (totalEl) {
      totalEl.textContent = window.DoisZPortfolio.photos.length + ' fotografias selecionadas';
    }
    if (eventsEl) {
      eventsEl.textContent = window.DoisZPortfolio.events.length + ' coberturas em destaque';
    }
  }

  function renderCategoryFilters() {
    var bar = document.getElementById('category-filters');
    if (!bar) return;

    bar.innerHTML = '';

    window.DoisZPortfolio.categories.forEach(function (cat) {
      var count = window.DoisZPortfolio.getCategoryCount(cat.id);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-chip';
      btn.setAttribute('data-category', cat.id);
      btn.setAttribute('aria-pressed', state.category === cat.id && !state.eventId ? 'true' : 'false');

      var labelSpan = document.createElement('span');
      labelSpan.textContent = cat.label;

      var countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = '(' + count + ')';

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        state.category = cat.id;
        state.subcategory = 'todos';
        state.eventId = '';
        syncUrl();
        updateAll();
        track('portfolio_category_select', {
          category_id: cat.id,
          category_name: cat.label,
          results_count: count
        });
      });

      bar.appendChild(btn);
    });
  }

  function renderSubcategoryFilters() {
    var subBar = document.getElementById('subcategory-filters');
    if (!subBar) return;

    subBar.innerHTML = '';
    var catObj = getCategoryObject(state.category);

    if (state.eventId || !catObj || !Array.isArray(catObj.subcategories) || !catObj.subcategories.length) {
      subBar.hidden = true;
      return;
    }

    subBar.hidden = false;

    catObj.subcategories.forEach(function (sub) {
      var count = window.DoisZPortfolio.getSubcategoryCount(catObj.id, sub.id);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-chip is-sub';
      btn.setAttribute('data-subcategory', sub.id);
      btn.setAttribute('aria-pressed', state.subcategory === sub.id ? 'true' : 'false');

      var labelSpan = document.createElement('span');
      labelSpan.textContent = sub.label;

      var countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = '(' + count + ')';

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        state.subcategory = sub.id;
        syncUrl();
        updateAll();
        track('portfolio_subcategory_select', {
          category_id: catObj.id,
          subcategory_id: sub.id,
          subcategory_name: sub.label,
          results_count: count
        });
      });

      subBar.appendChild(btn);
    });
  }

  function renderEventsStrip() {
    var grid = document.getElementById('portfolio-events-grid');
    if (!grid) return;

    grid.innerHTML = '';

    window.DoisZPortfolio.events.forEach(function (ev) {
      var cover = window.DoisZPortfolio.getPhotoById(ev.coverPhotoId);
      var count = window.DoisZPortfolio.getEventPhotoCount(ev.id);
      var isActive = state.eventId === ev.id;

      var card = document.createElement('article');
      card.className = 'event-card' + (isActive ? ' active' : '');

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

      var filterBtn = document.createElement('button');
      filterBtn.type = 'button';
      filterBtn.className = isActive ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
      filterBtn.textContent = isActive ? 'Exibindo cobertura' : 'Filtrar evento';
      filterBtn.addEventListener('click', function () {
        if (state.eventId === ev.id) {
          state.eventId = '';
        } else {
          state.eventId = ev.id;
          state.category = 'todos';
          state.subcategory = 'todos';
          track('portfolio_event_select', {
            event_id: ev.id,
            event_name: ev.title,
            category: ev.category
          });
        }
        syncUrl();
        updateAll();
        var gallerySection = document.getElementById('galeria');
        if (gallerySection && state.eventId) {
          gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      actions.appendChild(filterBtn);

      if (ev.externalAlbumUrl) {
        var extLink = document.createElement('a');
        extLink.href = ev.externalAlbumUrl;
        extLink.target = '_blank';
        extLink.rel = 'noopener';
        extLink.className = 'btn btn-outline btn-sm';
        extLink.textContent = 'Álbum Banlek';
        extLink.setAttribute('data-track-location', 'portfolio_events');
        extLink.setAttribute('data-track-label', ev.title);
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

  function renderActiveEventBanner() {
    var banner = document.getElementById('active-event-banner');
    if (!banner) return;

    if (!state.eventId) {
      banner.classList.remove('visible');
      banner.innerHTML = '';
      return;
    }

    var ev = window.DoisZPortfolio.getEventById(state.eventId);
    if (!ev) {
      banner.classList.remove('visible');
      return;
    }

    banner.classList.add('visible');
    banner.innerHTML = '';

    var info = document.createElement('div');
    info.style.maxWidth = '720px';

    var kicker = document.createElement('div');
    kicker.className = 'eyebrow';
    kicker.textContent = ev.categoryLabel + ' • ' + ev.dateLabel + ' • ' + ev.location;

    var title = document.createElement('h3');
    title.className = 'section-title';
    title.style.fontSize = 'clamp(1.5rem, 2.8vw, 2.1rem)';
    title.style.marginTop = '6px';
    title.textContent = ev.title;

    var desc = document.createElement('p');
    desc.style.fontSize = '0.92rem';
    desc.style.color = 'var(--text-muted)';
    desc.style.marginTop = '4px';
    desc.textContent = ev.summary;

    info.appendChild(kicker);
    info.appendChild(title);
    info.appendChild(desc);

    var controls = document.createElement('div');
    controls.style.display = 'flex';
    controls.style.flexWrap = 'wrap';
    controls.style.gap = '10px';

    if (ev.externalAlbumUrl) {
      var ext = document.createElement('a');
      ext.href = ev.externalAlbumUrl;
      ext.target = '_blank';
      ext.rel = 'noopener';
      ext.className = 'btn btn-primary btn-sm';
      ext.textContent = ev.externalAlbumLabel || 'Ver álbum completo';
      ext.setAttribute('data-track-location', 'portfolio_event_banner');
      ext.setAttribute('data-track-label', ev.title);
      controls.appendChild(ext);
    }

    var clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btn btn-outline btn-sm';
    clearBtn.textContent = 'Mostrar todas as fotografias';
    clearBtn.addEventListener('click', function () {
      state.eventId = '';
      state.category = 'todos';
      state.subcategory = 'todos';
      syncUrl();
      updateAll();
    });
    controls.appendChild(clearBtn);

    banner.appendChild(info);
    banner.appendChild(controls);
  }

  function renderMasonryGallery() {
    var grid = document.getElementById('masonry-grid');
    var emptyEl = document.getElementById('portfolio-empty');
    var summaryEl = document.getElementById('gallery-results-label');
    if (!grid) return;

    var photos = window.DoisZPortfolio.filterPhotos({
      category: state.eventId ? 'todos' : state.category,
      subcategory: state.eventId ? 'todos' : state.subcategory,
      eventId: state.eventId
    });

    if (summaryEl) {
      if (state.eventId) {
        var ev = window.DoisZPortfolio.getEventById(state.eventId);
        summaryEl.textContent = photos.length + ' fotografias em ' + (ev ? ev.title : 'evento selecionado');
      } else {
        var catObj = getCategoryObject(state.category);
        var labelText = photos.length + ' fotografias';
        if (catObj && catObj.id !== 'todos') {
          labelText += ' em ' + catObj.label;
          if (state.subcategory !== 'todos' && Array.isArray(catObj.subcategories)) {
            var subObj = catObj.subcategories.find(function (s) { return s.id === state.subcategory; });
            if (subObj) labelText += ' — ' + subObj.label;
          }
        }
        summaryEl.textContent = labelText;
      }
    }

    grid.innerHTML = '';

    if (!photos.length) {
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    var colCount = getColumnCount();
    state.lastColumnCount = colCount;

    var columns = [];
    var colHeights = [];
    for (var i = 0; i < colCount; i++) {
      var col = document.createElement('div');
      col.className = 'masonry-col';
      columns.push(col);
      colHeights.push(0);
      grid.appendChild(col);
    }

    photos.forEach(function (photo, index) {
      var media = window.DoisZPortfolio.resolveMedia(photo.media);
      var w = media.thumbWidth || media.width || 3;
      var h = media.thumbHeight || media.height || 2;
      var aspectRatio = w + ' / ' + h;

      var targetColIdx = 0;
      for (var c = 1; c < colCount; c++) {
        if (colHeights[c] < colHeights[targetColIdx]) {
          targetColIdx = c;
        }
      }
      colHeights[targetColIdx] += h / w;

      var locText = photo.location || '';
      var dateText = photo.date ? window.DoisZUI.formatDatePtBr(photo.date) : '';

      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'photo-card';
      card.style.aspectRatio = aspectRatio;
      card.setAttribute('aria-label', 'Ampliar fotografia: ' + locText + (dateText ? ' (' + dateText + ')' : ''));

      card.appendChild(
        window.DoisZUI.createPictureElement(photo, {
          size: 'thumb',
          eager: index < 4
        })
      );

      var overlay = document.createElement('div');
      overlay.className = 'photo-card-overlay';

      var meta = document.createElement('span');
      meta.className = 'photo-card-meta';
      meta.textContent = locText;

      var dateEl = document.createElement('span');
      dateEl.className = 'photo-card-date';
      dateEl.textContent = dateText;

      overlay.appendChild(meta);
      overlay.appendChild(dateEl);
      card.appendChild(overlay);

      card.addEventListener('click', function () {
        if (window.DoisZUI.lightbox) {
          window.DoisZUI.lightbox.open(photos, index, card);
        }
      });

      columns[targetColIdx].appendChild(card);
    });
  }

  function updateAll() {
    renderCategoryFilters();
    renderSubcategoryFilters();
    renderEventsStrip();
    renderActiveEventBanner();
    renderMasonryGallery();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.DoisZPortfolio) return;

    readQueryParams();
    renderStats();
    updateAll();

    var resetEmptyBtn = document.getElementById('reset-filters-btn');
    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener('click', function () {
        state.category = 'todos';
        state.subcategory = 'todos';
        state.eventId = '';
        syncUrl();
        updateAll();
      });
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (getColumnCount() !== state.lastColumnCount) {
          renderMasonryGallery();
        }
      }, 160);
    });
  });
})(window, document);
