/* ==========================================================================
   MKM TRADING COMPANY — DATA LOADER
   All website content lives in /data/content.json and is edited from /admin.
   This file loads it and hands it to main.js as window.MKM.
   ========================================================================== */
(function () {
  'use strict';

  var script = document.currentScript || document.querySelector('script[src$="assets/js/site.js"]');
  var base = script ? script.src.replace(/assets\/js\/site\.js.*$/, '') : '';

  window.MKM_ROOT = base;
  window.MKM = { data: null, ready: false };

  window.MKM_READY = fetch(base + 'data/content.json', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('content.json — HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      window.MKM.data = data;
      window.MKM.ready = true;
      return data;
    })
    .catch(function (err) {
      console.error('[MKM] Could not load data/content.json.', err);
      return null;
    });
})();
