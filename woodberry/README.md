# Woodberry Limited: modern rebuild

A static rebuild of woodberrylimited.com. It needs no build step and no dependencies. Open `index.html` or serve the folder from GitHub Pages.

```
woodberry/
├── index.html            page markup and sections
├── assets/css/style.css  design tokens (colours and fonts in :root) and all styles
├── assets/js/products.js product catalogue (35 items from the live WooCommerce store)
├── assets/js/app.js      slider, shop filters, quick view, cart, wishlist, search
└── assets/img/           optimized WebP images (logo, lifestyle photos, products/)
```

## Editing products
Each entry in `assets/js/products.js` has `name`, `room` (Living / Dining / Bedroom), `type`, `price`, `regular`, `images`, `desc` and `specs`.
- A `price` of `0` shows "Price on request" with a WhatsApp enquiry instead of a price.
- When `regular` is higher than `price`, the product shows a sale badge and appears in the Spring Sale block.

## Checkout
The cart is saved in the browser (localStorage). "Order via WhatsApp" opens a chat with +254 701 000 900, pre-filled with the order. The newsletter forms only show a thank-you message for now. To store sign-ups, connect them to Mailchimp or Brevo, or to the existing WordPress or WooCommerce backend.
