/* Woodberry — Design 2 motion layer.
   Uses GSAP + ScrollTrigger when available; otherwise (or with reduced motion)
   every section still renders fully, just without scroll-driven animation. */
(() => {
  'use strict';
  const WB = window.WB;
  if (!WB) return;
  const { PRODUCTS, byName, card, priceHTML, isSale, pct, esc } = WB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = !reduce && window.gsap && window.ScrollTrigger ? window.gsap : null;
  const ST = G ? window.ScrollTrigger : null;
  document.documentElement.classList.add(G ? 'js-motion' : 'no-motion');
  if (G) G.registerPlugin(ST);

  /* ---------- helpers ---------- */
  const splitWords = el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
    return $$('.w', el);
  };

  /* ---------- 1. film hero ---------- */
  const shots = $$('.film__shot');
  if (shots.length) {
    const labels = ['Dining Room', 'Living Room', 'Bedroom', 'The Home Collection'];
    const bars = $('[data-film-bars]'), idx = $('[data-film-index]'), kicker = $('[data-film-kicker]');
    bars.innerHTML = shots.map(() => '<i></i>').join('');
    const barEls = $$('i', bars);
    let cur = 0, timer;
    const show = n => {
      shots.forEach((s, i) => s.classList.toggle('is-on', i === n));
      barEls.forEach((b, i) => { b.classList.remove('is-on'); b.classList.toggle('is-done', i < n); });
      void bars.offsetWidth; barEls[n].classList.add('is-on');
      idx.textContent = String(n + 1).padStart(2, '0');
      kicker.textContent = labels[n];
      cur = n;
      clearTimeout(timer); if (!reduce) timer = setTimeout(() => show((cur + 1) % shots.length), 6000);
    };
    show(0);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(timer); else show(cur); });

    const title = $('[data-split]');
    const words = splitWords(title);
    if (G) {
      G.from(words.map(w => w.firstChild), { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .07, delay: .15 });
      G.from('.film__row, .film__hud, .film__content .kicker', { opacity: 0, y: 24, duration: 1, ease: 'power3.out', delay: .7, stagger: .1 });
      G.to('[data-film-frame]', { scale: .9, borderRadius: 22, ease: 'none', scrollTrigger: { trigger: '.film', start: 'top 80', end: 'bottom top', scrub: true } });
      G.to('.film__content', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.film', start: 'top 80', end: '70% top', scrub: true } });
    }
  }

  /* ---------- 2. tickers: speed up with scroll, follow scroll direction ---------- */
  const tickers = $$('[data-ticker]').map(row => {
    row.innerHTML += row.innerHTML; // seamless loop
    return { row, dir: +row.dataset.ticker, x: 0 };
  });
  if (G && tickers.length) {
    let boost = 0, scrollDir = 1;
    ST.create({ onUpdate: self => { boost = Math.min(Math.abs(self.getVelocity()) / 220, 14); scrollDir = self.direction; } });
    G.ticker.add((_, dt) => {
      tickers.forEach(t => {
        const half = t.row.scrollWidth / 2;
        t.x -= (0.6 + boost) * t.dir * scrollDir * (dt / 16.7);
        if (t.x <= -half) t.x += half;
        if (t.x > 0) t.x -= half;
        t.row.style.transform = `translate3d(${t.x}px,0,0)`;
      });
      boost *= 0.92;
    });
  }

  /* ---------- 3. statement words light up ---------- */
  const st = $('[data-words]');
  if (st) {
    const ws = splitWords(st);
    if (G) ST.create({ trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: self => { const n = Math.round(self.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('is-lit', i < n)); } });
  }

  /* ---------- counters ---------- */
  $$('[data-count]').forEach(el => {
    if (!G) return;
    const end = +el.dataset.count, from = +(el.dataset.from || 0), o = { v: from };
    el.textContent = from;
    ST.create({ trigger: el, start: 'top 90%', once: true,
      onEnter: () => G.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); } }) });
  });
  $$('[data-room-count]').forEach(el => { el.textContent = PRODUCTS.filter(p => p.room === el.dataset.roomCount).length + ' pieces'; });

  /* ---------- 4. horizontal rooms ---------- */
  const hs = $('[data-hscroll]'), track = $('[data-htrack]'), hbar = $('[data-hprogress]');
  if (hs && G) {
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hs, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true,
      onUpdate: self => { hbar.style.transform = `scaleX(${self.progress})`; } } });
    $$('.panel img', track).forEach(img => G.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: hs, start: 'top top', end: 'bottom bottom', scrub: true } }));
  }

  /* ---------- 5. spotlight ---------- */
  const spot = $('[data-spot]');
  if (spot) {
    const items = ['Oxford Luxury Loveseat', 'Regency Dining Set 10-piece dining set', 'Cambridge Heritage Panel Bed', 'Aurelia Console'].map(n => byName[n]).filter(Boolean);
    const imgs = $('[data-spot-imgs]'), dots = $('[data-spot-dots]');
    imgs.innerHTML = items.map(p => `<img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">`).join('');
    dots.innerHTML = items.map((p, i) => `<li data-i="${i}" title="${esc(p.name)}"></li>`).join('');
    const imgEls = $$('img', imgs), dotEls = $$('li', dots);
    const quickBtn = $('[data-spot-quick]'), addBtn = $('[data-spot-add]');
    let cur = -1;
    const set = i => {
      if (i === cur) return;
      const p = items[i], first = cur < 0;
      cur = i;
      imgEls.forEach((im, k) => { im.classList.toggle('is-on', k === i); im.classList.toggle('is-past', k < i); });
      dotEls.forEach((d, k) => d.classList.toggle('is-on', k === i));
      const apply = () => {
        $('[data-spot-n]').textContent = String(i + 1).padStart(2, '0');
        $('[data-spot-name]').textContent = p.name;
        $('[data-spot-type]').textContent = `${p.room === 'Living' ? 'Living Room' : p.room === 'Dining' ? 'Dining Room' : 'Bedroom'} · ${p.type}`;
        $('[data-spot-desc]').textContent = p.desc.split(/(?<=\.)\s/)[0];
        $('[data-spot-price]').innerHTML = priceHTML(p);
        quickBtn.dataset.quickOpen = p.id; addBtn.dataset.add = p.id;
        addBtn.textContent = p.price ? 'Add to cart' : 'Add to enquiry';
        spot.classList.remove('is-swap');
      };
      if (first) apply(); else { spot.classList.add('is-swap'); setTimeout(apply, 250); }
    };
    set(0);
    if (G) {
      const trig = ST.create({ trigger: spot, start: 'top top', end: 'bottom bottom', onUpdate: self => set(Math.min(items.length - 1, Math.floor(self.progress * items.length * 0.999))) });
      dots.addEventListener('click', e => { const d = e.target.closest('li'); if (d) scrollTo({ top: trig.start + (trig.end - trig.start) * ((+d.dataset.i + .5) / items.length) }); });
    } else {
      dots.addEventListener('click', e => { const d = e.target.closest('li'); if (d) set(+d.dataset.i); });
      imgs.addEventListener('click', () => set((cur + 1) % items.length));
    }
  }

  /* ---------- 6. sale deals ---------- */
  const deals = $('[data-deals2]');
  if (deals) deals.innerHTML = PRODUCTS.filter(isSale).map(p => `
    <button class="deal2" data-quick-open="${p.id}"><img src="${p.images[0]}" alt="" loading="lazy">
      <span><b>${esc(p.name)}</b>${priceHTML(p)}</span><em>−${pct(p)}%</em></button>`).join('');

  /* ---------- 7. featured picks with tabs ---------- */
  const picks = $('[data-picks]'), ptabs = $('[data-picks-tabs]');
  if (picks) {
    const allPicks = ['Oxford Luxury Loveseat', 'Regency Dining Set 10-piece dining set', 'Cambridge Heritage Panel Bed', 'Aurelia Console', 'Kensington Heritage Lounge Chair', 'Serving Trolley', 'Grand Panel Bed', 'Victoria Royale Chaise Lounge'];
    const render = r => {
      const list = r === 'All' ? allPicks.map(n => byName[n]).filter(Boolean) : PRODUCTS.filter(p => p.room === r).slice(0, 8);
      picks.innerHTML = list.map((p, i) => card(p, i)).join('');
    };
    ptabs.addEventListener('click', e => {
      const b = e.target.closest('[data-r]'); if (!b) return;
      $$('[data-r]', ptabs).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
      render(b.dataset.r);
    });
    render('All');
  }

  /* ---------- 8. clip reveals, section fades ---------- */
  if (G) {
    $$('[data-clip]').forEach(el => {
      G.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 88%' } });
      G.from($('img', el), { scale: 1.3, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    $$('.sechead, .h2:not(.film__title), .promise2 > div, .figures > div, .show2__grid > *, .cta2__grid > *, .sale2__grid > *').forEach(el => {
      G.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    G.from('.picks2 .grid', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.picks2 .grid', start: 'top 90%' } });

    /* ---------- 9. showroom opens up ---------- */
    const media = $('[data-expand]');
    if (media) {
      G.to(media, { width: '100%', borderRadius: 0, ease: 'none', scrollTrigger: { trigger: media, start: 'top 95%', end: 'top 15%', scrub: true } });
      G.fromTo($('img', media), { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
    addEventListener('load', () => ST.refresh());
  }
})();
