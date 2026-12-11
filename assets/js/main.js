/* ==========================================================================
   MKM TRADING COMPANY — SITE BEHAVIOUR
   Everything on the page is driven by /data/content.json (editable in /admin).
   Vanilla JS, no build step, GitHub Pages friendly.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); };

  var DATA = null;
  var S = {};   // settings
  var HERO = {}; // hero
  var SEO = {};  // seo
  var CATS = [];
  var PRODUCTS = [];

  var ICON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/></svg>'
  };

  var esc = function (str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------------- WhatsApp helpers ---------------- */
  function waNumber() { return String(S.whatsapp || '').replace(/[^\d]/g, ''); }

  function waLink(message) {
    var text = message || 'Assalamu alaikum ' + (S.name || 'MKM Trading Company') +
      ', I would like to know more about your products and services.';
    return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(text);
  }

  function productUrl(product) {
    var path = 'products.html?product=' + encodeURIComponent(product.id);
    try {
      if (location.protocol === 'http:' || location.protocol === 'https:') {
        return new URL(path, location.href).href;
      }
    } catch (e) { /* ignore */ }
    return path;
  }

  function productMessage(product) {
    return 'Assalamu alaikum ' + (S.name || 'MKM Trading Company') + ',\n\n' +
      'I would like to order: ' + product.name + '\n' +
      'Product link: ' + productUrl(product) + '\n' +
      'Reference: ' + (product.id || '') + '\n\n' +
      'Please share the price, availability and delivery details.\n\nThank you.';
  }

  var phoneHref = function () { return 'tel:' + String(S.phoneDisplay || '').replace(/[^\d+]/g, ''); };

  function hydrateWhatsAppLinks(scope) {
    $$('[data-wa]', scope || document).forEach(function (el) {
      el.setAttribute('href', waLink(el.getAttribute('data-wa-msg')));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
      if (!el.hasAttribute('data-tracked')) {
        el.setAttribute('data-tracked', '1');
        el.addEventListener('click', function () { track('whatsapp_click'); });
      }
    });
    $$('[data-tel]', scope || document).forEach(function (el) { el.setAttribute('href', phoneHref()); });
  }

  function track(name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
      if (window.dataLayer) window.dataLayer.push(Object.assign({ event: name }, params || {}));
    } catch (e) { /* analytics is optional */ }
  }

  /* ---------------- Apply settings to the page ---------------- */
  function initSettings() {
    var root = window.MKM_ROOT || '';

    // brand marks
    $$('[data-brand-mark]').forEach(function (img) { img.src = root + (S.logo || 'assets/img/logo-mark.png'); });
    $$('[data-brand-full]').forEach(function (img) { img.src = root + (S.logoFull || 'assets/img/logo-full.png'); });
    var fav = $('link[rel="icon"]');
    if (fav && S.favicon) fav.href = root + S.favicon;

    // text bindings
    var textMap = {
      name: S.name,
      tagline: S.tagline,
      phone: S.phoneDisplay,
      email: S.email,
      address: S.address,
      hours: S.hours,
      orderLabel: S.orderLabel
    };
    $$('[data-site-text]').forEach(function (el) {
      var v = textMap[el.getAttribute('data-site-text')];
      if (v) el.textContent = v;
    });

    // href bindings
    var hrefMap = {
      phone: phoneHref(),
      email: 'mailto:' + (S.email || ''),
      facebook: S.facebook || '#',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.mapQuery || S.address || '')
    };
    $$('[data-site-href]').forEach(function (el) {
      var v = hrefMap[el.getAttribute('data-site-href')];
      if (v) el.setAttribute('href', v);
    });
    $$('[data-tel]').forEach(function (el) { el.setAttribute('href', phoneHref()); });

    var mapFrame = $('#mapFrame');
    if (mapFrame) {
      mapFrame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(S.mapQuery || S.address || '') + '&z=14&output=embed';
    }
  }

  function initSEO() {
    var page = document.body.getAttribute('data-page') ||
      (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'home';
    if (page === 'index') page = 'home';
    var meta = (SEO.pages || {})[page] || {};

    if (meta.title) document.title = meta.title;
    var setMeta = function (selector, attr, value) {
      if (!value) return;
      var el = $(selector);
      if (!el) return;
      el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', SEO.ogImage);
    setMeta('meta[name="keywords"]', 'content', SEO.keywords);

    if (SEO.analyticsId) {
      var g = document.createElement('script');
      g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(SEO.analyticsId);
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', SEO.analyticsId);
    }
  }

  function initHero() {
    var hero = $('.hero');
    if (!hero) return;
    var bg = $('.hero__bg', hero);
    if (bg && HERO.image) bg.style.backgroundImage = 'url("' + (window.MKM_ROOT || '') + HERO.image + '")';

    var set = function (key, value) {
      if (!value) return;
      $$('[data-hero="' + key + '"]').forEach(function (el) { el.textContent = value; });
    };
    set('badge', HERO.badge);
    set('badgeText', HERO.badgeText);
    set('title', HERO.title);
    set('highlight', HERO.highlight);
    set('titleEnd', HERO.titleEnd);
    set('lead', HERO.lead);
    set('primaryLabel', HERO.primaryLabel);
    set('whatsappLabel', HERO.whatsappLabel);

    var primary = $('[data-hero-link="primary"]');
    if (primary && HERO.primaryLink) primary.setAttribute('href', HERO.primaryLink);

    var points = $('[data-hero-points]');
    if (points && Array.isArray(HERO.points) && HERO.points.length) {
      points.innerHTML = HERO.points.map(function (p) {
        return '<li>' + ICON.check + ' ' + esc(p) + '</li>';
      }).join('');
    }

    var statsEl = $('#heroStats');
    if (statsEl && Array.isArray(HERO.stats) && HERO.stats.length) {
      statsEl.innerHTML = HERO.stats.map(function (st) {
        var num = st.count && /^\d+$/.test(String(st.value))
          ? '<span data-count="' + esc(st.value) + '" data-suffix="' + esc(st.suffix || '') + '">' + esc(st.value) + (st.suffix || '') + '</span>'
          : esc(st.value);
        return '<div class="stat">' +
          '<span class="stat__num' + (st.text ? ' stat__num--text' : '') + '">' + num + '</span>' +
          '<span class="stat__label">' + esc(st.label) + '</span>' +
          '</div>';
      }).join('');
    }
  }

  /* ---------------- Navigation ---------------- */
  function initNav() {
    var burger = $('#burger');
    var nav = $('#nav');
    if (!burger || !nav) return;

    var close = function () {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('is-nav-open');
    };

    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
      document.body.classList.toggle('is-nav-open', !open);
    });

    $$('.nav__link:not(.nav__toggle), .nav__cta', nav).forEach(function (link) { link.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) close(); });

    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    $$('.nav__link:not(.nav__toggle)', nav).forEach(function (link) {
      if ((link.getAttribute('href') || '').toLowerCase() === page) link.classList.add('is-active');
    });
    $$('.mobile-nav__item').forEach(function (link) {
      if ((link.getAttribute('href') || '').toLowerCase() === page) link.classList.add('is-active');
    });
  }

  function initHeaderScroll() {
    var header = $('#header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.style.transitionDelay = (parseInt(el.getAttribute('data-delay') || '0', 10)) + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Catalogue ---------------- */
  function categoryName(slug) {
    var cat = CATS.filter(function (c) { return c.slug === slug; })[0];
    return cat ? cat.name : 'Products';
  }

  /* ---------------- Category mega menu ---------------- */
  function initCategoryMenu() {
    var wrap = $('#catMenu');
    var toggle = $('#catToggle');
    var grid = $('#megaGrid');
    if (!wrap || !toggle || !grid) return;

    grid.innerHTML = CATS.map(function (cat) {
      return '<a class="mega__item" href="products.html?cat=' + encodeURIComponent(cat.slug) + '">' +
        '<img src="' + esc((window.MKM_ROOT || '') + cat.image) + '" alt="" loading="lazy" width="38" height="38">' +
        '<div class="mega__text"><strong>' + esc(cat.name) + '</strong><span>' + esc(cat.short) + '</span></div>' +
        '</a>';
    }).join('');

    function setOpen(open) {
      wrap.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setOpen(!wrap.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 1051px)');
    var hoverTimer;

    wrap.addEventListener('mouseenter', function () {
      if (!desktop.matches) return;
      clearTimeout(hoverTimer);
      setOpen(true);
    });
    wrap.addEventListener('mouseleave', function () {
      if (!desktop.matches) return;
      hoverTimer = setTimeout(function () { setOpen(false); }, 140);
    });
    wrap.addEventListener('focusout', function (e) {
      if (!desktop.matches) return;
      if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
      setOpen(false);
    });

    var burger = $('#burger');
    if (burger) burger.addEventListener('click', function () { setOpen(false); });
  }

  function initCategories() {
    var grid = $('#catGrid');
    if (!grid) return;
    grid.innerHTML = CATS.map(function (cat, i) {
      return '<a class="cat-card reveal" href="products.html?cat=' + encodeURIComponent(cat.slug) + '" data-delay="' + (i % 4) * 60 + '">' +
        '<img src="' + esc((window.MKM_ROOT || '') + cat.image) + '" alt="' + esc(cat.name) + '" loading="lazy" width="960" height="720">' +
        '<span class="cat-card__arrow">' + ICON.arrow + '</span>' +
        '<span class="cat-card__body"><h3>' + esc(cat.name) + '</h3><p>' + esc(cat.short) + '</p></span>' +
        '</a>';
    }).join('');
  }

  function productCard(product) {
    var orderLabel = S.orderLabel || 'Order Now';
    return '<article class="product reveal" data-id="' + esc(product.id) + '">' +
      '<div class="product__media">' +
        '<img src="' + esc((window.MKM_ROOT || '') + product.image) + '" alt="' + esc(product.name) + '" loading="lazy" width="960" height="720">' +
        (product.badge ? '<span class="product__badge">' + esc(product.badge) + '</span>' : '') +
        '<button class="product__quick" type="button" data-view="' + esc(product.id) + '">Quick view</button>' +
      '</div>' +
      '<div class="product__body">' +
        '<span class="product__cat">' + esc(categoryName(product.category)) + '</span>' +
        '<h3>' + esc(product.name) + '</h3>' +
        '<p class="product__blurb">' + esc(product.blurb) + '</p>' +
        '<ul class="product__specs">' + product.specs.slice(0, 3).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
        '<div class="product__foot">' +
          '<span class="product__note">' + esc(S.priceNote || 'Price on request') +
            '<span>' + esc(S.priceNoteSub || 'Shared on WhatsApp') + '</span></span>' +
          '<a class="btn btn--wa btn--sm product__order" href="#" data-wa data-wa-msg="' + esc(productMessage(product)) + '" data-product="' + esc(product.id) + '">' +
            ICON.wa + orderLabel +
          '</a>' +
        '</div>' +
      '</div></article>';
  }

  function initFeatured() {
    var grid = $('#featuredGrid');
    if (!grid) return;
    var featured = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 6);
    grid.innerHTML = featured.map(productCard).join('');
    hydrateWhatsAppLinks(grid);
  }

  function initCatalogue() {
    var grid = $('#productGrid');
    if (!grid) return;

    var filterBar = $('#filters');
    var searchInput = $('#searchInput');
    var countEl = $('#resultCount');
    var emptyEl = $('#emptyState');
    var pager = $('#pager');
    var PER_PAGE = 9;

    var params = new URLSearchParams(location.search);
    var activeCat = params.get('cat') || 'all';
    var query = (params.get('q') || '').trim();
    var page = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);

    if (filterBar) {
      filterBar.innerHTML = [{ slug: 'all', name: 'All products' }].concat(CATS).map(function (c) {
        return '<button class="filter' + (c.slug === activeCat ? ' is-active' : '') + '" type="button" data-cat="' + esc(c.slug) + '">' + esc(c.name) + '</button>';
      }).join('');
    }
    if (searchInput) searchInput.value = query;

    function matches(product) {
      if (activeCat !== 'all' && product.category !== activeCat) return false;
      if (!query) return true;
      var hay = [product.name, product.blurb, categoryName(product.category)].concat(product.specs).join(' ').toLowerCase();
      return hay.indexOf(query.toLowerCase()) !== -1;
    }

    function pageButtons(total) {
      var out = [];
      if (total <= 7) {
        for (var i = 1; i <= total; i++) out.push(i);
        return out;
      }
      out.push(1);
      var start = Math.max(2, page - 1);
      var end = Math.min(total - 1, page + 1);
      if (start > 2) out.push('...');
      for (var j = start; j <= end; j++) out.push(j);
      if (end < total - 1) out.push('...');
      out.push(total);
      return out;
    }

    function renderPager(totalPages) {
      if (!pager) return;
      if (totalPages < 2) { pager.hidden = true; pager.innerHTML = ''; return; }
      pager.hidden = false;
      var html = '<button class="pager__btn pager__btn--nav" type="button" data-page="' + (page - 1) + '"' +
        (page === 1 ? ' disabled' : '') + ' aria-label="Previous page">' + ICON.chevronLeft + '<span>Prev</span></button>';
      pageButtons(totalPages).forEach(function (n) {
        html += n === '...'
          ? '<span class="pager__dots">…</span>'
          : '<button class="pager__btn' + (n === page ? ' is-active' : '') + '" type="button" data-page="' + n + '"' +
            (n === page ? ' aria-current="page"' : '') + '>' + n + '</button>';
      });
      html += '<button class="pager__btn pager__btn--nav" type="button" data-page="' + (page + 1) + '"' +
        (page === totalPages ? ' disabled' : '') + ' aria-label="Next page"><span>Next</span>' + ICON.chevronRight + '</button>';
      pager.innerHTML = html;
    }

    function render() {
      var list = PRODUCTS.filter(matches);
      var totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
      if (page > totalPages) page = totalPages;
      var start = (page - 1) * PER_PAGE;
      var visible = list.slice(start, start + PER_PAGE);

      grid.innerHTML = visible.map(productCard).join('');
      hydrateWhatsAppLinks(grid);
      if (emptyEl) emptyEl.hidden = list.length !== 0;

      if (countEl) {
        if (!list.length) {
          countEl.innerHTML = 'No matching products';
        } else if (totalPages > 1) {
          countEl.innerHTML = 'Showing <b>' + (start + 1) + '–' + (start + visible.length) + '</b> of <b>' +
            list.length + '</b> products' +
            (activeCat !== 'all' ? ' in <b>' + esc(categoryName(activeCat)) + '</b>' : '') +
            ' · page <b>' + page + '</b> of <b>' + totalPages + '</b>';
        } else {
          countEl.innerHTML = 'Showing <b>' + list.length + '</b> of <b>' + PRODUCTS.length + '</b> products' +
            (activeCat !== 'all' ? ' in <b>' + esc(categoryName(activeCat)) + '</b>' : '');
        }
      }

      renderPager(totalPages);

      $$('.product', grid).forEach(function (el, i) {
        el.style.transitionDelay = (i % 3) * 55 + 'ms';
        requestAnimationFrame(function () { el.classList.add('is-visible'); });
      });
    }

    function syncUrl() {
      try {
        var url = new URL(location.href);
        if (activeCat === 'all') url.searchParams.delete('cat');
        else url.searchParams.set('cat', activeCat);
        if (page > 1) url.searchParams.set('page', page);
        else url.searchParams.delete('page');
        if (query) url.searchParams.set('q', query);
        else url.searchParams.delete('q');
        history.replaceState(null, '', url);
      } catch (err) { /* ignores file:// contexts */ }
    }

    function scrollToTop() {
      if (!grid) return;
      var top = grid.getBoundingClientRect().top + (window.pageYOffset || 0) - 100;
      try { window.scrollTo({ top: top, behavior: 'smooth' }); }
      catch (err) { window.scrollTo(0, top); }
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat');
        page = 1;
        $$('.filter', filterBar).forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        render();
        syncUrl();
      });
    }

    if (pager) {
      pager.addEventListener('click', function (e) {
        var btn = e.target.closest('.pager__btn');
        if (!btn || btn.disabled) return;
        var next = parseInt(btn.getAttribute('data-page'), 10);
        if (!next || next === page) return;
        page = next;
        render();
        syncUrl();
        scrollToTop();
      });
    }

    if (searchInput) {
      var timer;
      searchInput.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { query = searchInput.value.trim(); page = 1; render(); syncUrl(); }, 140);
      });
    }

    render();
  }

  function initQuickView() {
    var modal = $('#productModal');
    if (!modal) return;

    function openModal(product) {
      $('#modalImage').src = (window.MKM_ROOT || '') + product.image;
      $('#modalImage').alt = product.name;
      $('#modalCategory').textContent = categoryName(product.category);
      $('#modalTitle').textContent = product.name;
      $('#modalDesc').textContent = product.blurb;
      $('#modalSpecs').innerHTML = product.specs.map(function (s) { return '<li>' + ICON.check + esc(s) + '</li>'; }).join('');
      var wa = $('#modalWhatsApp');
      wa.setAttribute('href', waLink(productMessage(product)));
      wa.setAttribute('target', '_blank');
      wa.setAttribute('rel', 'noopener');
      wa.innerHTML = ICON.wa + ' ' + esc(S.orderLabel || 'Order Now');
      $('#modalCall').setAttribute('href', phoneHref());
      $('#modalCall').setAttribute('data-tel', '1');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      var closeBtn = $('.modal__close', modal);
      if (closeBtn) closeBtn.focus();
      modal.dataset.open = product.id;
      track('quick_view', { product: product.id });
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      var opener = $('[data-view="' + modal.dataset.open + '"]');
      modal.dataset.open = '';
      if (opener) opener.focus();
    }

    document.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        var product = PRODUCTS.filter(function (p) { return p.id === viewBtn.getAttribute('data-view'); })[0];
        if (product) openModal(product);
        return;
      }
      if (e.target.closest('[data-close-modal]') || e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    /* shared links: products.html?product=<id> opens that product straight away */
    window.MKM_OPEN_PRODUCT = openModal;
  }

  function initDeepLink() {
    var id = new URLSearchParams(location.search).get('product');
    if (!id) return;
    var product = PRODUCTS.filter(function (p) { return p.id === id; })[0];
    if (!product) return;
    if (typeof window.MKM_OPEN_PRODUCT === 'function') {
      setTimeout(function () { window.MKM_OPEN_PRODUCT(product); }, 350);
    }
  }

  function initOrderTracking() {
    document.addEventListener('click', function (e) {
      var order = e.target.closest('[data-product]');
      if (order) track('order_click', { product: order.getAttribute('data-product') });
    });
  }

  /* ---------------- Contact form / footer / misc ---------------- */
  function initEnquiryForm() {
    var form = $('#enquiryForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var val = function (k) { return (data.get(k) || '').toString().trim(); };
      var lines = [
        'Assalamu alaikum ' + (S.name || 'MKM Trading Company') + ',',
        '',
        'Name: ' + val('name'),
        'Phone: ' + val('phone'),
        'Company: ' + (val('company') || '-'),
        'Interested in: ' + (val('product') || 'General enquiry'),
        '',
        'Message: ' + (val('message') || '-')
      ];
      track('enquiry_submit');
      window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    });
  }

  function initProductOptions() {
    var select = $('#productSelect');
    if (!select) return;
    select.insertAdjacentHTML('beforeend', CATS.map(function (cat) {
      var items = PRODUCTS.filter(function (p) { return p.category === cat.slug; })
        .map(function (p) { return '<option value="' + esc(p.name) + '">' + esc(p.name) + '</option>'; }).join('');
      return items ? '<optgroup label="' + esc(cat.name) + '">' + items + '</optgroup>' : '';
    }).join(''));
  }

  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-count'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now();
        var tick = function (now) {
          var p = Math.min((now - start) / 1100, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  }

  function initYear() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    DATA = (window.MKM && window.MKM.data) || null;
    if (!DATA) {
      console.error('[MKM] No content data available — check data/content.json.');
      return;
    }
    S = DATA.settings || {};
    HERO = DATA.hero || {};
    SEO = DATA.seo || {};
    CATS = DATA.categories || [];
    PRODUCTS = DATA.products || [];

    initSettings();
    initSEO();
    initHero();
    initNav();
    initCategoryMenu();
    initHeaderScroll();
    initCategories();
    initFeatured();
    initCatalogue();
    initQuickView();
    initDeepLink();
    initProductOptions();
    initEnquiryForm();
    initOrderTracking();
    initCounters();
    initYear();
    initReveal();
    hydrateWhatsAppLinks();

    // secondary hydration for anything still unbound
    $$('[data-wa]').forEach(function (a) { hydrateWhatsAppLinks(a.parentNode); });

    document.documentElement.classList.add('is-ready');
  }

  if (window.MKM_READY && typeof window.MKM_READY.then === 'function') {
    window.MKM_READY.then(function () {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
      else boot();
    });
  } else {
    document.addEventListener('DOMContentLoaded', boot);
  }
})();
