/* Woodberry Limited — shared page chrome (header, footer, drawers, modals).
   Edit navigation, contact details and footer links here once; every page uses it.
   Include right after <body>:  <script src="assets/js/layout.js"></script>
   app.js calls WBLayout.end() to add the footer and overlays. */
(() => {
  'use strict';
  const page = document.body.dataset.page || '';
  const params = new URLSearchParams(location.search);
  const room = page === 'shop' ? (params.get('room') || 'All') : '';
  const on = (cond) => (cond ? ' aria-current="page" class="is-current"' : '');

  const CONTACT = {
    address: 'Kilimani Mall, Tigoni Rd — Ground Floor',
    city: 'Nairobi',
    phone: '+254 701 000 900',
    tel: '+254701000900',
    whatsapp: '254701000900',
    email: 'info@woodberrylimited.com',
    hours: ['Monday – Saturday: 9am – 7pm', 'Sunday: 10am – 3pm']
  };
  window.WB_CONTACT = CONTACT;

  const sprite = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
  <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>
  <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
  <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M5 19 14 10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></symbol>
  <symbol id="i-hands" viewBox="0 0 24 24"><path d="M12 8.5C10.5 6 7 6.5 7 9c0 2.2 5 5 5 5s5-2.8 5-5c0-2.5-3.5-3-5-.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 14l4 5h6M21 14l-4 5h-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6l-7-3Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="6" cy="17.5" r="1.8" fill="var(--bg,#fff)" stroke="currentColor" stroke-width="1.4"/><circle cx="17" cy="17.5" r="1.8" fill="var(--bg,#fff)" stroke="currentColor" stroke-width="1.4"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
  <symbol id="i-ig" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></symbol>
  <symbol id="i-fb" viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" fill="currentColor"/></symbol>
  <symbol id="i-wa" viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2L9 8.5Z" fill="currentColor"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m12 6 1 2 2 .3-1.5 1.4.4 2.1L12 10.8l-1.9 1 .4-2.1L9 8.3l2-.3 1-2Z" fill="currentColor"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11 12 4l9 7M5 9.5V20h5v-5h4v5h5V9.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  <symbol id="i-pen" viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></symbol>
  <symbol id="i-orn" viewBox="0 0 120 16"><path d="M0 8h44M76 8h44" stroke="currentColor" stroke-width="1"/><path d="M60 2c3 3 3 9 0 12-3-3-3-9 0-12Z" fill="currentColor"/><path d="M60 8c-4-5-10-5-12 0 2 5 8 5 12 0Zm0 0c4-5 10-5 12 0-2 5-8 5-12 0Z" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="46" cy="8" r="1.4" fill="currentColor"/><circle cx="74" cy="8" r="1.4" fill="currentColor"/></symbol>
</svg>`;

  const notes = ['Mix, match &amp; save up to 40% on Spring-ready styles', `Visit us @ ${CONTACT.address}`, 'Free delivery on all orders', '10-year warranty on every piece'];
  const noteHTML = notes.map(n => `<span>${n}</span><span class="dot">◆</span>`).join('');

  const header = `
${sprite}
<div class="announce" role="region" aria-label="Announcements"><div class="announce__track">${noteHTML}${noteHTML}</div></div>
<header class="header" id="top">
  <div class="header__inner">
    <button class="icon-btn header__burger" data-open="menu" aria-label="Open menu"><svg><use href="#i-menu"/></svg></button>
    <nav class="nav nav--left" aria-label="Primary">
      <a href="shop.html?room=Living"${on(room === 'Living')}>Living Room</a>
      <a href="shop.html?room=Dining"${on(room === 'Dining')}>Dining Room</a>
      <a href="shop.html?room=Bedroom"${on(room === 'Bedroom')}>Bedroom</a>
      <a href="shop.html"${on(page === 'shop' && room === 'All')}>Shop</a>
    </nav>
    <a href="index.html" class="logo" aria-label="Woodberry Limited home"><img src="assets/img/logo.png" alt="Woodberry Limited" width="364" height="189"></a>
    <nav class="nav nav--right" aria-label="Secondary">
      <a href="index.html#showroom">Showroom</a>
      <a href="index.html#stories">Inspiration</a>
      <a href="index.html#contact">Contact</a>
    </nav>
    <div class="header__actions">
      <button class="icon-btn" data-open="search" aria-label="Search"><svg><use href="#i-search"/></svg></button>
      <button class="icon-btn" data-open="wishlist" aria-label="Wishlist"><svg><use href="#i-heart"/></svg><span class="badge" data-count="wish">0</span></button>
      <button class="icon-btn" data-open="cart" aria-label="Cart"><svg><use href="#i-bag"/></svg><span class="badge" data-count="cart">0</span></button>
    </div>
  </div>
</header>`;

  const footer = `
<footer class="footer">
  <div class="container footer__grid">
    <div class="footer__brand">
      <img src="assets/img/logo.png" alt="Woodberry Limited" width="182" height="95" loading="lazy">
      <p>Design for living, since 2020.</p>
      <div class="socials">
        <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><svg><use href="#i-ig"/></svg></a>
        <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><svg><use href="#i-fb"/></svg></a>
        <a href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg><use href="#i-wa"/></svg></a>
      </div>
    </div>
    <div>
      <h4>Woodberry Ltd</h4>
      <a href="index.html#collections">About</a><a href="index.html#showroom">Showroom</a><a href="index.html#brands">Brands</a><a href="index.html#curated">Services</a><a href="index.html#contact">Contact us</a>
    </div>
    <div>
      <h4>Shop</h4>
      <a href="shop.html?room=Living">Living room</a><a href="shop.html?room=Dining">Dining room</a><a href="shop.html?room=Bedroom">Bedroom</a><a href="shop.html?type=On%20sale">On sale</a><a href="shop.html">All furniture</a>
    </div>
    <div>
      <h4>Help &amp; support</h4>
      <a href="index.html#contact">Delivery &amp; returns</a><a href="index.html#contact">Track your order</a><a href="index.html#contact">Terms &amp; conditions</a><a href="index.html#contact">Privacy policy</a>
    </div>
    <div class="footer__contact">
      <h4>Get in touch</h4>
      <p><svg><use href="#i-pin"/></svg>${CONTACT.address}</p>
      <p><svg><use href="#i-clock"/></svg><span>${CONTACT.hours.join('<br>')}</span></p>
      <p><svg><use href="#i-mail"/></svg><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
      <p><svg><use href="#i-phone"/></svg><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a></p>
    </div>
  </div>
  <div class="container footer__base">
    <span>© ${new Date().getFullYear()} Woodberry Limited. All rights reserved.</span>
    <a href="#top" class="totop">Back to top <svg style="transform:rotate(-90deg)"><use href="#i-arrow"/></svg></a>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg><use href="#i-wa"/></svg></a>
<div class="scrim" data-scrim></div>

<aside class="drawer drawer--left" id="menu" aria-label="Menu" aria-hidden="true">
  <div class="drawer__head"><img src="assets/img/logo.png" alt="Woodberry" height="48"><button class="icon-btn" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button></div>
  <nav class="drawer__nav">
    <a href="index.html">Home</a>
    <a href="shop.html?room=Living">Living Room</a>
    <a href="shop.html?room=Dining">Dining Room</a>
    <a href="shop.html?room=Bedroom">Bedroom</a>
    <a href="shop.html">Shop all</a>
    <a href="index.html#showroom" data-close>Showroom</a>
    <a href="index.html#contact" data-close>Contact</a>
  </nav>
  <p class="drawer__foot">${CONTACT.address}<br><a href="tel:${CONTACT.tel}">${CONTACT.phone}</a></p>
</aside>

<aside class="drawer" id="cart" aria-label="Cart" aria-hidden="true">
  <div class="drawer__head"><h3>Your cart</h3><button class="icon-btn" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button></div>
  <div class="drawer__body" data-cart-items></div>
  <div class="drawer__foot drawer__foot--cart" data-cart-foot></div>
</aside>

<aside class="drawer" id="wishlist" aria-label="Wishlist" aria-hidden="true">
  <div class="drawer__head"><h3>Wishlist</h3><button class="icon-btn" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button></div>
  <div class="drawer__body" data-wish-items></div>
</aside>

<div class="search" id="search" aria-hidden="true" role="dialog" aria-label="Search products">
  <div class="search__bar container">
    <svg><use href="#i-search"/></svg>
    <input type="search" placeholder="What are you looking for?" data-search-input aria-label="Search products">
    <button class="icon-btn" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button>
  </div>
  <div class="container">
    <div class="search__suggest">Suggested: <button data-q="Sofa">Sofas</button><button data-q="Lounge">Lounge chairs</button><button data-q="Accent">Accent chairs</button><button data-q="Coffee">Coffee tables</button><button data-q="Bed">Beds</button></div>
    <div class="search__results" data-search-results></div>
  </div>
</div>

<div class="modal" id="quick" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Product details">
  <div class="modal__box">
    <button class="icon-btn modal__close" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <div class="modal__content" data-quick></div>
  </div>
</div>

<div class="modal modal--promo" id="promo" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Newsletter offer">
  <div class="modal__box promo">
    <button class="icon-btn modal__close" data-close aria-label="Close"><svg><use href="#i-close"/></svg></button>
    <img src="assets/img/hero-living.webp" alt="" loading="lazy">
    <div class="promo__body">
      <p class="eyebrow">Welcome</p>
      <h3>Sign up for an extra <strong>−10%</strong> on your first purchase.</h3>
      <form class="news__form" data-newsletter>
        <label class="sr-only" for="promo-email">Email</label>
        <input id="promo-email" type="email" placeholder="Your email" required>
        <button class="btn btn--dark" type="submit">Send</button>
      </form>
      <button class="link" data-close>No thanks</button>
    </div>
  </div>
</div>

<div class="toast" role="status" aria-live="polite" data-toast></div>`;

  // Header goes in immediately so there is no flash of an unstyled page.
  document.currentScript.insertAdjacentHTML('beforebegin', header);

  let ended = false;
  window.WBLayout = {
    end() { if (ended) return; ended = true; document.body.insertAdjacentHTML('beforeend', footer); }
  };
})();
