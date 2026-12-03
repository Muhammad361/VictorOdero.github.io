/* Woodberry Limited — interactions (no dependencies) */
(() => {
  'use strict';

  const PRODUCTS = window.WOODBERRY_PRODUCTS || [];
  const WHATSAPP = '254701000900';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fmt = n => 'KSh ' + n.toLocaleString('en-KE');
  const isSale = p => p.price > 0 && p.regular > p.price;
  const pct = p => Math.round((1 - p.price / p.regular) * 100);
  const priceHTML = p => {
    if (!p.price) return '<span class="price price--ask">Price on request</span>';
    if (isSale(p)) return `<span class="price"><ins>${fmt(p.price)}</ins><del>${fmt(p.regular)}</del></span>`;
    return `<span class="price">${fmt(p.price)}</span>`;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('wb_' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('wb_' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  let cart = store.get('cart', []).filter(l => byId[l.id]);   // [{id, qty}]
  let wish = store.get('wish', []).filter(id => byId[id]);    // [id]

  /* ---------- product card ---------- */
  function card(p, i = 0) {
    const [a, b] = p.images;
    const wished = wish.includes(p.id);
    return `
    <article class="card" style="--i:${i}" data-id="${p.id}">
      <div class="card__media" data-quick-open="${p.id}" role="button" tabindex="-1" aria-label="Quick view ${esc(p.name)}">
        ${isSale(p) ? `<span class="card__tag">−${pct(p)}%</span>` : ''}
        <img class="main" src="${a}" alt="${esc(p.name)}" loading="lazy" decoding="async">
        ${b ? `<img class="alt" src="${b}" alt="" loading="lazy" decoding="async">` : ''}
      </div>
      <button class="icon-btn card__wish ${wished ? 'is-on' : ''}" data-wish="${p.id}" aria-pressed="${wished}" aria-label="Save ${esc(p.name)} to wishlist"><svg><use href="#i-heart"/></svg></button>
      <div class="card__quick">
        <button class="btn btn--light" data-quick-open="${p.id}"><svg><use href="#i-eye"/></svg>Quick view</button>
        <button class="btn btn--dark" data-add="${p.id}">${p.price ? 'Add to cart' : 'Enquire'}</button>
      </div>
      <div class="card__body">
        <span class="card__type">${esc(p.type)}</span>
        <h3 class="card__name" data-quick-open="${p.id}" tabindex="0">${esc(p.name)}</h3>
        ${priceHTML(p)}
        <button class="btn btn--dark btn--sm card__add" data-add="${p.id}">${p.price ? 'Add to cart' : 'Add to enquiry'}</button>
      </div>
    </article>`;
  }

  /* ---------- header ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- hero slider ---------- */
  const heroCopy = [
    { title: 'Dining spaces that bring people together', text: 'Crafted with care using the finest mahogany, our dining collections are designed to elevate every meal and every gathering.', room: 'Dining' },
    { title: 'Living rooms with heritage at heart', text: 'Hand-carved frames, deep upholstery and rich mahogany finishes — sofas and chairs made for long evenings and good company.', room: 'Living' },
    { title: 'Bedrooms crafted for restful nights', text: 'Panel beds, poster beds, chests and nightstands in solid hardwood, built to last for generations.', room: 'Bedroom' },
    { title: 'Pieces that turn your house into a home', text: 'Thoughtfully selected pieces that blend beauty, quality and timeless style.', room: 'All' }
  ];
  (function hero() {
    const root = $('.hero'), slides = $$('.hero__slide'), dotsWrap = $('.hero__dots');
    const title = $('[data-hero-title]'), text = $('[data-hero-text]'), idx = $('[data-hero-index]'), cta = $('[data-hero-cta]');
    const MS = 6500; root.style.setProperty('--hero-ms', MS + 'ms');
    let cur = 0, timer;
    const dots = slides.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'hero__dot'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', () => go(i)); dotsWrap.append(d); return d;
    });
    function go(n) {
      n = (n + slides.length) % slides.length;
      slides[cur].classList.remove('is-active');
      slides[n].classList.add('is-active');
      // lazy images: ensure next one is loading
      const nxt = slides[(n + 1) % slides.length].querySelector('img'); if (nxt) nxt.loading = 'eager';
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === n); d.classList.toggle('is-done', i < n); d.setAttribute('aria-selected', i === n); });
      // restart progress animation
      const ad = dots[n]; ad.classList.remove('is-active'); void ad.offsetWidth; ad.classList.add('is-active');
      if (n !== cur || !title.dataset.init) {
        root.classList.add('is-swapping');
        setTimeout(() => {
          title.textContent = heroCopy[n].title; text.textContent = heroCopy[n].text;
          cta.dataset.roomLink = heroCopy[n].room; root.classList.remove('is-swapping');
        }, title.dataset.init ? 450 : 0);
        title.dataset.init = 1;
      }
      idx.textContent = String(n + 1).padStart(2, '0');
      cur = n; schedule();
    }
    function schedule() { clearTimeout(timer); if (!reduceMotion && !root.classList.contains('is-paused')) timer = setTimeout(() => go(cur + 1), MS); }
    root.addEventListener('mouseenter', () => { root.classList.add('is-paused'); clearTimeout(timer); });
    root.addEventListener('mouseleave', () => { root.classList.remove('is-paused'); schedule(); });
    let x0 = null;
    root.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    document.addEventListener('visibilitychange', () => document.hidden ? clearTimeout(timer) : schedule());
    go(0);
  })();

  /* ---------- room counts ---------- */
  $$('[data-room-count]').forEach(el => { const n = PRODUCTS.filter(p => p.room === el.dataset.roomCount).length; el.textContent = n + ' pieces'; });

  /* ---------- featured carousel ---------- */
  const featuredNames = ['Oxford Luxury Loveseat', 'Kensington Heritage Lounge Chair', 'Regency Dining Set 10-piece dining set', 'Cambridge Heritage Panel Bed', 'Serving Trolley', 'Aurelia Console', 'Grand Panel Bed', 'Regal Tufted Lounge Chair', 'Cambridge Heritage 5-Drawer Chest', 'Victoria Royale Chaise Lounge'];
  const featured = featuredNames.map(n => PRODUCTS.find(p => p.name === n)).filter(Boolean);
  const carousel = $('[data-carousel]');
  carousel.innerHTML = featured.map((p, i) => card(p, i)).join('');
  const ctrl = $$('[data-scroll]');
  const updCtrl = () => { ctrl[0].disabled = carousel.scrollLeft < 8; ctrl[1].disabled = carousel.scrollLeft + carousel.clientWidth > carousel.scrollWidth - 8; };
  ctrl.forEach(b => b.addEventListener('click', () => carousel.scrollBy({ left: +b.dataset.scroll * carousel.clientWidth * .9 })));
  carousel.addEventListener('scroll', updCtrl, { passive: true }); addEventListener('resize', updCtrl); updCtrl();

  /* ---------- sale deals ---------- */
  const deals = PRODUCTS.filter(isSale);
  $('[data-deals]').innerHTML = deals.map(p => `
    <button class="deal" data-quick-open="${p.id}">
      <img src="${p.images[0]}" alt="" loading="lazy">
      <span><span class="deal__name">${esc(p.name)}</span>${priceHTML(p)}</span>
      <svg><use href="#i-arrow"/></svg>
    </button>`).join('');
  const aurelia = PRODUCTS.find(p => p.name === 'Aurelia Console');
  if (aurelia && isSale(aurelia)) $('.sale__tag').textContent = '−' + pct(aurelia) + '%';
  $('[data-sale-link]').addEventListener('click', () => { state.room = 'All'; state.type = 'On sale'; renderShop(); });

  /* ---------- shop ---------- */
  const state = { room: 'All', type: 'All', sort: 'featured' };
  const grid = $('[data-grid]'), chipsEl = $('[data-chips]'), results = $('[data-results]');
  const typeOrder = ['Sofas', 'Chairs', 'Tables', 'Storage', 'Dining Sets', 'Dining Chairs', 'Serving', 'Beds', 'Bedside & Chests'];

  function renderShop() {
    const inRoom = PRODUCTS.filter(p => state.room === 'All' || p.room === state.room);
    const types = typeOrder.filter(t => inRoom.some(p => p.type === t));
    if (state.type !== 'All' && state.type !== 'On sale' && !types.includes(state.type)) state.type = 'All';
    const saleCount = inRoom.filter(isSale).length;
    chipsEl.innerHTML = [['All', inRoom.length], ...types.map(t => [t, inRoom.filter(p => p.type === t).length]), ...(saleCount ? [['On sale', saleCount]] : [])]
      .map(([t, n]) => `<button class="chip ${state.type === t ? 'is-active' : ''}" data-type="${t}" aria-pressed="${state.type === t}">${t} <span>${n}</span></button>`).join('');
    let list = inRoom.filter(p => state.type === 'All' || (state.type === 'On sale' ? isSale(p) : p.type === state.type));
    if (state.sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === 'za') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (state.sort === 'price') list = [...list].sort((a, b) => (b.price > 0) - (a.price > 0) || a.price - b.price);
    results.textContent = `Showing ${list.length} of ${PRODUCTS.length} pieces`;
    grid.innerHTML = list.length ? list.map((p, i) => card(p, Math.min(i, 12))).join('') : '<p class="empty">No pieces match this filter yet.</p>';
    $$('.tab').forEach(t => { const on = t.dataset.room === state.room; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => { state.room = t.dataset.room; state.type = 'All'; renderShop(); }));
  chipsEl.addEventListener('click', e => { const c = e.target.closest('[data-type]'); if (c) { state.type = c.dataset.type; renderShop(); } });
  $('[data-sort]').addEventListener('change', e => { state.sort = e.target.value; renderShop(); });
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-room-link]');
    if (l) { state.room = l.dataset.roomLink; state.type = 'All'; renderShop(); }
  });
  renderShop();

  /* ---------- overlays ---------- */
  const scrim = $('[data-scrim]');
  let openEl = null, lastFocus = null;
  function open(id) {
    if (openEl) close(true);
    const el = document.getElementById(id); if (!el) return;
    lastFocus = document.activeElement;
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    if (!el.classList.contains('search')) scrim.classList.add('is-on');
    document.body.classList.add('is-locked'); openEl = el;
    if (id === 'cart') renderCart();
    if (id === 'wishlist') renderWish();
    setTimeout(() => (el.querySelector('input,[data-close]') || el).focus({ preventScroll: true }), 60);
  }
  function close(silent) {
    if (!openEl) return;
    openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-on'); document.body.classList.remove('is-locked');
    openEl = null; if (!silent && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); return; }
    if (e.target.closest('[data-close]')) close();
    else if (e.target.classList.contains('modal')) close();
  });
  scrim.addEventListener('click', () => close());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === '/' && !openEl && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open('search'); }
    if (e.key === 'Enter' && e.target.matches('.card__name')) quick(+e.target.dataset.quickOpen);
  });

  /* ---------- quick view ---------- */
  function quick(id) {
    const p = byId[id]; if (!p) return;
    const wished = wish.includes(p.id);
    $('[data-quick]').innerHTML = `
      <div class="quick">
        <div class="quick__gallery">
          <div class="quick__main"><img src="${p.images[0]}" alt="${esc(p.name)}" data-qmain></div>
          ${p.images.length > 1 ? `<div class="quick__thumbs">${p.images.map((s, i) => `<button class="${i ? '' : 'is-active'}" data-qthumb="${s}" aria-label="View image ${i + 1}"><img src="${s}" alt=""></button>`).join('')}</div>` : ''}
        </div>
        <div class="quick__info">
          <p class="eyebrow">${esc(p.room === 'Living' ? 'Living Room' : p.room === 'Dining' ? 'Dining Room' : 'Bedroom')} · ${esc(p.type)}</p>
          <h2>${esc(p.name)}</h2>
          ${priceHTML(p)}
          <p>${esc(p.desc)}</p>
          ${p.specs.length ? `<dl class="specs">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
          <div class="quick__actions">
            <div class="qty" data-qqty><button data-d="-1" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>1</span><button data-d="1" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
            <button class="btn btn--dark" data-add="${p.id}" data-add-qty>${p.price ? 'Add to cart' : 'Add to enquiry'}</button>
            <button class="icon-btn icon-btn--ring card__wish ${wished ? 'is-on' : ''}" style="position:static" data-wish="${p.id}" aria-pressed="${wished}" aria-label="Save to wishlist"><svg><use href="#i-heart"/></svg></button>
          </div>
          <a class="btn btn--ghost btn--block" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello Woodberry, I'm interested in the ${p.name}. Could you share price, availability and fabric options?`)}"><svg><use href="#i-wa"/></svg>Ask on WhatsApp</a>
          <div class="quick__perks"><span><svg><use href="#i-truck"/></svg>Free delivery</span><span><svg><use href="#i-shield"/></svg>10-year warranty</span><span><svg><use href="#i-pin"/></svg>See it at Kilimani Mall</span></div>
        </div>
      </div>`;
    open('quick');
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-quick-open]'); if (q) { quick(+q.dataset.quickOpen); return; }
    const t = e.target.closest('[data-qthumb]');
    if (t) { const m = $('[data-qmain]'); m.src = t.dataset.qthumb; m.style.animation = 'none'; void m.offsetWidth; m.style.animation = ''; $$('[data-qthumb]').forEach(b => b.classList.toggle('is-active', b === t)); }
    const d = e.target.closest('[data-qqty] [data-d]');
    if (d) { const s = d.parentElement.querySelector('span'); s.textContent = Math.max(1, Math.min(20, +s.textContent + +d.dataset.d)); }
  });

  /* ---------- cart ---------- */
  function saveCart() { store.set('cart', cart); updateBadges(); }
  function addToCart(id, qty = 1, fromEl) {
    const line = cart.find(l => l.id === id);
    line ? (line.qty = Math.min(20, line.qty + qty)) : cart.push({ id, qty });
    saveCart(); bump('cart'); flyFrom(fromEl, byId[id]);
    toast(byId[id], byId[id].price ? 'added to your cart' : 'added to your enquiry list');
    if (openEl && openEl.id === 'cart') renderCart();
  }
  function renderCart() {
    const body = $('[data-cart-items]'), foot = $('[data-cart-foot]');
    if (!cart.length) {
      body.innerHTML = `<div class="drawer-empty"><svg><use href="#i-bag"/></svg><p>Your cart is empty.</p></div>`;
      foot.innerHTML = `<a href="#shop" class="btn btn--dark btn--block" data-close>Browse the shop</a>`; return;
    }
    body.innerHTML = cart.map(l => { const p = byId[l.id]; return `
      <div class="line">
        <img src="${p.images[0]}" alt="">
        <div><div class="line__name">${esc(p.name)}</div>${priceHTML(p)}
          <div class="qty"><button data-cq="${p.id}" data-d="-1" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-cq="${p.id}" data-d="1" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div></div>
        <button class="icon-btn line__rm" data-rm="${p.id}" aria-label="Remove ${esc(p.name)}"><svg><use href="#i-close"/></svg></button>
      </div>`; }).join('');
    const priced = cart.filter(l => byId[l.id].price);
    const total = priced.reduce((s, l) => s + byId[l.id].price * l.qty, 0);
    const ask = cart.length - priced.length;
    foot.innerHTML = `
      <div class="sum"><span>Subtotal${ask ? ' (priced items)' : ''}</span><strong>${total ? fmt(total) : '—'}</strong></div>
      ${ask ? `<p class="note">${ask} item${ask > 1 ? 's are' : ' is'} priced on request — we'll confirm by WhatsApp.</p>` : '<p class="note">Free delivery. Final quote confirmed on WhatsApp.</p>'}
      <button class="btn btn--dark btn--block" data-checkout><svg><use href="#i-wa"/></svg>Order via WhatsApp</button>`;
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) {
      const qEl = a.hasAttribute('data-add-qty') && $('[data-qqty] span');
      addToCart(+a.dataset.add, qEl ? +qEl.textContent : 1, a.closest('.card,.quick')?.querySelector('img'));
      return;
    }
    const cq = e.target.closest('[data-cq]');
    if (cq) { const l = cart.find(x => x.id === +cq.dataset.cq); l.qty += +cq.dataset.d; if (l.qty < 1) cart = cart.filter(x => x !== l); saveCart(); renderCart(); }
    const rm = e.target.closest('[data-rm]');
    if (rm) { cart = cart.filter(x => x.id !== +rm.dataset.rm); saveCart(); renderCart(); }
    if (e.target.closest('[data-checkout]')) {
      const lines = cart.map(l => { const p = byId[l.id]; return `• ${l.qty} × ${p.name} — ${p.price ? fmt(p.price * l.qty) : 'price on request'}`; });
      const total = cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0);
      const msg = `Hello Woodberry, I'd like to order:\n${lines.join('\n')}${total ? `\n\nSubtotal (priced items): ${fmt(total)}` : ''}\n\nPlease confirm availability and delivery.`;
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    }
  });

  /* ---------- wishlist ---------- */
  function renderWish() {
    const body = $('[data-wish-items]');
    body.innerHTML = wish.length ? wish.map(id => { const p = byId[id]; return `
      <div class="line">
        <img src="${p.images[0]}" alt="">
        <div><div class="line__name">${esc(p.name)}</div>${priceHTML(p)}
          <div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn--dark btn--sm" data-add="${p.id}">${p.price ? 'Add to cart' : 'Enquire'}</button></div></div>
        <button class="icon-btn line__rm" data-wish="${p.id}" aria-label="Remove"><svg><use href="#i-close"/></svg></button>
      </div>`; }).join('')
      : `<div class="drawer-empty"><svg><use href="#i-heart"/></svg><p>Save pieces you love and find them here later.</p></div>`;
  }
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]'); if (!w) return;
    const id = +w.dataset.wish, on = !wish.includes(id);
    wish = on ? [...wish, id] : wish.filter(x => x !== id);
    store.set('wish', wish); updateBadges(); if (on) bump('wish');
    $$(`[data-wish="${id}"]`).forEach(b => { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    if (openEl && openEl.id === 'wishlist') renderWish();
  });

  function updateBadges() {
    const c = cart.reduce((s, l) => s + l.qty, 0);
    [['cart', c], ['wish', wish.length]].forEach(([k, n]) => { const b = $(`[data-count="${k}"]`); b.textContent = n; b.classList.toggle('is-on', n > 0); });
  }
  function bump(k) { const b = $(`[data-count="${k}"]`); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  updateBadges();

  function flyFrom(img, p) {
    if (reduceMotion || !img) return;
    const target = $('[data-open="cart"]').getBoundingClientRect(), r = img.getBoundingClientRect();
    if (!r.width) return;
    const f = document.createElement('img'); f.src = p.images[0]; f.className = 'fly';
    f.style.left = r.left + r.width / 2 - 40 + 'px'; f.style.top = r.top + r.height / 2 - 40 + 'px';
    document.body.append(f);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      f.style.transform = `translate(${target.left + target.width / 2 - (r.left + r.width / 2)}px, ${target.top + target.height / 2 - (r.top + r.height / 2)}px) scale(.15)`;
      f.style.opacity = '.4';
    }));
    setTimeout(() => f.remove(), 850);
  }

  /* ---------- toast ---------- */
  const toastEl = $('[data-toast]'); let toastT;
  function toast(p, msg) {
    toastEl.innerHTML = p ? `<img src="${p.images[0]}" alt=""><span><b>${esc(p.name)}</b> ${msg}</span><button data-open="cart">View</button>` : `<span>${msg}</span>`;
    if (!p) toastEl.style.paddingLeft = '18px'; else toastEl.style.paddingLeft = '';
    toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  }

  /* ---------- search ---------- */
  const sIn = $('[data-search-input]'), sOut = $('[data-search-results]');
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) { sOut.innerHTML = ''; return; }
    const words = q.split(/\s+/);
    const hits = PRODUCTS.filter(p => { const hay = (p.name + ' ' + p.type + ' ' + p.room + ' ' + p.desc).toLowerCase(); return words.every(w => hay.includes(w)); });
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    sOut.innerHTML = hits.length ? hits.map(p => `
      <button class="hit" data-quick-open="${p.id}"><img src="${p.images[0]}" alt="" loading="lazy">
        <span><b>${esc(p.name).replace(re, '<mark>$1</mark>')}</b><small>${esc(p.type)} · ${p.price ? fmt(p.price) : 'Price on request'}</small></span></button>`).join('')
      : `<p class="note">No pieces found for “${esc(q)}”. Try “sofa”, “bed” or “dining”.</p>`;
  }
  sIn.addEventListener('input', () => search(sIn.value));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { sIn.value = b.dataset.q; search(b.dataset.q); sIn.focus(); }));

  /* ---------- newsletter ---------- */
  $$('[data-newsletter]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); f.reset(); store.set('promo', 'done');
    if (openEl && openEl.id === 'promo') close();
    toast(null, 'Thank you — you’re on the list. Watch your inbox for your 10% code.');
  }));
  if (!store.get('promo', null)) setTimeout(() => { if (!openEl) { open('promo'); store.set('promo', 'seen'); } }, 12000);

  /* ---------- reveal / parallax / countup ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  const counters = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; counters.unobserve(e.target);
    const el = e.target, end = +el.dataset.countup, start = end > 1000 ? end - 30 : 0, t0 = performance.now(), dur = 1400;
    if (reduceMotion) return;
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-countup]').forEach(el => counters.observe(el));
  const pieces = $('[data-countup="35"]'); if (pieces) { pieces.dataset.countup = PRODUCTS.length; pieces.textContent = PRODUCTS.length; }

  if (!reduceMotion) {
    const par = $$('[data-parallax]'); let ticking = false;
    const run = () => {
      const vh = innerHeight;
      par.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const k = (r.top + r.height / 2 - vh / 2) * +el.dataset.parallax; el.style.transform = `translate3d(0, ${-k}px, 0)`; });
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true }); run();
  }
})();
