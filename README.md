# EazygoX — HTML5 mock-up

A static, clickable prototype of the EazygoX storefront. Plain HTML, CSS and JavaScript: no build step, no server, no external images. It mirrors the design system of the Next.js app (red `#EB0023`, dark `#1A1A1A`, Barlow type, MUI-style cards).

## View it

Open `index.html` in a browser (double-click works), or serve the folder:

```bash
cd mockup
python3 -m http.server 8080   # http://localhost:8080
```

## Pages

| File | What it shows |
|------|---------------|
| `index.html` | Hero slider, category bar, trending products, sale banner, new arrivals, feature strip |
| `shop.html` | Search, category / color / sort filters, category chips, responsive grid. Supports `?category=Phones`, `?filter=new`, `?filter=sale`, `?q=...` |
| `product.html?id=p1` | Gallery, color variants, quantity, add to cart / buy now, description and specs tabs, related products |
| `cart.html` | Quantity controls, remove, coupon (`EAZY10` = 10% off), order summary |
| `checkout.html` | 3-step flow (shipping, payment, confirm) with validation and an order confirmation |
| `wishlist.html` | Saved products |

Shared across pages: sticky navbar with search and live cart / wishlist badges, mobile drawer, Sign In / Register modal (fake, no backend), footer, and a floating **AI assistant** chat widget with canned replies.

## How it works

- `js/data.js` holds 12 sample products and generates the product art as inline SVG (colors follow the selected variant).
- `js/app.js` renders the shared header / footer and each page. Cart, wishlist, coupon and "signed-in" state live in `localStorage` only. The first visit seeds a demo cart and wishlist.
- `css/styles.css` holds the design tokens (`:root` variables) and all components.
- Barlow is loaded from Google Fonts; offline it falls back to the system sans-serif.

This is a mock-up: no real orders, payments or accounts. Do not enter real card details.
