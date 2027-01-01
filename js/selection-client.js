(function (window, document) {
  'use strict';

  var config = window.DoisZSelectionConfig || {};
  var code = '';
  var album = null;
  var photos = [];
  var selected = new Set();
  var photoComments = {};
  var currentPreviewPhoto = null;
  var responseForm = document.getElementById('response-form');
  var messageEl = document.getElementById('selection-message');
  var codePanel = document.getElementById('code-panel');
  var albumPanel = document.getElementById('album-panel');
  var selectionStage = document.getElementById('selection-stage');
  var reviewPanel = document.getElementById('review');

  document.getElementById('review-selection').addEventListener('click', function () {
    selectionStage.hidden = true;
    reviewPanel.hidden = false;
    showMessage('', '');
    reviewPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('review-title').focus({ preventScroll: true });
  });

  document.getElementById('back-to-selection').addEventListener('click', function () {
    reviewPanel.hidden = true;
    selectionStage.hidden = false;
    selectionStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('review-selection').focus({ preventScroll: true });
  });

  function showMessage(message, type) {
    messageEl.textContent = message;
    messageEl.className = 'selection-message' + (type ? ' is-' + type : '');
    messageEl.hidden = !message;
  }

  function formatMoney(cents) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
      .format(cents / 100);
  }

  function paymentWhatsAppUrl(message) {
    return 'https://api.whatsapp.com/send?phone=5541995802399&text=' + encodeURIComponent(message);
  }

  function completionWhatsAppMessage() {
    var customerName = document.getElementById('customer-name').value.trim();
    var message = 'Olá! Finalizei a seleção de fotos do álbum "' + album.title + '".';
    if (customerName) message += ' Nome: ' + customerName + '.';
    message += ' Selecionei ' + selected.size
      + (selected.size === 1 ? ' foto' : ' fotos')
      + ' e enviei meus comentários pelo site.';
    return message;
  }

  function apiUrl() {
    return config.supabaseUrl.replace(/\/+$/, '') + '/functions/v1/selection-api';
  }

  function photoLabel(photo) {
    var fileName = typeof photo.originalName === 'string' ? photo.originalName : '';
    var fileNameOnly = fileName.split(/[\\/]/).pop() || '';
    var extensionIndex = fileNameOnly.lastIndexOf('.');
    var nameWithoutExtension = extensionIndex > 0
      ? fileNameOnly.slice(0, extensionIndex)
      : fileNameOnly;
    var numbers = nameWithoutExtension.match(/\d+/g);
    return 'Foto ' + (numbers ? numbers[numbers.length - 1] : photo.order + 1);
  }

  async function request(payload) {
    var response = await fetch(apiUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: config.supabasePublishableKey
      },
      body: JSON.stringify(payload)
    });

    var result;
    try {
      result = await response.json();
    } catch (error) {
      throw new Error('O serviço de seleção retornou uma resposta inválida.');
    }
    if (!result || typeof result !== 'object') {
      throw new Error('O serviço de seleção retornou uma resposta inválida.');
    }
    if (!response.ok) {
      throw new Error(result.error || 'Não foi possível acessar este álbum.');
    }
    return result;
  }

  function getExtraCount() {
    return Math.max(0, selected.size - album.includedPhotos);
  }

  function renderSummary() {
    var extraCount = getExtraCount();
    var extraTotal = extraCount * album.extraPhotoPriceCents;
    document.getElementById('selected-count').textContent = String(selected.size);
    document.getElementById('included-count').textContent =
      Math.min(selected.size, album.includedPhotos) + ' de ' + album.includedPhotos;
    document.getElementById('extra-count').textContent = String(extraCount);
    document.getElementById('extra-total').textContent = formatMoney(extraTotal);
    document.getElementById('review-count').textContent =
      selected.size + (selected.size === 1 ? ' foto selecionada.' : ' fotos selecionadas.');
    document.getElementById('review-extra-label').textContent =
      'Fotos extras: ' + extraCount + ' × ' + formatMoney(album.extraPhotoPriceCents);
    document.getElementById('review-extra-total').textContent = formatMoney(extraTotal);
    renderReviewPhotos();
  }

  function renderReviewPhotos() {
    var review = document.getElementById('review-photos');
    review.replaceChildren();
    var chosen = photos.filter(function (photo) { return selected.has(photo.id); });

    if (!chosen.length) {
      var empty = document.createElement('p');
      empty.className = 'form-hint';
      empty.textContent = 'Ainda não há fotos selecionadas.';
      review.appendChild(empty);
      return;
    }

    chosen.forEach(function (photo) {
      var item = document.createElement('article');
      item.className = 'review-photo';
      var preview = document.createElement('button');
      preview.type = 'button';
      preview.className = 'review-photo-preview';
      preview.setAttribute('aria-label', 'Ampliar ' + photoLabel(photo));
      var image = document.createElement('img');
      image.src = photo.url;
      image.alt = photoLabel(photo);
      image.loading = 'lazy';
      preview.appendChild(image);
      preview.addEventListener('click', function () { openPreview(photo); });
      item.appendChild(preview);
      var details = document.createElement('div');
      details.className = 'review-photo-details';
      var number = document.createElement('strong');
      number.textContent = photoLabel(photo);
      details.appendChild(number);
      var comment = photoComments[photo.id];
      if (comment && comment.trim()) {
        var commentEl = document.createElement('p');
        commentEl.textContent = comment.trim();
        details.appendChild(commentEl);
      }
      item.appendChild(details);
      review.appendChild(item);
    });
  }

  function updateCard(photo, card) {
    var isSelected = selected.has(photo.id);
    card.classList.toggle('is-selected', isSelected);
    var selectButton = card.querySelector('.selection-toggle');
    selectButton.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    selectButton.textContent = isSelected ? 'Selecionada ✓' : 'Selecionar foto';
    card.querySelector('.photo-comment').hidden = !isSelected;
  }

  function togglePhoto(photo) {
    if (selected.has(photo.id)) selected.delete(photo.id);
    else selected.add(photo.id);

    var card = document.querySelector('[data-photo-id="' + photo.id + '"]');
    if (card) updateCard(photo, card);
    renderSummary();
  }

  function updatePreview(photo) {
    var image = document.getElementById('preview-image');
    var button = document.getElementById('preview-select');
    currentPreviewPhoto = photo;
    image.alt = photoLabel(photo);
    image.src = photo.url;
    document.getElementById('preview-photo-comment').value = photoComments[photo.id] || '';
    document.getElementById('preview-caption').textContent = photoLabel(photo);
    var isSelected = selected.has(photo.id);
    button.textContent = isSelected ? 'Selecionada ✓' : 'Selecionar foto';
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    document.getElementById('preview-previous').disabled = photos.length < 2;
    document.getElementById('preview-next').disabled = photos.length < 2;
  }

  function openPreview(photo) {
    var dialog = document.getElementById('photo-preview');
    updatePreview(photo);
    if (!dialog.open) dialog.showModal();
  }

  function movePreview(direction) {
    if (!currentPreviewPhoto || photos.length < 2) return;
    var currentIndex = photos.findIndex(function (photo) {
      return photo.id === currentPreviewPhoto.id;
    });
    if (currentIndex < 0) return;
    var nextIndex = (currentIndex + direction + photos.length) % photos.length;
    updatePreview(photos[nextIndex]);
  }

  document.getElementById('preview-previous').addEventListener('click', function () {
    movePreview(-1);
  });
  document.getElementById('preview-next').addEventListener('click', function () {
    movePreview(1);
  });
  document.getElementById('photo-preview').addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      movePreview(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      movePreview(1);
    }
  });

  document.getElementById('preview-select').addEventListener('click', function () {
    if (!currentPreviewPhoto) return;
    togglePhoto(currentPreviewPhoto);
    updatePreview(currentPreviewPhoto);
  });

  document.getElementById('preview-photo-comment').addEventListener('input', function (event) {
    if (!currentPreviewPhoto) return;
    var comment = event.target.value;
    photoComments[currentPreviewPhoto.id] = comment;
    var card = document.querySelector('[data-photo-id="' + currentPreviewPhoto.id + '"]');
    var cardComment = card && card.querySelector('.photo-comment textarea');
    if (cardComment) cardComment.value = comment;
    renderReviewPhotos();
  });

  document.querySelectorAll('input[name="selection-payment-method"]').forEach(function (input) {
    input.addEventListener('change', function () {
      var isPix = input.value === 'pix';
      document.getElementById('selection-pix-details').hidden = !isPix;
      document.getElementById('selection-contact-details').hidden = isPix;

      var amount = document.getElementById('selection-payment-amount').textContent;
      if (isPix) {
        requestAnimationFrame(function () {
          document.getElementById('selection-pix-qr').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        });
      }
      var albumTitle = album ? ' "' + album.title + '"' : '';
      var message = isPix
        ? 'Olá! Fiz o pagamento via Pix de ' + amount + ' referente à seleção do álbum' + albumTitle + '. Segue o comprovante.'
        : 'Olá! Quero combinar o pagamento em '
          + (input.value === 'cash' ? 'dinheiro' : 'cartão')
          + ' de ' + amount + ' referente à seleção do álbum' + albumTitle + '.';
      var url = paymentWhatsAppUrl(message);
      document.getElementById('selection-pix-whatsapp').href = url;
      document.getElementById('selection-contact-whatsapp').href = url;
    });
  });

  ['selection-pix-whatsapp', 'selection-contact-whatsapp'].forEach(function (id) {
    document.getElementById(id).addEventListener('click', function () {
      window.setTimeout(function () {
        window.location.assign(new URL('../', window.location.href).toString());
      }, 100);
    });
  });

  function renderPhotos() {
    var grid = document.getElementById('photo-grid');
    grid.replaceChildren();

    photos.forEach(function (photo) {
      var card = document.createElement('article');
      card.className = 'selection-photo-card';
      card.dataset.photoId = photo.id;

      var preview = document.createElement('button');
      preview.type = 'button';
      preview.className = 'selection-photo-preview';
      preview.setAttribute('aria-label', 'Ampliar ' + photoLabel(photo));
      var image = document.createElement('img');
      image.src = photo.url;
      image.alt = photoLabel(photo);
      image.loading = 'lazy';
      preview.appendChild(image);
      preview.addEventListener('click', function () { openPreview(photo); });
      card.appendChild(preview);

      var content = document.createElement('div');
      content.className = 'selection-photo-content';
      var caption = document.createElement('span');
      caption.className = 'selection-photo-number';
      caption.textContent = photoLabel(photo);
      content.appendChild(caption);

      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'btn btn-outline btn-sm selection-toggle';
      toggle.addEventListener('click', function () { togglePhoto(photo); });
      content.appendChild(toggle);

      var commentLabel = document.createElement('label');
      commentLabel.className = 'photo-comment';
      commentLabel.textContent = 'Comentário desta foto';
      var commentInput = document.createElement('textarea');
      commentInput.rows = 2;
      commentInput.maxLength = 1000;
      commentInput.placeholder = 'Ex.: prefiro esta em preto e branco.';
      commentInput.value = photoComments[photo.id] || '';
      commentInput.addEventListener('input', function () {
        photoComments[photo.id] = commentInput.value;
        renderReviewPhotos();
      });
      commentLabel.appendChild(commentInput);
      content.appendChild(commentLabel);
      card.appendChild(content);
      grid.appendChild(card);
      updateCard(photo, card);
    });

    renderSummary();
  }

  function showSubmission(response) {
    var notice = document.getElementById('submitted-notice');
    if (!response) {
      notice.hidden = true;
      notice.textContent = '';
      return;
    }
    var submittedAt = response.submitted_at
      ? ' Enviada em ' + new Date(response.submitted_at).toLocaleString('pt-BR') + '.'
      : '';
    notice.textContent = 'Esta seleção já foi enviada ao estúdio.' + submittedAt
      + ' Valor registrado das fotos extras: ' + formatMoney(response.extra_total_cents) + '.'
      + ' Você pode ajustá-la e enviar novamente.';
    notice.hidden = false;
  }

  async function loadAlbum(accessCode) {
    code = accessCode.trim().toUpperCase();
    if (!config.supabaseUrl || !config.supabasePublishableKey) {
      showMessage('Este álbum ainda não está conectado ao serviço de seleção. Entre em contato com o estúdio.', 'error');
      return;
    }
    var codePattern = /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
    if (!codePattern.test(code)) {
      showMessage('Confira o código de acesso e tente novamente.', 'error');
      return;
    }
    showMessage('Abrindo seu álbum…', '');

    try {
      var result = await request({ action: 'get', code: code });
      album = result.album;
      photos = result.photos;
      selected = new Set((result.response && result.response.selected_photo_ids) || []);
      photoComments = Object.assign({}, (result.response && result.response.photo_comments) || {});
      document.getElementById('album-title').textContent = album.title;
      document.getElementById('customer-name').value =
        (result.response && result.response.customer_name) || '';
      document.getElementById('final-comment').value =
        (result.response && result.response.final_comment) || '';
      codePanel.hidden = true;
      albumPanel.hidden = false;
      showMessage('', '');
      showSubmission(result.response);
      renderPhotos();
    } catch (error) {
      albumPanel.hidden = true;
      codePanel.hidden = false;
      showMessage(error.message || 'Não foi possível carregar o álbum.', 'error');
    }
  }

  document.getElementById('code-form').addEventListener('submit', function (event) {
    event.preventDefault();
    var accessCode = document.getElementById('access-code').value;
    var url = new URL(window.location.href);
    url.searchParams.set('code', accessCode.trim().toUpperCase());
    window.history.replaceState({}, '', url.toString());
    loadAlbum(accessCode);
  });

  responseForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!selected.size) {
      showMessage('Selecione ao menos uma foto antes de enviar.', 'error');
      document.getElementById('photo-grid').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    var button = document.getElementById('submit-selection');
    button.disabled = true;
    button.textContent = 'Enviando seleção…';
    showMessage('', '');

    var comments = {};
    selected.forEach(function (photoId) {
      if (photoComments[photoId] && photoComments[photoId].trim()) {
        comments[photoId] = photoComments[photoId];
      }
    });

    try {
      var result = await request({
        action: 'submit',
        code: code,
        customerName: document.getElementById('customer-name').value,
        selectedPhotoIds: Array.from(selected),
        photoComments: comments,
        finalComment: document.getElementById('final-comment').value
      });
      var completionWhatsApp = document.getElementById('selection-completion-whatsapp');
      completionWhatsApp.href = paymentWhatsAppUrl(completionWhatsAppMessage());
      completionWhatsApp.hidden = getExtraCount() > 0;
      var notice = document.getElementById('submitted-notice');
      notice.hidden = true;
      notice.textContent = '';
      var paymentSection = document.getElementById('selection-payment');
      var paymentOptions = document.querySelectorAll('input[name="selection-payment-method"]');
      paymentOptions.forEach(function (option) { option.checked = false; });
      document.getElementById('selection-pix-details').hidden = true;
      document.getElementById('selection-contact-details').hidden = true;
      paymentSection.hidden = result.extraTotalCents <= 0;
      document.getElementById('selection-confirmation-actions').hidden = !paymentSection.hidden;
      if (!paymentSection.hidden) {
        var formattedAmount = formatMoney(result.extraTotalCents);
        document.getElementById('selection-payment-amount').textContent = formattedAmount;
        document.getElementById('selection-pix-amount').textContent = formattedAmount;
      }
      document.getElementById('selection-confirmation').showModal();
    } catch (error) {
      showMessage(error.message || 'Não foi possível enviar a seleção. Tente novamente.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = 'Enviar seleção ao estúdio';
    }
  });

  var params = new URLSearchParams(window.location.search);
  var initialCode = params.get('code') || '';
  document.getElementById('access-code').value = initialCode;
  if (!config.supabaseUrl || !config.supabasePublishableKey) {
    showMessage('Este álbum ainda não está conectado ao serviço de seleção. Entre em contato com o estúdio.', 'error');
  } else if (initialCode) {
    loadAlbum(initialCode);
  }
})(window, document);
