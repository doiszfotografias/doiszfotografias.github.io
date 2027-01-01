(function (window, document) {
  'use strict';

  var config = window.DoisZSelectionConfig || {};
  var client = null;
  var albums = [];
  var activeAlbum = null;
  var photos = [];
  var albumLoadGeneration = 0;

  var loginPanel = document.getElementById('login-panel');
  var adminPanel = document.getElementById('admin-panel');
  var messageEl = document.getElementById('admin-message');
  var albumOverview = document.getElementById('album-overview');
  var albumManagement = document.getElementById('album-management');

  function showMessage(message, type) {
    messageEl.textContent = message;
    messageEl.className = 'selection-message' + (type ? ' is-' + type : '');
    messageEl.hidden = !message;
  }

  function getErrorMessage(error) {
    return error && error.message ? error.message : 'Ocorreu um erro. Tente novamente.';
  }

  function parseMoney(value) {
    var digits = value.replace(/\D/g, '');
    if (!digits) return null;
    var cents = Number(digits);
    return Number.isSafeInteger(cents) ? cents : null;
  }

  function formatMoneyInput(cents) {
    return new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(cents / 100);
  }

  function updateMoneyInput(input) {
    var digits = input.value.replace(/\D/g, '');
    var cents = Number(digits || 0);
    if (!Number.isSafeInteger(cents)) {
      input.setCustomValidity('O valor informado é muito alto.');
      return;
    }

    input.setCustomValidity('');
    input.value = formatMoneyInput(cents);
    input.setSelectionRange(input.value.length, input.value.length);
  }

  function formatMoney(cents) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
      .format(cents / 100);
  }

  function photoLabel(photo) {
    var fileName = typeof photo.original_name === 'string' ? photo.original_name : '';
    var fileNameOnly = fileName.split(/[\\/]/).pop() || '';
    var extensionIndex = fileNameOnly.lastIndexOf('.');
    var nameWithoutExtension = extensionIndex > 0
      ? fileNameOnly.slice(0, extensionIndex)
      : fileNameOnly;
    var numbers = nameWithoutExtension.match(/\d+/g);
    return 'Foto ' + (numbers ? numbers[numbers.length - 1] : photo.display_order + 1);
  }

  function createAccessCode() {
    var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var bytes = new Uint8Array(12);
    window.crypto.getRandomValues(bytes);
    var code = Array.from(bytes, function (byte) {
      return alphabet[byte & 31];
    }).join('');
    return code.slice(0, 4) + '-' + code.slice(4, 8) + '-' + code.slice(8);
  }

  ['new-extra-price', 'edit-extra-price'].forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('input', function () { updateMoneyInput(input); });
    updateMoneyInput(input);
  });

  function getShareUrl(album) {
    var url = new URL('../', window.location.href);
    url.searchParams.set('code', album.access_code);
    return url.toString();
  }

  function addText(parent, tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  async function loadAlbums(preferredId) {
    var result = await client
      .from('selection_albums')
      .select('id, title, access_code, included_photos, extra_photo_price_cents, is_published, created_at')
      .order('created_at', { ascending: false });

    if (result.error) throw result.error;
    albums = result.data || [];
    renderAlbums();

    if (preferredId && albums.some(function (album) { return album.id === preferredId; })) {
      await selectAlbum(preferredId);
    }
  }

  function renderAlbums() {
    var list = document.getElementById('album-list');
    list.replaceChildren();

    if (!albums.length) {
      addText(list, 'p', 'form-hint', 'Nenhum álbum criado ainda.');
      return;
    }

    albums.forEach(function (album) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'album-list-item' + (activeAlbum && activeAlbum.id === album.id ? ' is-active' : '');
      addText(button, 'strong', '', album.title);
      addText(
        button,
        'span',
        'album-list-meta',
        (album.is_published ? 'Publicado' : 'Rascunho') + ' · Código ' + album.access_code
      );
      button.addEventListener('click', function () {
        selectAlbum(album.id).catch(function (error) {
          showMessage(getErrorMessage(error), 'error');
        });
      });
      list.appendChild(button);
    });
  }

  async function selectAlbum(albumId) {
    var album = albums.find(function (item) { return item.id === albumId; });
    if (!album) return;
    var generation = ++albumLoadGeneration;
    activeAlbum = album;
    renderAlbums();
    showMessage('', '');
    albumOverview.hidden = true;
    albumManagement.hidden = false;
    document.getElementById('manage-album-title').textContent = album.title;
    document.getElementById('edit-album-title').value = album.title;
    document.getElementById('edit-included-photos').value = album.included_photos;
    document.getElementById('edit-extra-price').value = formatMoneyInput(album.extra_photo_price_cents);
    document.getElementById('toggle-publish').textContent =
      album.is_published ? 'Despublicar álbum' : 'Publicar álbum';
    document.getElementById('share-panel').hidden = !album.is_published;

    if (album.is_published) {
      document.getElementById('share-url').textContent = getShareUrl(album);
    }

    var [photoResult, responseResult] = await Promise.all([
      client
        .from('selection_photos')
        .select('id, object_path, original_name, display_order, created_at')
        .eq('album_id', album.id)
        .order('display_order')
        .order('created_at'),
      client
        .from('selection_responses')
        .select('customer_name, selected_photo_ids, photo_comments, final_comment, extra_photos, extra_total_cents, submitted_at')
        .eq('album_id', album.id)
        .maybeSingle()
    ]);

    if (photoResult.error) throw photoResult.error;
    if (responseResult.error) throw responseResult.error;
    if (generation !== albumLoadGeneration) return;
    photos = photoResult.data || [];
    await renderAdminPhotos(album.id, photos.slice(), generation);
    if (generation !== albumLoadGeneration) return;
    await renderResponse(responseResult.data);
  }

  async function renderAdminPhotos(albumId, albumPhotos, generation) {
    var grid = document.getElementById('admin-photo-grid');
    grid.replaceChildren();

    if (!albumPhotos.length) {
      addText(grid, 'p', 'form-hint', 'Adicione as fotos deste álbum antes de publicá-lo.');
      return;
    }

    var signed = await client.storage
      .from('selection-photos')
      .createSignedUrls(albumPhotos.map(function (photo) { return photo.object_path; }), 3600);
    if (signed.error) throw signed.error;
    if (!signed.data || signed.data.length !== albumPhotos.length) {
      throw new Error('Não foi possível gerar as prévias das fotos do álbum.');
    }
    if (generation !== albumLoadGeneration || !activeAlbum || activeAlbum.id !== albumId) return;

    photos = albumPhotos;
    albumPhotos.forEach(function (photo, index) {
      var signedPhoto = signed.data[index];
      if (!signedPhoto || !signedPhoto.signedUrl) {
        throw new Error('Não foi possível gerar a prévia da foto ' + (index + 1) + '.');
      }
      var card = document.createElement('article');
      card.className = 'admin-photo-card';
      var image = document.createElement('img');
      image.src = signedPhoto.signedUrl;
      image.alt = 'Foto do álbum';
      image.loading = 'lazy';
      card.appendChild(image);

      var removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'btn btn-outline btn-sm';
      removeButton.textContent = 'Remover foto';
      removeButton.addEventListener('click', function (selectedPhoto) {
        return function () {
          removePhoto(selectedPhoto).catch(function (error) {
            showMessage(getErrorMessage(error), 'error');
          });
        };
      }(photo));
      card.appendChild(removeButton);
      grid.appendChild(card);
    });
  }

  async function renderResponse(response) {
    var container = document.getElementById('response-details');
    container.replaceChildren();
    if (!response) {
      addText(container, 'p', 'form-hint', 'Nenhuma seleção foi enviada para este álbum.');
      return;
    }

    var selectedIds = response.selected_photo_ids || [];
    var selectedComments = response.photo_comments || {};
    var extraCount = response.extra_photos;
    addText(
      container,
      'p',
      'response-summary',
      (response.customer_name || 'Cliente sem nome informado')
        + ' · ' + selectedIds.length + ' fotos · '
        + extraCount + ' extras · ' + formatMoney(response.extra_total_cents)
    );
    addText(
      container,
      'p',
      'form-hint',
      'Enviada em ' + new Date(response.submitted_at).toLocaleString('pt-BR')
    );

    selectedIds.forEach(function (photoId) {
      var photo = photos.find(function (item) { return item.id === photoId; });
      var row = document.createElement('div');
      row.className = 'response-comment';
      row.textContent = photo
        ? photoLabel(photo) + ': '
          + (selectedComments[photoId] || 'sem comentário individual')
        : 'Foto removida do álbum: ' + (selectedComments[photoId] || 'sem comentário individual');
      container.appendChild(row);
    });
    if (response.final_comment) {
      addText(container, 'p', 'response-final-comment', 'Comentário geral: ' + response.final_comment);
    }
  }

  async function listStorageFiles(prefix) {
    var filePaths = [];
    var offset = 0;
    var pageSize = 1000;
    var bucket = client.storage.from('selection-photos');

    while (true) {
      var result = await bucket.list(prefix, { limit: pageSize, offset: offset });
      if (result.error) throw result.error;
      if (!Array.isArray(result.data)) {
        throw new Error('O Supabase retornou uma lista de arquivos inválida.');
      }

      var folders = [];
      result.data.forEach(function (entry) {
        var path = prefix ? prefix + '/' + entry.name : entry.name;
        if (entry.id) filePaths.push(path);
        else if (entry.name) folders.push(path);
      });

      for (var folder of folders) {
        var nestedFiles = await listStorageFiles(folder);
        filePaths = filePaths.concat(nestedFiles);
      }

      if (result.data.length < pageSize) break;
      offset += pageSize;
    }

    return filePaths;
  }

  async function removeStorageFiles(filePaths) {
    var bucket = client.storage.from('selection-photos');
    var batchSize = 100;
    for (var offset = 0; offset < filePaths.length; offset += batchSize) {
      var batch = filePaths.slice(offset, offset + batchSize);
      var result = await bucket.remove(batch);
      if (result.error) throw result.error;
    }
  }

  async function deleteAlbum(album) {
    var button = document.getElementById('delete-album');
    var confirmed = window.confirm(
      'Excluir permanentemente o álbum "' + album.title + '" e todas as fotos enviadas ao Supabase? '
      + 'A seleção e os comentários recebidos também serão apagados. Esta ação não pode ser desfeita.'
    );
    if (!confirmed) return;

    button.disabled = true;
    button.textContent = 'Excluindo álbum…';
    showMessage('Localizando as fotos do álbum…', '');

    try {
      var filePaths = await listStorageFiles(album.id);
      await removeStorageFiles(filePaths);

      showMessage('Fotos apagadas. Removendo o álbum e os dados da seleção…', '');
      var result = await client
        .from('selection_albums')
        .delete()
        .eq('id', album.id)
        .select('id')
        .maybeSingle();
      if (result.error) throw result.error;
      if (!result.data) {
        throw new Error('O álbum não foi encontrado ou sua conta não tem permissão para excluí-lo.');
      }

      albums = albums.filter(function (item) { return item.id !== album.id; });
      if (activeAlbum && activeAlbum.id === album.id) {
        albumLoadGeneration += 1;
        activeAlbum = null;
        photos = [];
        albumOverview.hidden = false;
        albumManagement.hidden = true;
      }
      renderAlbums();
      showMessage(
        'Álbum excluído. ' + filePaths.length
          + (filePaths.length === 1 ? ' foto foi apagada do Supabase Storage.' : ' fotos foram apagadas do Supabase Storage.'),
        'success'
      );
    } catch (error) {
      showMessage(
        'Não foi possível concluir a exclusão. O álbum permanece no banco, mas parte ou todas as fotos '
        + 'podem já ter sido apagadas. Confira o estado do álbum e tente novamente. Detalhe: '
        + getErrorMessage(error),
        'error'
      );
    } finally {
      button.disabled = false;
      button.textContent = 'Excluir álbum e fotos';
    }
  }

  async function removePhoto(photo) {
    if (!window.confirm('Remover esta foto do álbum?')) return;
    var albumId = activeAlbum.id;
    showMessage('Removendo foto…', '');

    var storageResult = await client.storage
      .from('selection-photos')
      .remove([photo.object_path]);
    if (storageResult.error) throw storageResult.error;

    var deleteResult = await client
      .from('selection_photos')
      .delete()
      .eq('id', photo.id)
      .eq('album_id', albumId)
      .select('id')
      .maybeSingle();
    if (deleteResult.error) {
      throw new Error('O arquivo foi apagado do Storage, mas o registro não foi removido: '
        + deleteResult.error.message);
    }
    if (!deleteResult.data) {
      throw new Error('O arquivo foi apagado do Storage, mas o registro não foi encontrado.');
    }
    await selectAlbum(albumId);
    showMessage('Foto removida do álbum e apagada do Supabase Storage.', 'success');
  }

  async function renderApp(user) {
    loginPanel.hidden = true;
    adminPanel.hidden = false;
    albumOverview.hidden = false;
    albumManagement.hidden = true;
    document.getElementById('admin-email').textContent = user.email || '';
    await loadAlbums(activeAlbum && activeAlbum.id);
  }

  function init() {
    document.getElementById('back-to-albums').addEventListener('click', function () {
      albumManagement.hidden = true;
      albumOverview.hidden = false;
      showMessage('', '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('login-form').addEventListener('submit', function (event) {
      event.preventDefault();
    });
    if (!config.supabaseUrl || !config.supabasePublishableKey) {
      showMessage('Configure a URL do projeto e a chave publicável no arquivo js/selection-config.js para ativar a gestão.', 'error');
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      showMessage('A biblioteca do Supabase não carregou. Atualize a página e tente novamente.', 'error');
      return;
    }

    client = window.supabase.createClient(config.supabaseUrl, config.supabasePublishableKey);

    document.getElementById('login-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      var button = document.getElementById('login-button');
      button.disabled = true;
      showMessage('', '');
      try {
        var result = await client.auth.signInWithPassword({
          email: document.getElementById('login-email').value.trim(),
          password: document.getElementById('login-password').value
        });
        if (result.error) throw result.error;
        await renderApp(result.data.user);
      } catch (error) {
        showMessage(getErrorMessage(error), 'error');
      } finally {
        button.disabled = false;
      }
    });

    document.getElementById('logout-button').addEventListener('click', async function () {
      try {
        var result = await client.auth.signOut();
        if (result.error) throw result.error;
        loginPanel.hidden = false;
        adminPanel.hidden = true;
        albumOverview.hidden = false;
        albumManagement.hidden = true;
        activeAlbum = null;
        showMessage('Sessão encerrada.', 'success');
      } catch (error) {
        showMessage(getErrorMessage(error), 'error');
      }
    });

    document.getElementById('create-album-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      var title = document.getElementById('new-album-title').value.trim();
      var includedPhotos = Number(document.getElementById('new-included-photos').value);
      var extraPriceCents = parseMoney(document.getElementById('new-extra-price').value);
      if (!title || !Number.isInteger(includedPhotos) || includedPhotos < 0 || extraPriceCents === null) {
        showMessage('Confira o nome, a quantidade incluída e o preço por foto extra.', 'error');
        return;
      }

      try {
        var userResult = await client.auth.getUser();
        if (userResult.error || !userResult.data.user) {
          throw userResult.error || new Error('Não foi possível validar a sessão do estúdio.');
        }
        var result = await client
          .from('selection_albums')
          .insert({
            owner_id: userResult.data.user.id,
            title: title,
            access_code: createAccessCode(),
            included_photos: includedPhotos,
            extra_photo_price_cents: extraPriceCents
          })
          .select('id')
          .single();

        if (result.error) throw result.error;
        document.getElementById('create-album-form').reset();
        document.getElementById('new-included-photos').value = 20;
        document.getElementById('new-extra-price').value = formatMoneyInput(0);
        showMessage('Álbum criado como rascunho. Adicione as fotos e publique quando estiver pronto.', 'success');
        await loadAlbums(result.data.id);
      } catch (error) {
        showMessage(getErrorMessage(error), 'error');
      }
    });

    document.getElementById('settings-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      if (!activeAlbum) return;
      var title = document.getElementById('edit-album-title').value.trim();
      var includedPhotos = Number(document.getElementById('edit-included-photos').value);
      var extraPriceCents = parseMoney(document.getElementById('edit-extra-price').value);
      if (!title || !Number.isInteger(includedPhotos) || includedPhotos < 0 || extraPriceCents === null) {
        showMessage('Confira o nome, a quantidade incluída e o preço por foto extra.', 'error');
        return;
      }

      try {
        var result = await client
          .from('selection_albums')
          .update({
            title: title,
            included_photos: includedPhotos,
            extra_photo_price_cents: extraPriceCents
          })
          .eq('id', activeAlbum.id)
          .select('id')
          .single();

        if (result.error) throw result.error;
        showMessage('Configurações salvas.', 'success');
        await loadAlbums(activeAlbum.id);
      } catch (error) {
        showMessage(getErrorMessage(error), 'error');
      }
    });

    document.getElementById('toggle-publish').addEventListener('click', async function () {
      if (!activeAlbum) return;
      if (!activeAlbum.is_published && !photos.length) {
        showMessage('Adicione ao menos uma foto antes de publicar o álbum.', 'error');
        return;
      }

      try {
        var result = await client
          .from('selection_albums')
          .update({ is_published: !activeAlbum.is_published })
          .eq('id', activeAlbum.id)
          .select('id')
          .single();
        if (result.error) throw result.error;
        showMessage(activeAlbum.is_published ? 'Álbum despublicado.' : 'Álbum publicado. O link de acesso está disponível abaixo.', 'success');
        await loadAlbums(activeAlbum.id);
      } catch (error) {
        showMessage(getErrorMessage(error), 'error');
      }
    });

    document.getElementById('delete-album').addEventListener('click', function () {
      if (!activeAlbum) return;
      deleteAlbum(activeAlbum).catch(function (error) {
        showMessage(getErrorMessage(error), 'error');
      });
    });

    document.getElementById('copy-link').addEventListener('click', async function () {
      if (!activeAlbum) return;
      try {
        await navigator.clipboard.writeText(getShareUrl(activeAlbum));
        showMessage('Link do álbum copiado.', 'success');
      } catch (error) {
        showMessage('Não foi possível copiar o link. Copie o endereço exibido manualmente.', 'error');
      }
    });

    document.getElementById('photo-upload').addEventListener('change', async function (event) {
      if (!activeAlbum) return;
      var files = Array.from(event.target.files || []);
      event.target.value = '';
      if (!files.length) return;

      var progress = document.getElementById('upload-progress');
      var uploadAlbum = activeAlbum;
      var nextDisplayOrder = photos.reduce(function (maximum, photo) {
        return Math.max(maximum, photo.display_order);
      }, -1) + 1;
      var completed = 0;
      try {
        for (var file of files) {
          if (!file.type.startsWith('image/')) {
            throw new Error(file.name + ' não é um arquivo de imagem.');
          }
          progress.textContent = 'Enviando ' + (completed + 1) + ' de ' + files.length + '…';
          var extensionMatch = file.name.match(/\.([a-z0-9]{1,8})$/i);
          var extension = extensionMatch ? extensionMatch[1].toLowerCase() : 'jpg';
          var objectPath = uploadAlbum.id + '/' + window.crypto.randomUUID() + '.' + extension;
          var upload = await client.storage
            .from('selection-photos')
            .upload(objectPath, file, { contentType: file.type, upsert: false });
          if (upload.error) throw upload.error;

          var inserted = await client
            .from('selection_photos')
            .insert({
              album_id: uploadAlbum.id,
              object_path: objectPath,
              original_name: file.name,
              display_order: nextDisplayOrder + completed
            });
          if (inserted.error) {
            var cleanup = await client.storage.from('selection-photos').remove([objectPath]);
            if (cleanup.error) {
              throw new Error(inserted.error.message + ' O arquivo enviado também não pôde ser removido: '
                + cleanup.error.message);
            }
            throw inserted.error;
          }
          completed += 1;
        }
        progress.textContent = completed + (completed === 1 ? ' foto adicionada.' : ' fotos adicionadas.');
        await selectAlbum(uploadAlbum.id);
      } catch (error) {
        progress.textContent = '';
        var errorMessage = getErrorMessage(error);
        try {
          await selectAlbum(uploadAlbum.id);
        } catch (refreshError) {
          errorMessage += ' Também não foi possível atualizar a galeria: '
            + getErrorMessage(refreshError);
        }
        showMessage(errorMessage, 'error');
      }
    });

    client.auth.getSession().then(function (result) {
      if (result.error) {
        showMessage(getErrorMessage(result.error), 'error');
        return;
      }
      if (result.data.session) {
        renderApp(result.data.session.user).catch(function (error) {
          showMessage(getErrorMessage(error), 'error');
        });
      }
    }).catch(function (error) {
      showMessage(getErrorMessage(error), 'error');
    });
  }

  init();
})(window, document);
