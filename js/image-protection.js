(function (document) {
  'use strict';

  var style = document.createElement('style');
  style.textContent =
    'img { user-select: none; -webkit-user-select: none; -webkit-user-drag: none; -webkit-touch-callout: none; }';
  document.head.appendChild(style);

  document.addEventListener('contextmenu', function (event) {
    if (event.target && event.target.closest && event.target.closest('img, picture')) {
      event.preventDefault();
    }
  }, true);

  document.addEventListener('dragstart', function (event) {
    if (event.target && event.target.closest && event.target.closest('img, picture')) {
      event.preventDefault();
    }
  }, true);

  document.addEventListener('keydown', function (event) {
    var key = (event.key || '').toLowerCase();
    if ((event.ctrlKey || event.metaKey) && (key === 's' || key === 'p' || key === 'u')) {
      event.preventDefault();
    }
  });
})(document);
