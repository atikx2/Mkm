/* ==========================================================================
   MKM TRADING COMPANY — SITE BEHAVIOUR
   Vanilla JS only, no build step. Works straight from GitHub Pages.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z"/><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23z"/></svg>';
  const CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const ARROW_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- WhatsApp links ---------- */
  const waNumber = () => String(SITE.whatsapp).replace(/[^\d]/g, '');

  function waLink(message) {
    const text = message || 'Assalamu alaikum MKM Trading Company, I would like to know more about your products and services.';
    return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(text);
  }

  function productMessage(product) {
    return 'Assalamu alaikum MKM Trading Company,\n\nI am interested in: ' + product.name +
      '\nPlease share the price, availability and delivery details.\n\nThank you.';
  }

  function hydrateWhatsAppLinks(scope = document) {
    $$('[data-wa]', scope).forEach((el) => {
      const msg = el.getAttribute('data-wa-msg');
      el.setAttribute('href', waLink(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    });
  }

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    const burger = $('#burger');
    const nav = $('#nav');
    if (!burger || !nav) return;

    const close = () => {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    $$('.nav__link, .nav__cta', nav).forEach((link) => link.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });

    /* active link */
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    $$('.nav__link', nav).forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === page) link.classList.add('is-active');
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  function initHeaderScroll() {
    const header = $('#header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    items.forEach((el) => io.observe(el));
  }

  /* ---------- Category grid ---------- */
  function initCategories() {
    const grid = $('#catGrid');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map((cat, i) => `
      <a class="cat-card reveal" href="products.html?cat=${encodeURIComponent(cat.slug)}" data-delay="${(i % 4) * 70}">
        <img src="${cat.image}" alt="${esc(cat.name)}" loading="lazy" width="960" height="720">
        <span class="cat-card__arrow">${ARROW_ICON}</span>
        <span class="cat-card__body">
          <h3>${esc(cat.name)}</h3>
          <p>${esc(cat.short)}</p>
        </span>
      </a>`).join('');
  }

  /* ---------- Product card markup ---------- */
  function categoryName(slug) {
    const cat = CATEGORIES.find((c) => c.slug === slug);
    return cat ? cat.name : 'Products';
  }

  function productCard(product) {
    return `
      <article class="product reveal" data-id="${product.id}">
        <div class="product__media">
          <img src="${product.image}" alt="${esc(product.name)}" loading="lazy" width="960" height="720">
          ${product.badge ? `<span class="product__badge">${esc(product.badge)}</span>` : ''}
          <button class="product__quick" type="button" data-view="${product.id}">Quick view</button>
        </div>
        <div class="product__body">
          <span class="product__cat">${esc(categoryName(product.category))}</span>
          <h3>${esc(product.name)}</h3>
          <p class="product__blurb">${esc(product.blurb)}</p>
          <ul class="product__specs">
            ${product.specs.slice(0, 3).map((s) => `<li>${esc(s)}</li>`).join('')}
          </ul>
          <div class="product__foot">
            <span class="product__note">Price on request<span>Shared on WhatsApp</span></span>
            <a class="btn btn--wa btn--sm" href="#" data-wa data-wa-msg="${esc(productMessage(product))}">${WA_ICON} Enquire</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Featured products (home) ---------- */
  function initFeatured() {
    const grid = $('#featuredGrid');
    if (!grid) return;
    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);
    grid.innerHTML = featured.map(productCard).join('');
    hydrateWhatsAppLinks(grid);
  }

  /* ---------- Products page: filters, search, modal ---------- */
  function initCatalogue() {
    const grid = $('#productGrid');
    if (!grid) return;

    const filterBar = $('#filters');
    const searchInput = $('#searchInput');
    const countEl = $('#resultCount');
    const emptyEl = $('#emptyState');
    const params = new URLSearchParams(location.search);

    let activeCat = params.get('cat') || 'all';
    let query = (params.get('q') || '').trim();

    if (filterBar) {
      filterBar.innerHTML = [{ slug: 'all', name: 'All products' }]
        .concat(CATEGORIES)
        .map((c) => `<button class="filter${c.slug === activeCat ? ' is-active' : ''}" type="button" data-cat="${c.slug}">${esc(c.name)}</button>`)
        .join('');
    }
    if (searchInput) searchInput.value = query;

    function matches(product) {
      const byCat = activeCat === 'all' || product.category === activeCat;
      if (!byCat) return false;
      if (!query) return true;
      const haystack = [product.name, product.blurb, categoryName(product.category)].concat(product.specs).join(' ').toLowerCase();
      return haystack.includes(query.toLowerCase());
    }

    function render() {
      const list = PRODUCTS.filter(matches);
      grid.innerHTML = list.map(productCard).join('');
      hydrateWhatsAppLinks(grid);
      if (emptyEl) emptyEl.hidden = list.length !== 0;
      if (countEl) {
        countEl.innerHTML = list.length
          ? `Showing <b>${list.length}</b> of <b>${PRODUCTS.length}</b> products` +
            (activeCat !== 'all' ? ` in <b>${esc(categoryName(activeCat))}</b>` : '')
          : 'No matching products';
      }
      /* re-run reveal for freshly inserted cards */
      $$('.product', grid).forEach((el, i) => {
        el.style.transitionDelay = (i % 3) * 60 + 'ms';
        requestAnimationFrame(() => el.classList.add('is-visible'));
      });
    }

    if (filterBar) {
      filterBar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter');
        if (!btn) return;
        activeCat = btn.getAttribute('data-cat');
        $$('.filter', filterBar).forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
        try {
          const url = new URL(location.href);
          if (activeCat === 'all') url.searchParams.delete('cat');
          else url.searchParams.set('cat', activeCat);
          history.replaceState(null, '', url);
        } catch (err) {
          /* history is unavailable in some embedded contexts — filtering still works */
        }
      });
    }

    if (searchInput) {
      let timer;
      searchInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          query = searchInput.value.trim();
          render();
        }, 140);
      });
    }

    render();
  }

  /* ---------- Quick view modal (available on every page with product cards) ---------- */
  function initQuickView() {
    const modal = $('#productModal');
    if (!modal) return;

    function openModal(product) {
      $('#modalImage').src = product.image;
      $('#modalImage').alt = product.name;
      $('#modalCategory').textContent = categoryName(product.category);
      $('#modalTitle').textContent = product.name;
      $('#modalDesc').textContent = product.blurb;
      $('#modalSpecs').innerHTML = product.specs.map((s) => `<li>${CHECK_ICON}${esc(s)}</li>`).join('');
      const wa = $('#modalWhatsApp');
      wa.setAttribute('href', waLink(productMessage(product)));
      wa.setAttribute('target', '_blank');
      wa.setAttribute('rel', 'noopener');
      $('#modalCall').setAttribute('href', 'tel:' + String(SITE.phoneDisplay).replace(/[^\d+]/g, ''));

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      const closeBtn = $('.modal__close', modal);
      if (closeBtn) closeBtn.focus();
      modal.dataset.open = product.id;
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      const opener = $('[data-view="' + modal.dataset.open + '"]');
      modal.dataset.open = '';
      if (opener) opener.focus();
    }

    document.addEventListener('click', (e) => {
      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        const product = PRODUCTS.find((p) => p.id === viewBtn.getAttribute('data-view'));
        if (product) openModal(product);
        return;
      }
      if (e.target.closest('[data-close-modal]') || e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  /* ---------- Contact form → WhatsApp ---------- */
  function initEnquiryForm() {
    const form = $('#enquiryForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const product = (data.get('product') || '').toString().trim();
      const lines = [
        'Assalamu alaikum MKM Trading Company,',
        '',
        'Name: ' + (data.get('name') || '').toString().trim(),
        'Phone: ' + (data.get('phone') || '').toString().trim(),
        'Company: ' + ((data.get('company') || '').toString().trim() || '-'),
        'Interested in: ' + (product || 'General enquiry'),
        '',
        'Message: ' + ((data.get('message') || '').toString().trim() || '-')
      ];
      window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    });
  }

  /* ---------- Product select options on contact form ---------- */
  function initProductOptions() {
    const select = $('#productSelect');
    if (!select) return;
    const groups = CATEGORIES.map((cat) => {
      const items = PRODUCTS.filter((p) => p.category === cat.slug)
        .map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
      return items ? `<optgroup label="${esc(cat.name)}">${items}</optgroup>` : '';
    }).join('');
    select.insertAdjacentHTML('beforeend', groups);
  }

  /* ---------- Small counters ---------- */
  function initCounters() {
    const nums = $$('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1200;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });

    nums.forEach((el) => io.observe(el));
  }

  /* ---------- Keep contact details in sync with site.js ---------- */
  function initSiteBindings() {
    const textMap = {
      phone: SITE.phoneDisplay,
      email: SITE.email,
      address: SITE.address,
      hours: SITE.hours,
      name: SITE.name
    };
    $$('[data-site-text]').forEach((el) => {
      const value = textMap[el.getAttribute('data-site-text')];
      if (value) el.textContent = value;
    });

    const hrefMap = {
      phone: 'tel:' + String(SITE.phoneDisplay).replace(/[^\d+]/g, ''),
      email: 'mailto:' + SITE.email,
      facebook: SITE.facebook,
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.mapQuery)
    };
    $$('[data-site-href]').forEach((el) => {
      const value = hrefMap[el.getAttribute('data-site-href')];
      if (value) el.setAttribute('href', value);
    });

    const mapFrame = $('#mapFrame');
    if (mapFrame) {
      mapFrame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(SITE.mapQuery) + '&z=14&output=embed';
    }
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateWhatsAppLinks();
    initNav();
    initHeaderScroll();
    initCategories();
    initFeatured();
    initCatalogue();
    initQuickView();
    initProductOptions();
    initEnquiryForm();
    initSiteBindings();
    initCounters();
    initYear();
    initReveal();
  });
})();
