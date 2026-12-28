/* Independent startup guard: keep a visible recovery screen even if the ES module graph fails. */
(function () {
  'use strict';
  var panel = document.getElementById('startupPanel');
  var message = document.getElementById('startupMessage');
  var recover = document.getElementById('startupRecover');
  if (!panel || !message || !recover) return;

  recover.hidden = false;
  function showFailure(error) {
    if (!panel.isConnected) return;
    if (error) console.error('LIVING WORLD NEXT startup failed', error);
    var kind = error && typeof error.name === 'string' ? ' (' + error.name + ')' : '';
    message.textContent = 'Не удалось запустить приложение' + kind + '. Обнови файлы приложения. Миры, история и вход не удаляются.';
  }

  recover.addEventListener('click', async function () {
    recover.disabled = true;
    message.textContent = 'Обновляю только публичные файлы приложения…';
    try {
      if ('serviceWorker' in navigator) {
        try {
          var registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.filter(function (registration) {
            var worker = registration.active || registration.waiting || registration.installing;
            return registration.scope === new URL('/', location.origin).href &&
              worker && new URL(worker.scriptURL).pathname === '/sw.js';
          }).map(function (registration) { return registration.unregister(); }));
        } catch (error) { console.warn('Could not unregister application shell', error); }
      }
      if ('caches' in window) {
        try {
          var keys = await caches.keys();
          await Promise.all(keys.filter(function (key) {
            return key.indexOf('living-world-next-shell-') === 0;
          }).map(function (key) { return caches.delete(key); }));
        } catch (error) { console.warn('Could not refresh application shell', error); }
      }
    } finally {
      // Preserve direct scene links and OAuth return parameters. Never clear localStorage or IndexedDB.
      var url = new URL(location.href);
      url.searchParams.set('lw_reload', String(Date.now()));
      location.replace(url.href);
    }
  });

  var timer = setTimeout(function () { showFailure(); }, 15000);
  import('/app.js?v=20261229-startup').then(function () {
    clearTimeout(timer);
    // openLanding renders synchronously before its first network await; allow OAuth redirects.
    setTimeout(function () { if (panel.isConnected) showFailure(); }, 3000);
  }).catch(function (error) {
    clearTimeout(timer);
    showFailure(error);
  });
})();
