# Woodberry Limited: modern rebuild

A static rebuild of woodberrylimited.com. It needs no build step and no dependencies. Open `index.html` or serve the folder from GitHub Pages.

```
woodberry/
├── index.html            Home / landing page
├── shop.html             Shop: all products with room tabs, type filters and sort
│                         (shop.html?room=Living | Dining | Bedroom, ?type=On%20sale)
├── assets/js/layout.js   Shared header, footer, menus, cart, search and pop-ups.
│                         Navigation and contact details live here (edit once)
├── assets/js/products.js Product catalogue (35 items from the live WooCommerce store)
├── assets/js/app.js      Interactions: hero slider, shop-the-look collections,
│                         shop filters, quick view, cart, wishlist, search
├── assets/css/style.css  Design tokens (colours and fonts in :root) and all styles
└── assets/img/           Optimized WebP images (logo, rooms, products/, brands/, stories/)
```

## Home page sections (same order as the live site)
1. Hero slideshow: Dining, Living, Bedroom, Home
2. Values strip
3. Our collections: a tab per room, with hotspots on the room photo that open each product
4. Spring Sale: built automatically from products that have a sale price
5. Featured Brands: Arhause, Josepe Casa, La Casa Mia
6. Curated for Your Home
7. Kilimani showroom (address, hours, directions, book a visit)
8. Delivery, warranty and materials promise
9. Fresh On Stories (three blog posts)
10. Newsletter and contact

## Editing
- **Products:** `assets/js/products.js`. A `price` of `0` shows "Price on request". When `regular` is higher than `price`, the product is on sale.
- **Collections hotspots:** the `LOOKS` list in `assets/js/app.js`. Each spot is `[product name, left %, top %]`.
- **Navigation, phone, email, hours:** `assets/js/layout.js`.

## Checkout
The cart is saved in the browser. "Order via WhatsApp" opens a chat with +254 701 000 900, pre-filled with the order. The newsletter forms only show a thank-you message for now and are not connected to a mailing list yet.
