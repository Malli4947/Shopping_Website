# 🛍️ Fashionly

A modern, fully responsive **fashion e-commerce website** built with **Next.js 14 (App Router)** and **Tailwind CSS** — inspired by Ajio, Zudio and Zara.

Everything is **static** (no backend / database). The product catalogue lives in
[`lib/products.js`](lib/products.js) with **24 items each for Men, Women and Kids (72 total)**.

## ✨ Features

- **Home page** — hero banner, category showcase, promo banners, perks bar, and curated product rows for Women / Men / Kids.
- **Category pages** (`/men`, `/women`, `/kids`) — banner, sub-category filter chips, and sorting (price, discount, rating).
- **Product detail page** (`/product/[id]`) — image gallery, color & size selection, quantity, related products.
- **Shopping bag** (`/cart`) — quantity controls, live order summary, savings, free-shipping logic, and an order-placed confirmation. Persisted to `localStorage`.
- **Responsive** header with mobile drawer, scrolling announcement bar, and live cart badge.
- SEO metadata per page and statically generated product routes.

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## 🗂️ Project structure

```
app/
  layout.js              # root layout (Header + Footer + CartProvider)
  page.js                # Home
  men|women|kids/page.js # category pages
  product/[id]/page.js   # product detail (static params)
  cart/page.js           # shopping bag + checkout
components/               # Header, Footer, Hero, ProductCard, etc.
context/CartContext.js    # cart state via useReducer + localStorage
lib/products.js           # static catalogue (Men / Women / Kids)
```

## 🖼️ Images

Placeholder images are served from `picsum.photos` (configured in
[`next.config.mjs`](next.config.mjs)). Swap the `image` field in
`lib/products.js` with your own asset URLs to use real product photos.

## 📞 Contact

**Arjun**
📧 arjun.lattupalli@gmail.com · 📱 +91 63044 34947
📍 Hyderabad, Telangana, India

---

© 2026 Fashionly. Built with Next.js & Tailwind CSS.
