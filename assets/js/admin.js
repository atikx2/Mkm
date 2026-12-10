/* ==========================================================================
   MKM TRADING COMPANY — ADMIN PANEL
   Edits data/content.json and commits it back to GitHub, so GitHub Pages
   republishes the live site. No server, no database, no build step.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- utils */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.from((c || document).querySelectorAll(s)); };

  var esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var ICON = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 17-5-5-9 8"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 9 5-5 5 5M12 4v12"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.9 6 6.1.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3L7.5 14.3 3 9.9 9.1 9 12 3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23z"/></svg>'
  };

  /* --------------------------------------------------------------- state */
  var MENU = [
    { id: 'dashboard', label: 'Dashboard', icon: ICON.grid, title: 'Dashboard', sub: 'Overview of your website content' },
    { id: 'products', label: 'Products', icon: ICON.box, title: 'Products', sub: 'Add, edit and feature products', badge: 'products' },
    { id: 'categories', label: 'Categories', icon: ICON.layers, title: 'Categories', sub: 'Product groups shown on the website', badge: 'categories' },
    { id: 'branding', label: 'Branding & logo', icon: ICON.image, title: 'Branding & logo', sub: 'Logo, favicon and hero artwork' },
    { id: 'contact', label: 'Contact & WhatsApp', icon: ICON.phone, title: 'Contact & WhatsApp', sub: 'Number, phone, e-mail and address' },
    { id: 'home', label: 'Home page', icon: ICON.layout, title: 'Home page', sub: 'Hero headline, buttons and statistics' },
    { id: 'seo', label: 'SEO & sharing', icon: ICON.search, title: 'SEO', sub: 'Titles, descriptions and analytics' },
    { id: 'backup', label: 'Backup', icon: ICON.save, title: 'Backup & data', sub: 'Export, import or reset content' }
  ];

  var state = {
    token: '',
    repo: 'atikx2/Mkm',
    branch: 'arena/4e851a10-mkm',
    path: 'data/content.json',
    content: null,
    sha: null,
    dirty: false,
    demo: false,
    view: 'dashboard',
    lastPublished: null,
    filter: { q: '', cat: 'all' }
  };

  var SKEY = 'mkm-admin-settings';
  var DKEY = 'mkm-admin-draft';
  var TKEY = 'mkm-admin-token';
  var LKEY = 'mkm-admin-log';

  /* ------------------------------------------------------------ storage */
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function remove(key) {
    try { localStorage.removeItem(key); } catch (e) { /* noop */ }
  }
  /* sessionStorage throws on opaque origins (file://) — guard it */
  function ssGet(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } }
  function ssSet(key, value) { try { sessionStorage.setItem(key, value); } catch (e) { /* noop */ } }
  function ssRemove(key) { try { sessionStorage.removeItem(key); } catch (e) { /* noop */ } }

  function logActivity(text) {
    var list = read(LKEY) || [];
    list.unshift({ text: text, at: new Date().toISOString() });
    store(LKEY, list.slice(0, 8));
  }

  function saveDraft() {
    store(DKEY, { content: state.content, dirty: state.dirty, repo: state.repo, branch: state.branch, savedAt: Date.now() });
  }

  /* --------------------------------------------------------- misc utils */
  function b64encode(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function b64decode(b64) {
    var bin = atob(String(b64).replace(/\s/g, ''));
    var bytes = Uint8Array.from(bin, function (c) { return c.charCodeAt(0); });
    return new TextDecoder().decode(bytes);
  }
  function slugify(str) {
    return String(str || '').toLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
  }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function getPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      if (acc == null) return undefined;
      return acc[key];
    }, obj);
  }
  function setPath(obj, path, value) {
    var keys = path.split('.');
    var last = keys.pop();
    var target = keys.reduce(function (acc, key) {
      if (acc[key] == null) acc[key] = /^\d+$/.test(key) ? [] : {};
      return acc[key];
    }, obj);
    target[last] = value;
  }
  function formatDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return iso; }
  }

  function toast(message, kind) {
    var host = $('#toasts');
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.innerHTML = '<div>' + (kind === 'ok' ? ICON.check : kind === 'err' ? ICON.x : ICON.wa) + '</div><div>' + message + '</div>';
    host.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(function () { el.remove(); }, 250);
    }, 4200);
  }

  /* --------------------------------------------------------- github api */
  function headers() {
    return {
      Authorization: 'Bearer ' + state.token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
  }

  async function gh(path, options) {
    options = options || {};
    var res = await fetch('https://api.github.com' + path, {
      method: options.method || 'GET',
      headers: Object.assign(headers(), { 'Content-Type': 'application/json' }),
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    if (!res.ok) {
      var detail = '';
      try { var j = await res.json(); detail = j.message || ''; } catch (e) { /* ignore */ }
      var err = new Error(detail || ('GitHub error ' + res.status));
      err.status = res.status;
      throw err;
    }
    if (res.status === 204) return null;
    return res.json();
  }

  async function loadRemoteContent() {
    var res = await gh('/repos/' + state.repo + '/contents/' + state.path + '?ref=' + encodeURIComponent(state.branch));
    var json = JSON.parse(b64decode(res.content));
    state.sha = res.sha;
    state.content = json;
    state.lastPublished = json.updated || null;
  }

  async function publishContent() {
    if (!state.content) return;
    if (state.demo) { toast('Sample mode — connect your GitHub account to publish.', 'err'); return; }
    if (!state.dirty) { toast('Everything is already published.', null); return; }

    var btn = $('#publishBtn');
    var original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = 'Publishing…';

    try {
      state.content.updated = new Date().toISOString().slice(0, 10);
      var body = {
        message: 'Admin: update website content',
        content: b64encode(JSON.stringify(state.content, null, 2) + '\n'),
        branch: state.branch,
        sha: state.sha
      };
      var res = await gh('/repos/' + state.repo + '/contents/' + state.path, { method: 'PUT', body: body });
      state.sha = res.content.sha;
      state.dirty = false;
      state.lastPublished = state.content.updated;
      saveDraft();
      renderChrome();
      var v = state.view;
      renderView();
      if (v === 'products' || v === 'dashboard') { /* keep view */ }
      logActivity('Website published');
      toast('Published. GitHub Pages rebuilds in about a minute.', 'ok');
    } catch (e) {
      toast('Publish failed: ' + esc(e.message), 'err');
    } finally {
      btn.disabled = state.demo || !state.dirty;
      btn.innerHTML = original;
    }
  }

  async function uploadImage(file, path) {
    if (state.demo) { toast('Connect GitHub to upload images.', 'err'); return null; }
    var ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    var name = 'uploads/' + slugify(file.name.replace(/\.[^.]+$/, '')) + '-' + Date.now() + '.' + ext;
    var target = 'assets/img/' + name;

    var base64 = await new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result).split(',')[1]); };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    try {
      await gh('/repos/' + state.repo + '/contents/' + target, {
        method: 'PUT',
        body: { message: 'Admin: upload image ' + name, content: base64, branch: state.branch }
      });
      var publicPath = target;
      setPath(state.content, path, publicPath);
      markDirty();
      toast('Image uploaded.', 'ok');
      return publicPath;
    } catch (e) {
      toast('Upload failed: ' + esc(e.message), 'err');
      return null;
    }
  }

  /* -------------------------------------------------------- state edits */
  function markDirty() {
    state.dirty = true;
    saveDraft();
    renderChrome();
  }

  /* ------------------------------------------------------------- chrome */
  function renderChrome() {
    var banner = $('#draftBanner');
    banner.hidden = !state.dirty;
    banner.querySelector('p').innerHTML = state.demo
      ? '<b>Sample mode.</b> Edits stay in this browser — connect GitHub to publish them.'
      : '<b>Unpublished changes.</b> Visitors still see the old version until you press “Publish changes”.';
    $('#discardBtn').hidden = !state.dirty;

    var pill = $('#connPill');
    pill.className = 'status-pill ' + (state.demo ? 'is-demo' : state.token ? 'is-online' : '');
    pill.textContent = state.demo ? 'Sample data' : (state.token ? state.repo.split('/')[0] + '/' + state.repo.split('/')[1] : 'Not connected');

    $('#publishBtn').disabled = state.demo || !state.dirty;
    $('#publishBtn').title = state.demo ? 'Connect GitHub to publish' : 'Commit content.json to GitHub';

    renderMenu();
  }

  function renderMenu() {
    var menu = $('#menu');
    if (!menu) return;
    menu.innerHTML = MENU.map(function (item) {
      var badge = '';
      if (item.badge === 'products' && state.content) badge = '<span class="menu__badge">' + state.content.products.length + '</span>';
      if (item.badge === 'categories' && state.content) badge = '<span class="menu__badge">' + state.content.categories.length + '</span>';
      return '<button class="menu__item' + (state.view === item.id ? ' is-active' : '') + '" type="button" data-nav="' + item.id + '">' +
        '<span class="menu__icon">' + item.icon + '</span>' +
        '<span class="menu__label">' + esc(item.label) + '</span>' + badge +
        '</button>';
    }).join('');
  }

  function setView(id, opts) {
    state.view = id;
    var meta = MENU.filter(function (m) { return m.id === id; })[0] || MENU[0];
    $('#pageTitle').textContent = meta.title;
    $('#pageSub').textContent = meta.sub;
    document.title = meta.title + ' — MKM Admin';
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
    renderChrome();
    renderView();
    if (!opts || !opts.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    closeSidebar();
  }

  /* --------------------------------------------------------- dashboard */
  function healthChecks() {
    var s = state.content.settings || {};
    var seo = state.content.seo || {};
    var waOk = /^88\d{11}$/.test(String(s.whatsapp || ''));
    var phoneOk = !!s.phoneDisplay && !/x/i.test(s.phoneDisplay);
    var seoOk = !!(seo.pages && seo.pages.home && seo.pages.home.title && seo.pages.home.description);
    return [
      { ok: waOk, label: 'WhatsApp number is live', fix: 'contact', hint: waOk ? 'Orders will reach your phone' : 'Replace the placeholder number' },
      { ok: phoneOk, label: 'Phone number shown', fix: 'contact', hint: phoneOk ? s.phoneDisplay : 'Still a placeholder' },
      { ok: !!s.logo && !!s.logoFull, label: 'Logo & favicon set', fix: 'branding', hint: 'Shown in the header and browser tab' },
      { ok: state.content.products.length > 0, label: 'Products published', fix: 'products', hint: state.content.products.length + ' products online' },
      { ok: state.content.categories.length > 0, label: 'Categories published', fix: 'categories', hint: state.content.categories.length + ' categories' },
      { ok: seoOk, label: 'SEO titles & descriptions', fix: 'seo', hint: seoOk ? 'Ready for Google' : 'Add a title and description' },
      { ok: !!seo.analyticsId, label: 'Google Analytics connected', fix: 'seo', hint: seo.analyticsId ? seo.analyticsId : 'Optional — tracks WhatsApp clicks' }
    ];
  }

  function renderDashboard() {
    var c = state.content;
    var featured = c.products.filter(function (p) { return p.featured; }).length;
    var checks = healthChecks();
    var passed = checks.filter(function (x) { return x.ok; }).length;
    var activity = read(LKEY) || [];

    return '' +
      '<section class="card" style="overflow:hidden;margin-bottom:18px">' +
        '<div style="display:flex;gap:22px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:24px;background:radial-gradient(90% 140% at 90% 0%, rgba(240,180,41,.18), transparent 55%), linear-gradient(120deg,#0a4ea6,#0a2439 70%,#071a2c);color:#c9dcee">' +
          '<div style="min-width:240px">' +
            '<span class="pill pill--gold">Live website</span>' +
            '<h2 style="color:#fff;margin:14px 0 8px;font-size:1.5rem">' + (state.dirty ? 'You have unpublished changes' : 'Your website is up to date') + '</h2>' +
            '<p style="margin:0;color:#b7cde0;max-width:520px;font-size:.9rem">' +
              (state.dirty ? 'Review your edits, then publish to push them to GitHub Pages.' : 'Everything on the public site matches this panel. Last published: ' + formatDate(state.lastPublished) + '.') +
            '</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<a class="btn btn--outline" href="../index.html" target="_blank" rel="noopener">' + ICON.ext + ' View site</a>' +
            '<button class="btn btn--primary" type="button" data-action="publish">' + ICON.upload + ' Publish changes</button>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="grid-stats">' +
        statCard('Products', c.products.length, ICON.box, 'In the catalogue') +
        statCard('Categories', c.categories.length, ICON.layers, 'Product groups') +
        statCard('Featured', featured, ICON.star, 'Shown on the home page') +
        statCard('Site health', passed + '/' + checks.length, ICON.check, 'Checks passed') +
      '</div>' +

      '<div class="dashboard-grid">' +
        '<div class="card">' +
          '<div class="card__head"><h2>Manage your website</h2><span class="muted small">Click any box</span></div>' +
          '<div class="card__body">' +
            '<div class="tile-grid">' + MENU.filter(function (m) { return m.id !== 'dashboard'; }).map(function (m, i) {
              var tone = ['', ' tile--navy', ' tile--gold', ' tile--green', '', ' tile--navy', ' tile--gold', ''][i % 8];
              return '<button class="tile' + tone + '" type="button" data-nav="' + m.id + '">' +
                '<span class="tile__arrow">' + ICON.arrow + '</span>' +
                '<span class="tile__icon">' + m.icon + '</span>' +
                '<h3>' + esc(m.label) + '</h3>' +
                '<p>' + esc(m.sub) + '</p>' +
                '</button>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="stack">' +
          '<div class="card">' +
            '<div class="card__head"><h2>Site health</h2><span class="tag ' + (passed === checks.length ? 'tag--green' : 'tag--gold') + '">' + passed + '/' + checks.length + '</span></div>' +
            '<div class="card__body" style="padding:8px 20px 16px">' +
              checks.map(function (chk) {
                return '<button type="button" class="row" data-nav="' + chk.fix + '" style="width:100%;background:none;border:0;border-bottom:1px solid var(--line);padding:12px 0;text-align:left;cursor:pointer">' +
                  '<span style="display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:' + (chk.ok ? '#e7f8ee' : '#fff4e0') + ';color:' + (chk.ok ? 'var(--ok)' : 'var(--warn)') + '">' +
                    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + (chk.ok ? '<path d="M20 6 9 17l-5-5"/>' : '<path d="M12 8v5M12 17h.01"/>') + '</svg>' +
                  '</span>' +
                  '<span style="flex:1"><strong style="display:block;font-size:.85rem;color:var(--ink-2)">' + esc(chk.label) + '</strong>' +
                  '<span class="muted" style="font-size:.76rem">' + esc(chk.hint) + '</span></span>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="card">' +
            '<div class="card__head"><h2>Recent activity</h2></div>' +
            '<div class="card__body" style="padding:8px 20px 16px">' +
              (activity.length
                ? activity.map(function (a) {
                    return '<div class="row" style="border-bottom:1px solid var(--line);padding:10px 0;gap:10px">' +
                      '<span style="width:6px;height:6px;border-radius:50%;background:var(--blue);flex:none"></span>' +
                      '<span style="flex:1;font-size:.84rem;color:var(--ink-2)">' + esc(a.text) + '</span>' +
                      '<span class="muted" style="font-size:.72rem">' + formatDate(a.at) + '</span>' +
                    '</div>';
                  }).join('')
                : '<p class="muted small" style="padding:12px 0">No activity yet. Edit something and publish.</p>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function statCard(label, value, icon, hint) {
    return '<div class="stat-card">' +
      '<div class="stat-card__top"><span class="stat-card__icon">' + icon + '</span></div>' +
      '<span class="stat-card__label">' + esc(label) + '</span>' +
      '<div class="stat-card__value">' + esc(value) + '</div>' +
      '<div class="stat-card__hint">' + esc(hint) + '</div>' +
      '</div>';
  }

  /* ---------------------------------------------------------- products */
  function renderProducts() {
    var cats = state.content.categories;
    var q = state.filter.q.toLowerCase();
    var list = state.content.products.filter(function (p) {
      var okCat = state.filter.cat === 'all' || p.category === state.filter.cat;
      var hay = (p.name + ' ' + p.blurb + ' ' + p.specs.join(' ')).toLowerCase();
      return okCat && (!q || hay.indexOf(q) !== -1);
    });

    return '' +
      '<div class="view-head">' +
        '<div><h2>Products <span class="muted" style="font-size:.8rem;font-weight:400">(' + state.content.products.length + ')</span></h2>' +
        '<p>Order buttons on the site open WhatsApp with the product name and reference code.</p></div>' +
        '<div class="view-head__actions">' +
          '<button class="btn btn--outline" type="button" data-action="add-product">' + ICON.plus + ' New product</button>' +
        '</div>' +
      '</div>' +

      '<div class="toolbar-admin">' +
        '<div class="search">' + ICON.search +
          '<input type="search" id="prodSearch" placeholder="Search products…" value="' + esc(state.filter.q) + '">' +
        '</div>' +
        '<select id="prodCat" style="padding:10px 12px;border:1px solid var(--line-strong);border-radius:9px;background:#fff;font:inherit;font-size:.85rem">' +
          '<option value="all">All categories</option>' +
          cats.map(function (c) { return '<option value="' + esc(c.slug) + '"' + (state.filter.cat === c.slug ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
        '</select>' +
        '<span class="spacer"></span>' +
        '<span class="muted small">' + list.length + ' shown</span>' +
      '</div>' +

      '<div class="card">' +
        (list.length ? '<div class="list">' + list.map(function (p) {
          var cat = cats.filter(function (c) { return c.slug === p.category; })[0];
          return '<div class="list__row">' +
            '<img class="list__thumb" src="../' + esc(p.image) + '" alt="">' +
            '<div class="list__main"><strong>' + esc(p.name) + '</strong><span>' + esc(cat ? cat.name : p.category) + ' · ' + p.specs.length + ' specs</span></div>' +
            '<div class="list__tags">' +
              (p.featured ? '<span class="tag tag--gold">' + ICON.star + ' Featured</span>' : '') +
              (p.badge ? '<span class="tag tag--blue">' + esc(p.badge) + '</span>' : '') +
            '</div>' +
            '<div class="list__actions">' +
              '<button class="icon-btn" type="button" data-edit-product="' + esc(p.id) + '" aria-label="Edit ' + esc(p.name) + '">' + ICON.edit + '</button>' +
              '<button class="icon-btn icon-btn--danger" type="button" data-del-product="' + esc(p.id) + '" aria-label="Delete ' + esc(p.name) + '">' + ICON.trash + '</button>' +
            '</div>' +
          '</div>';
        }).join('') + '</div>' : emptyState('No products match', 'Try a different search or add a new product.', 'add-product', 'New product')) +
      '</div>';
  }

  function emptyState(title, text, action, label) {
    return '<div class="empty-state"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      (action ? '<button class="btn btn--primary" type="button" data-action="' + action + '">' + ICON.plus + ' ' + esc(label) + '</button>' : '') +
      '</div>';
  }

  function openProductEditor(id) {
    var isNew = !id;
    var product = isNew
      ? { id: '', name: '', category: (state.content.categories[0] || {}).slug || '', image: 'assets/img/cat-overhead-crane.jpg', badge: '', featured: false, blurb: '', specs: [''] }
      : clone(state.content.products.filter(function (p) { return p.id === id; })[0]);

    var html = '' +
      '<div class="modal-card__head"><h3>' + (isNew ? 'New product' : 'Edit product') + '</h3>' +
        '<button class="icon-btn" type="button" data-close-modal aria-label="Close">' + ICON.x + '</button></div>' +
      '<div class="modal-card__body">' +
        '<div class="form-grid">' +
          '<label class="field span-2"><span>Product name</span><input id="pName" value="' + esc(product.name) + '" placeholder="Wire Rope Electric Hoist"></label>' +
          '<label class="field"><span>URL id</span><input id="pId" value="' + esc(product.id) + '" placeholder="wire-rope-hoist"></label>' +
          '<label class="field"><span>Category</span><select id="pCat">' +
            state.content.categories.map(function (c) {
              return '<option value="' + esc(c.slug) + '"' + (product.category === c.slug ? ' selected' : '') + '>' + esc(c.name) + '</option>';
            }).join('') + '</select></label>' +
          '<label class="field"><span>Badge (optional)</span><input id="pBadge" value="' + esc(product.badge) + '" placeholder="In stock"></label>' +
          '<label class="field"><span>Show on home page</span><span class="switch"><input type="checkbox" id="pFeatured"' + (product.featured ? ' checked' : '') + '><span class="switch__track"></span><span class="small">Featured product</span></span></label>' +
          '<label class="field span-2"><span>Short description</span><textarea id="pBlurb" rows="2" placeholder="One sentence about the product.">' + esc(product.blurb) + '</textarea></label>' +
          '<div class="field span-2"><span>Product photo</span>' +
            '<div class="media-field">' +
              '<div class="media-field__preview" id="pPreview"><img src="../' + esc(product.image) + '" alt=""></div>' +
              '<div class="media-field__controls">' +
                '<input id="pImage" value="' + esc(product.image) + '" placeholder="assets/img/…">' +
                '<label class="upload-btn">' + ICON.upload + ' Upload image<input type="file" accept="image/*" data-upload-local="pImage" data-preview="pPreview"></label>' +
                '<span class="hint">JPG or PNG, around 1200 × 900 px works best.</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="field span-2"><span>Specifications</span><div id="pSpecs">' +
            product.specs.map(function (s, i) {
              return '<div class="spec-row"><input value="' + esc(s) + '" placeholder="Capacity 1–20 ton" data-spec="' + i + '">' +
                '<button class="icon-btn icon-btn--danger" type="button" data-spec-remove="' + i + '">' + ICON.trash + '</button></div>';
            }).join('') +
          '</div><button class="btn btn--outline btn--sm spec-add" type="button" data-spec-add>' + ICON.plus + ' Add specification</button></div>' +
        '</div>' +
      '</div>' +
      '<div class="modal-card__foot">' +
        '<button class="btn btn--outline" type="button" data-close-modal>Cancel</button>' +
        '<button class="btn btn--primary" type="button" id="pSave">' + ICON.check + ' Save product</button>' +
      '</div>';

    openModal(html);

    $('#pName').addEventListener('input', function () {
      if (isNew) $('#pId').value = slugify(this.value);
    });

    $('#pImage').addEventListener('input', function () {
      var prev = $('#pPreview');
      prev.innerHTML = this.value ? '<img src="../' + this.value.replace(/"/g, '') + '" alt="">' : '';
    });

    $$('[data-spec-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rows = $$('#pSpecs .spec-row');
        if (rows.length <= 1) { rows[0].querySelector('input').value = ''; return; }
        btn.parentNode.remove();
      });
    });

    $('[data-spec-add]').addEventListener('click', function () {
      var row = document.createElement('div');
      row.className = 'spec-row';
      row.innerHTML = '<input placeholder="Another specification"><button class="icon-btn icon-btn--danger" type="button">' + ICON.trash + '</button>';
      row.querySelector('button').addEventListener('click', function () { row.remove(); });
      $('#pSpecs').appendChild(row);
      row.querySelector('input').focus();
    });

    $('#pSave').addEventListener('click', function () {
      var name = $('#pName').value.trim();
      if (!name) { toast('Please add a product name.', 'err'); return; }

      var newProduct = {
        id: ($('#pId').value.trim() || slugify(name)),
        name: name,
        category: $('#pCat').value,
        image: $('#pImage').value.trim() || 'assets/img/cat-overhead-crane.jpg',
        badge: $('#pBadge').value.trim(),
        featured: $('#pFeatured').checked,
        blurb: $('#pBlurb').value.trim(),
        specs: $$('#pSpecs input').map(function (i) { return i.value.trim(); }).filter(Boolean)
      };

      var existing = state.content.products.filter(function (p) { return p.id === (isNew ? newProduct.id : id); })[0];
      if (isNew && existing) newProduct.id = newProduct.id + '-' + Date.now().toString().slice(-4);

      if (isNew) state.content.products.unshift(newProduct);
      else {
        var idx = state.content.products.findIndex(function (p) { return p.id === id; });
        state.content.products[idx] = newProduct;
      }

      markDirty();
      logActivity((isNew ? 'Added product: ' : 'Updated product: ') + name);
      closeModal();
      renderView();
      toast(isNew ? 'Product added. Publish to go live.' : 'Product updated.', 'ok');
    });
  }

  function deleteProduct(id) {
    var product = state.content.products.filter(function (p) { return p.id === id; })[0];
    if (!product) return;
    if (!window.confirm('Delete “' + product.name + '” from the catalogue?')) return;
    state.content.products = state.content.products.filter(function (p) { return p.id !== id; });
    markDirty();
    logActivity('Deleted product: ' + product.name);
    renderView();
    toast('Product deleted. Publish to update the site.', 'ok');
  }

  /* -------------------------------------------------------- categories */
  function renderCategories() {
    var cats = state.content.categories;
    return '' +
      '<div class="view-head">' +
        '<div><h2>Categories <span class="muted" style="font-size:.8rem;font-weight:400">(' + cats.length + ')</span></h2>' +
        '<p>Shown on the home page, in the catalogue filter and in the contact form.</p></div>' +
        '<div class="view-head__actions"><button class="btn btn--outline" type="button" data-action="add-category">' + ICON.plus + ' New category</button></div>' +
      '</div>' +
      '<div class="card"><div class="card__body">' +
        (cats.length ? '<div class="cat-grid">' + cats.map(function (c) {
          var count = state.content.products.filter(function (p) { return p.category === c.slug; }).length;
          return '<div class="cat-admin">' +
            '<img src="../' + esc(c.image) + '" alt="">' +
            '<div class="cat-admin__body"><strong>' + esc(c.name) + '</strong>' +
              '<span>' + count + ' products · ' + esc(c.slug) + '</span>' +
              '<p class="muted small" style="margin:4px 0 0">' + esc(c.short) + '</p></div>' +
            '<div class="cat-admin__actions">' +
              '<button class="icon-btn" type="button" data-edit-category="' + esc(c.slug) + '" aria-label="Edit">' + ICON.edit + '</button>' +
              '<button class="icon-btn icon-btn--danger" type="button" data-del-category="' + esc(c.slug) + '" aria-label="Delete">' + ICON.trash + '</button>' +
            '</div></div>';
        }).join('') + '</div>' : emptyState('No categories yet', 'Categories group your products and power the catalogue filters.', 'add-category', 'New category')) +
      '</div></div>';
  }

  function openCategoryEditor(slug) {
    var isNew = !slug;
    var cat = isNew
      ? { slug: '', name: '', short: '', desc: '', image: 'assets/img/cat-crane-parts.jpg' }
      : clone(state.content.categories.filter(function (c) { return c.slug === slug; })[0]);

    openModal('' +
      '<div class="modal-card__head"><h3>' + (isNew ? 'New category' : 'Edit category') + '</h3>' +
        '<button class="icon-btn" type="button" data-close-modal>' + ICON.x + '</button></div>' +
      '<div class="modal-card__body"><div class="form-grid">' +
        '<label class="field span-2"><span>Category name</span><input id="cName" value="' + esc(cat.name) + '" placeholder="Overhead Cranes"></label>' +
        '<label class="field"><span>Slug (URL)</span><input id="cSlug" value="' + esc(cat.slug) + '" placeholder="overhead-cranes"></label>' +
        '<label class="field"><span>Short label</span><input id="cShort" value="' + esc(cat.short) + '" placeholder="EOT &amp; gantry cranes"></label>' +
        '<label class="field span-2"><span>Description</span><textarea id="cDesc" rows="2">' + esc(cat.desc) + '</textarea></label>' +
        '<div class="field span-2"><span>Category image</span><div class="media-field">' +
          '<div class="media-field__preview" id="cPreview"><img src="../' + esc(cat.image) + '" alt=""></div>' +
          '<div class="media-field__controls"><input id="cImage" value="' + esc(cat.image) + '">' +
            '<label class="upload-btn">' + ICON.upload + ' Upload image<input type="file" accept="image/*" data-upload-local="cImage" data-preview="cPreview"></label></div>' +
        '</div></div>' +
      '</div></div>' +
      '<div class="modal-card__foot"><button class="btn btn--outline" type="button" data-close-modal>Cancel</button>' +
        '<button class="btn btn--primary" type="button" id="cSave">' + ICON.check + ' Save category</button></div>');

    $('#cName').addEventListener('input', function () {
      if (isNew) $('#cSlug').value = slugify(this.value);
    });

    $('#cSave').addEventListener('click', function () {
      var name = $('#cName').value.trim();
      if (!name) { toast('Please add a category name.', 'err'); return; }
      var next = {
        slug: slugify($('#cSlug').value || name),
        name: name,
        short: $('#cShort').value.trim(),
        desc: $('#cDesc').value.trim(),
        image: $('#cImage').value.trim() || 'assets/img/cat-crane-parts.jpg'
      };
      if (isNew) state.content.categories.push(next);
      else {
        var idx = state.content.categories.findIndex(function (c) { return c.slug === slug; });
        state.content.categories[idx] = next;
        if (slug !== next.slug) {
          state.content.products.forEach(function (p) { if (p.category === slug) p.category = next.slug; });
        }
      }
      markDirty();
      logActivity((isNew ? 'Added category: ' : 'Updated category: ') + name);
      closeModal();
      renderView();
      toast('Category saved. Publish to go live.', 'ok');
    });
  }

  function deleteCategory(slug) {
    var used = state.content.products.filter(function (p) { return p.category === slug; }).length;
    if (used) { toast('Move the ' + used + ' products in this category first.', 'err'); return; }
    var cat = state.content.categories.filter(function (c) { return c.slug === slug; })[0];
    if (!cat || !window.confirm('Delete category “' + cat.name + '”?')) return;
    state.content.categories = state.content.categories.filter(function (c) { return c.slug !== slug; });
    markDirty();
    renderView();
    toast('Category deleted.', 'ok');
  }

  /* ----------------------------------------------------------- branding */
  function renderBranding() {
    var s = state.content.settings;
    var hero = state.content.hero;
    return '' +
      '<div class="view-head"><div><h2>Branding &amp; artwork</h2><p>Logo, browser icon and the big hero photo on the home page.</p></div></div>' +
      '<div class="card"><div class="card__body">' +
        mediaField('Logo mark (header)', 'settings.logo', s.logo) +
        mediaField('Full logo (footer)', 'settings.logoFull', s.logoFull) +
        mediaField('Browser favicon (square)', 'settings.favicon', s.favicon) +
        mediaField('Home page hero image', 'hero.image', hero.image) +
        '<p class="hint" style="margin-top:6px">Images upload to <span class="mono">assets/img/uploads/</span> straight away. Text and other changes go live when you publish.</p>' +
      '</div></div>';
  }

  function mediaField(label, path, value) {
    return '<div class="form-section"><div class="form-section__title">' + esc(label) + '</div>' +
      '<div class="media-field">' +
        '<div class="media-field__preview" data-preview-for="' + path + '">' + (value ? '<img src="../' + esc(value) + '" alt="">' : 'No image') + '</div>' +
        '<div class="media-field__controls">' +
          '<input data-bind="' + path + '" value="' + esc(value) + '" placeholder="assets/img/…">' +
          '<label class="upload-btn">' + ICON.upload + ' Upload new image<input type="file" accept="image/*" data-upload="' + path + '"></label>' +
          '<span class="hint">PNG with transparency for logos · JPG for photos</span>' +
        '</div>' +
      '</div></div>';
  }

  /* ------------------------------------------------------------ contact */
  function renderContact() {
    var s = state.content.settings;
    return '' +
      '<div class="view-head"><div><h2>Contact &amp; WhatsApp</h2><p>These values appear in the header, footer, contact page and every WhatsApp button.</p></div></div>' +
      '<div class="card"><div class="card__body">' +
        '<div class="form-section"><div class="form-section__title">WhatsApp &amp; phone</div><div class="form-grid">' +
          '<label class="field span-2"><span>WhatsApp number</span>' +
            '<input data-bind="settings.whatsapp" value="' + esc(s.whatsapp) + '" inputmode="numeric" placeholder="8801712345678">' +
            '<small>Digits only with country code — no “+”, no spaces. Bangladesh: 880 + the number without the leading 0.</small></label>' +
          '<label class="field"><span>Phone shown on site</span><input data-bind="settings.phoneDisplay" value="' + esc(s.phoneDisplay) + '" placeholder="+880 1712-345678"></label>' +
          '<label class="field"><span>E-mail</span><input data-bind="settings.email" type="email" value="' + esc(s.email) + '"></label>' +
        '</div></div>' +
        '<div class="form-section"><div class="form-section__title">Office</div><div class="form-grid">' +
          '<label class="field span-2"><span>Address</span><input data-bind="settings.address" value="' + esc(s.address) + '"></label>' +
          '<label class="field"><span>Business hours</span><input data-bind="settings.hours" value="' + esc(s.hours) + '"></label>' +
          '<label class="field"><span>Facebook page</span><input data-bind="settings.facebook" value="' + esc(s.facebook) + '"></label>' +
          '<label class="field span-2"><span>Google Maps search text</span><input data-bind="settings.mapQuery" value="' + esc(s.mapQuery) + '">' +
            '<small>Used for the map on the contact page and the “Get directions” link.</small></label>' +
        '</div></div>' +
        '<div class="form-section"><div class="form-section__title">Ordering labels</div><div class="form-grid">' +
          '<label class="field"><span>Product button text</span><input data-bind="settings.orderLabel" value="' + esc(s.orderLabel) + '" placeholder="Order Now"></label>' +
          '<label class="field"><span>Price note</span><input data-bind="settings.priceNote" value="' + esc(s.priceNote) + '" placeholder="Price on request"></label>' +
          '<label class="field"><span>Price note, second line</span><input data-bind="settings.priceNoteSub" value="' + esc(s.priceNoteSub) + '" placeholder="Shared on WhatsApp"></label>' +
          '<label class="field"><span>Brand tagline</span><input data-bind="settings.tagline" value="' + esc(s.tagline) + '"></label>' +
        '</div></div>' +
      '</div></div>';
  }

  /* --------------------------------------------------------------- home */
  function renderHome() {
    var h = state.content.hero;
    return '' +
      '<div class="view-head"><div><h2>Home page</h2><p>The hero headline, buttons and the four statistics under it.</p></div>' +
        '<div class="view-head__actions"><a class="btn btn--outline" href="../index.html" target="_blank" rel="noopener">' + ICON.ext + ' Preview</a></div></div>' +
      '<div class="card"><div class="card__body">' +
        '<div class="form-section"><div class="form-section__title">Headline</div><div class="form-grid">' +
          '<label class="field"><span>Badge</span><input data-bind="hero.badge" value="' + esc(h.badge) + '"></label>' +
          '<label class="field"><span>Badge text</span><input data-bind="hero.badgeText" value="' + esc(h.badgeText) + '"></label>' +
          '<label class="field"><span>Title</span><input data-bind="hero.title" value="' + esc(h.title) + '"></label>' +
          '<label class="field"><span>Gold highlight</span><input data-bind="hero.highlight" value="' + esc(h.highlight) + '"></label>' +
          '<label class="field"><span>Title ending</span><input data-bind="hero.titleEnd" value="' + esc(h.titleEnd) + '"></label>' +
          '<label class="field"><span>Hero photo</span><input data-bind="hero.image" value="' + esc(h.image) + '"></label>' +
          '<label class="field span-2"><span>Intro paragraph</span><textarea data-bind="hero.lead" rows="3">' + esc(h.lead) + '</textarea></label>' +
        '</div></div>' +
        '<div class="form-section"><div class="form-section__title">Buttons</div><div class="form-grid">' +
          '<label class="field"><span>Primary button</span><input data-bind="hero.primaryLabel" value="' + esc(h.primaryLabel) + '"></label>' +
          '<label class="field"><span>Primary link</span><input data-bind="hero.primaryLink" value="' + esc(h.primaryLink) + '"></label>' +
          '<label class="field span-2"><span>WhatsApp button</span><input data-bind="hero.whatsappLabel" value="' + esc(h.whatsappLabel) + '"></label>' +
        '</div></div>' +
        '<div class="form-section"><div class="form-section__title">Bullet points</div>' +
          '<label class="field"><span>One per line</span><textarea data-bind="hero.points" data-type="lines" rows="3">' + esc((h.points || []).join('\n')) + '</textarea></label>' +
        '</div>' +
        '<div class="form-section"><div class="form-section__title">Statistics</div>' +
          '<div class="form-grid form-grid--3">' +
            (h.stats || []).map(function (st, i) {
              return '<label class="field"><span>Stat ' + (i + 1) + ' value</span><input data-bind="hero.stats.' + i + '.value" value="' + esc(st.value) + '"></label>' +
                '<label class="field"><span>Stat ' + (i + 1) + ' label</span><input data-bind="hero.stats.' + i + '.label" value="' + esc(st.label) + '"></label>' +
                '<label class="field"><span>Options</span>' +
                  '<span class="row" style="gap:14px;padding-top:6px">' +
                    '<label class="check"><input type="checkbox" data-bind="hero.stats.' + i + '.count"' + (st.count ? ' checked' : '') + '> Count up</label>' +
                    '<label class="check"><input type="checkbox" data-bind="hero.stats.' + i + '.text"' + (st.text ? ' checked' : '') + '> Text style</label>' +
                  '</span>' +
                '</label>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div></div>';
  }

  /* ---------------------------------------------------------------- seo */
  function renderSEO() {
    var seo = state.content.seo;
    var pages = ['home', 'products', 'about', 'contact'];
    return '' +
      '<div class="view-head"><div><h2>SEO &amp; sharing</h2><p>How the site appears on Google, WhatsApp shares and Facebook.</p></div></div>' +
      '<div class="card"><div class="card__body">' +
        '<div class="form-section"><div class="form-section__title">Site</div><div class="form-grid">' +
          '<label class="field"><span>Site name</span><input data-bind="seo.siteName" value="' + esc(seo.siteName) + '"></label>' +
          '<label class="field"><span>Google Analytics ID</span><input data-bind="seo.analyticsId" value="' + esc(seo.analyticsId) + '" placeholder="G-XXXXXXXXXX">' +
            '<small>Optional. Tracks WhatsApp and order button clicks.</small></label>' +
          '<label class="field span-2"><span>Keywords</span><input data-bind="seo.keywords" value="' + esc(seo.keywords) + '"></label>' +
          '<label class="field span-2"><span>Share image (Open Graph)</span><input data-bind="seo.ogImage" value="' + esc(seo.ogImage) + '">' +
            '<small>Shown when the website link is shared in WhatsApp or Facebook. 1200 × 630 px.</small></label>' +
        '</div></div>' +
        pages.map(function (p) {
          var meta = (seo.pages || {})[p] || {};
          return '<div class="form-section"><div class="form-section__title">' + esc(p) + ' page</div><div class="form-grid">' +
            '<label class="field span-2"><span>Title</span><input data-bind="seo.pages.' + p + '.title" value="' + esc(meta.title) + '">' +
              '<small data-count-for="seo.pages.' + p + '.title">' + (meta.title || '').length + ' characters</small></label>' +
            '<label class="field span-2"><span>Description</span><textarea data-bind="seo.pages.' + p + '.description" rows="2" data-count="seo.pages.' + p + '.description">' + esc(meta.description) + '</textarea>' +
              '<small>' + (meta.description || '').length + ' characters — aim for 120–160.</small></label>' +
          '</div></div>';
        }).join('') +
      '</div></div>';
  }

  /* ------------------------------------------------------------- backup */
  function renderBackup() {
    var json = JSON.stringify(state.content, null, 2);
    return '' +
      '<div class="view-head"><div><h2>Backup &amp; data</h2><p>Download a copy of your content, restore an old file, or reset everything.</p></div></div>' +
      '<div class="stack">' +
        '<div class="card"><div class="card__head"><h2>Export</h2></div><div class="card__body">' +
          '<p class="muted small">A JSON file with every product, category and setting. Keep it somewhere safe.</p>' +
          '<button class="btn btn--outline" type="button" data-action="export">' + ICON.save + ' Download content.json</button>' +
        '</div></div>' +
        '<div class="card"><div class="card__head"><h2>Import</h2></div><div class="card__body">' +
          '<p class="muted small">Restore a backup file. This replaces the current draft — nothing goes live until you publish.</p>' +
          '<label class="upload-btn">' + ICON.upload + ' Choose a JSON file<input type="file" accept="application/json,.json" id="importFile"></label>' +
        '</div></div>' +
        '<div class="card"><div class="card__head"><h2>Connection</h2></div><div class="card__body">' +
          '<div class="form-grid">' +
            '<label class="field"><span>Repository</span><input id="setRepo" value="' + esc(state.repo) + '"></label>' +
            '<label class="field"><span>Branch</span><input id="setBranch" value="' + esc(state.branch) + '"></label>' +
          '</div>' +
          '<button class="btn btn--outline btn--sm" style="margin-top:12px" type="button" data-action="save-connection">Save connection</button>' +
          '<p class="hint" style="margin-top:8px">Content file: <span class="mono">' + esc(state.path) + '</span> · Token: <span class="mono">' + (state.token ? 'connected' : 'none') + '</span></p>' +
        '</div></div>' +
        '<div class="card"><div class="card__head"><h2>Raw content</h2></div><div class="card__body">' +
          '<textarea class="mono" readonly rows="12" style="width:100%;border:1px solid var(--line);border-radius:10px;padding:12px;background:#fbfcfe">' + esc(json) + '</textarea>' +
        '</div></div>' +
      '</div>';
  }

  /* -------------------------------------------------------- view router */
  function renderView() {
    var view = $('#view');
    if (!state.content) return;
    var map = {
      dashboard: renderDashboard,
      products: renderProducts,
      categories: renderCategories,
      branding: renderBranding,
      contact: renderContact,
      home: renderHome,
      seo: renderSEO,
      backup: renderBackup
    };
    view.innerHTML = (map[state.view] || renderDashboard)();
    bindInputs(view);
    bindUploads(view);
    bindCounters(view);

    if (state.view === 'products') {
      var search = $('#prodSearch');
      var cat = $('#prodCat');
      if (search) {
        search.addEventListener('input', function () {
          state.filter.q = this.value;
          var caret = this.selectionStart;
          renderView();
          var again = $('#prodSearch');
          if (again) { again.focus(); again.setSelectionRange(caret, caret); }
        });
      }
      if (cat) cat.addEventListener('change', function () { state.filter.cat = this.value; renderView(); });
    }
  }

  function bindInputs(scope) {
    $$('[data-bind]', scope).forEach(function (input) {
      input.addEventListener('input', function () {
        var path = input.getAttribute('data-bind');
        var value;
        if (input.type === 'checkbox') value = input.checked;
        else if (input.getAttribute('data-type') === 'lines') value = input.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
        else value = input.value;
        setPath(state.content, path, value);
        markDirty();
      });
      if (input.tagName === 'TEXTAREA' && input.hasAttribute('data-count')) {
        input.addEventListener('input', function () {
          var small = input.parentNode.querySelector('small');
          if (small) small.textContent = input.value.length + ' characters — aim for 120–160.';
        });
      }
    });
  }

  function bindUploads(scope) {
    $$('input[type="file"][data-upload]', scope).forEach(function (input) {
      input.addEventListener('change', async function () {
        var file = input.files && input.files[0];
        if (!file) return;
        var path = input.getAttribute('data-upload');
        input.disabled = true;
        var newPath = await uploadImage(file, path);
        input.disabled = false;
        input.value = '';
        if (newPath) renderView();
      });
    });

    $$('input[type="file"][data-upload-local]', scope).forEach(function (input) {
      input.addEventListener('change', function () {
        var file = input.files && input.files[0];
        if (!file) return;
        var targetId = input.getAttribute('data-upload-local');
        var previewId = input.getAttribute('data-preview');
        var reader = new FileReader();
        reader.onload = function () {
          $('#' + targetId).value = String(reader.result);
          var prev = $('#' + previewId);
          if (prev) prev.innerHTML = '<img src="' + reader.result + '" alt="">';
        };
        reader.readAsDataURL(file);
      });
    });
  }

  function bindCounters(scope) {
    $$('[data-count-for]', scope).forEach(function () {
      /* static counters are refreshed on render */
    });
  }

  /* -------------------------------------------------------------- modal */
  function openModal(html) {
    var host = $('#modalHost');
    $('#modalCard').innerHTML = html;
    host.hidden = false;
    document.body.style.overflow = 'hidden';
    $$('[data-close-modal]', $('#modalCard')).forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
  }
  function closeModal() {
    $('#modalHost').hidden = true;
    $('#modalCard').innerHTML = '';
    document.body.style.overflow = '';
  }

  /* ---------------------------------------------------------- sidebar */
  function openSidebar() { $('#sidebar').classList.add('is-open'); $('#scrim').classList.add('is-open'); }
  function closeSidebar() { $('#sidebar').classList.remove('is-open'); $('#scrim').classList.remove('is-open'); }

  /* ------------------------------------------------------------- login */
  async function connect(token, repo, branch, remember) {
    state.token = token;
    state.repo = repo;
    state.branch = branch;

    try {
      await gh('/user');
      await loadRemoteContent();

      /* restore unfinished edits from this browser */
      var draft = read(DKEY);
      if (draft && draft.content && draft.dirty && draft.repo === repo && draft.branch === branch) {
        state.content = draft.content;
        state.dirty = true;
      }

      store(SKEY, { repo: repo, branch: branch, remember: remember });
      if (remember) store(TKEY, token); else ssSet(TKEY, token);
      startApp(false);
      toast('Connected to ' + repo + '.', 'ok');
    } catch (e) {
      state.token = '';
      var msg = e.status === 401 ? 'That token was rejected by GitHub. Check that it is valid and not expired.'
        : e.status === 404 ? 'Repository or content file not found. Check the repository and branch names.'
        : e.status === 403 ? 'GitHub refused the request. The token needs Contents: Read and write permission.'
        : 'Could not connect: ' + e.message;
      throw new Error(msg);
    }
  }

  function startApp(isDemo) {
    state.demo = isDemo;
    var saved = read(SKEY) || {};
    state.repo = saved.repo || state.repo;
    state.branch = saved.branch || state.branch;

    $('#loginView').hidden = true;
    $('#app').hidden = false;

    var hash = (location.hash || '').replace('#', '');
    var valid = MENU.some(function (m) { return m.id === hash; });
    state.view = valid ? hash : 'dashboard';

    renderChrome();
    setView(state.view, { keepScroll: true });
    updatePublishButtonState();
  }

  function updatePublishButtonState() {
    var btn = $('#publishBtn');
    btn.disabled = state.demo || !state.dirty;
  }

  /* -------------------------------------------------------- export/import */
  function exportJson() {
    var blob = new Blob([JSON.stringify(state.content, null, 2) + '\n'], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'mkm-content-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
    toast('Backup downloaded.', 'ok');
  }

  function importJson(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!parsed.settings || !parsed.products || !parsed.categories) throw new Error('Missing sections');
        state.content = parsed;
        markDirty();
        state.view = 'dashboard';
        setView('dashboard');
        toast('Backup restored as a draft. Publish to apply.', 'ok');
      } catch (e) {
        toast('That file is not a valid content backup.', 'err');
      }
    };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------- events */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-nav]');
      if (nav) { setView(nav.getAttribute('data-nav')); return; }

      var action = e.target.closest('[data-action]');
      if (action) {
        var name = action.getAttribute('data-action');
        if (name === 'publish') publishContent();
        if (name === 'add-product') openProductEditor(null);
        if (name === 'add-category') openCategoryEditor(null);
        if (name === 'export') exportJson();
        if (name === 'save-connection') {
          state.repo = $('#setRepo').value.trim();
          state.branch = $('#setBranch').value.trim();
          store(SKEY, { repo: state.repo, branch: state.branch, remember: true });
          renderChrome();
          toast('Connection saved.', 'ok');
        }
      }

      var editP = e.target.closest('[data-edit-product]');
      if (editP) openProductEditor(editP.getAttribute('data-edit-product'));

      var delP = e.target.closest('[data-del-product]');
      if (delP) deleteProduct(delP.getAttribute('data-del-product'));

      var editC = e.target.closest('[data-edit-category]');
      if (editC) openCategoryEditor(editC.getAttribute('data-edit-category'));

      var delC = e.target.closest('[data-del-category]');
      if (delC) deleteCategory(delC.getAttribute('data-del-category'));

      if (e.target.id === 'modalHost') closeModal();

      if (e.target.closest('#menuBtn')) openSidebar();
      if (e.target.closest('#scrim')) closeSidebar();
    });

    document.addEventListener('change', function (e) {
      if (e.target.id === 'importFile' && e.target.files[0]) importJson(e.target.files[0]);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeSidebar(); }
    });

    $('#publishBtn') && $('#publishBtn').addEventListener('click', publishContent);

    $('#discardBtn') && $('#discardBtn').addEventListener('click', async function () {
      if (!window.confirm('Discard all unpublished changes?')) return;
      if (state.demo) { remove(DKEY); location.reload(); return; }
      try {
        await loadRemoteContent();
        state.dirty = false;
        saveDraft();
        renderChrome();
        renderView();
        toast('Changes discarded — back to the published version.', 'ok');
      } catch (e) { toast('Could not reload: ' + e.message, 'err'); }
    });

    $('#logoutBtn') && $('#logoutBtn').addEventListener('click', function () {
      if (!window.confirm('Sign out of the admin panel?')) return;
      state.token = '';
      ssRemove(TKEY);
      remove(TKEY);
      remove(DKEY);
      location.reload();
    });

    window.addEventListener('hashchange', function () {
      var id = (location.hash || '').replace('#', '');
      if (state.content && MENU.some(function (m) { return m.id === id; })) setView(id, { keepScroll: true });
    });

    window.addEventListener('beforeunload', function (e) {
      if (state.dirty && !state.demo) { e.preventDefault(); e.returnValue = ''; }
    });
  }

  /* ---------------------------------------------------------- bootstrap */
  function init() {
    var saved = read(SKEY);
    if (saved) {
      state.repo = saved.repo || state.repo;
      state.branch = saved.branch || state.branch;
    }
    var prefillRepo = $('#repoInput');
    var prefillBranch = $('#branchInput');
    if (prefillRepo) prefillRepo.value = state.repo;
    if (prefillBranch) prefillBranch.value = state.branch;

    var remembered = read(TKEY) || ssGet(TKEY);
    if (remembered) $('#tokenInput').value = remembered;
    if (read(TKEY)) $('#rememberInput').checked = true;

    bindGlobal();

    var form = $('#loginForm');
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = $('#loginBtn');
      var err = $('#loginError');
      err.hidden = true;
      btn.disabled = true;
      btn.textContent = 'Connecting…';
      try {
        await connect($('#tokenInput').value.trim(), $('#repoInput').value.trim(), $('#branchInput').value.trim(), $('#rememberInput').checked);
      } catch (ex) {
        err.textContent = ex.message;
        err.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Connect to website';
      }
    });

    $('#demoBtn').addEventListener('click', async function () {
      try {
        var res = await fetch('../data/content.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        state.content = await res.json();
        state.sha = null;
        state.dirty = false;
        startApp(true);
        $('#connPill').textContent = 'Sample data';
        $('#publishBtn').disabled = true;
        toast('Sample mode — edits are local only.', null);
      } catch (e) {
        toast('Could not load sample data. Run a local server or connect GitHub.', 'err');
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
