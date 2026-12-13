<div align="center">

# lumé.

### Quiet luxury, everyday wear.

A complete e-commerce front end built from a five-screen Figma design —<br />
from product discovery to a persistent cart and demo checkout.

[![Next.js](https://img.shields.io/badge/Next.js-App_Router-121210?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-Components_%26_Context-121210?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Design_System-121210?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-121210?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<!-- After deploying, replace PASTE_YOUR_VERCEL_LINK_HERE below with the real Vercel link. -->

### [🌐 Live Demo](https://lume-bice-one.vercel.app) · [Features](#features) · [Engineering Decisions](#engineering-decisions) · [Run Locally](#getting-started)

</div>

![Lumé fashion editorial](public/images/banners/hero-model.jpg)

## About the Project

Lumé is a fashion and lifestyle storefront with an editorial, quiet-luxury identity: warm cream surfaces, ink typography, a lime accent, generous spacing, and large rounded cards.

This is not a static landing page. The main shopping journey works end to end:

**Discover → Filter → Choose colour and size → Add to bag → Apply promo → Checkout → Confirmation**

The codebase is organized around reusable components, shared design tokens, separated product data, and one cart state used by every page — so the interface is ready to connect to a real API later without being rebuilt.

## At a Glance

| 5 complete screens | 8 products | 1 shared cart | Production build |
| :---: | :---: | :---: | :---: |
| Home, Shop, Product, Cart, Checkout | Filters, sorting, dynamic routes | Persistent across reloads | Verified with `npm run build` |

## What This Project Demonstrates

- Turning a Figma design into a consistent, responsive interface
- Building reusable React components instead of repeating UI
- Managing shared application state with React Context
- Handling real e-commerce logic: variants, quantities, promo codes, tax, shipping, and totals
- Creating dynamic routes with the Next.js App Router
- Separating data, state, components, and routes into a maintainable structure
- Knowing the boundary of a front-end demo and documenting it honestly

## Features

### Shopping experience

- Editorial homepage with categories, best sellers, sale section, and service benefits
- Shop filters for category, price, size, colour, and stock
- Active-filter chips, clear-all, sorting, and grid/list views
- Dynamic product pages at `/product/[id]`
- Product gallery, colour and size selection, quantity, accordions, reviews, and related products
- Quick add from product cards

### Cart and checkout

- Cart rows separated by product, colour, and size
- Quantity controls, remove, and save for later
- Cart persistence with `localStorage`
- Free-shipping progress and gift-wrapping option
- Working `LUME15` promo code for 15% off
- Shared totals across the Navbar, cart, and checkout
- Contact, delivery, shipping, and demo payment forms
- Order confirmation that clears the bag

### Design and interface

- One design system across all five screens
- Instrument Serif display type paired with Inter
- Reusable Navbar, Footer, ProductCard, and section components
- Local, organized product and banner imagery
- Responsive layouts for desktop, tablet, and mobile
- Clear empty-cart, invalid-promo, and confirmation states

## Pages

| Page | Purpose |
| --- | --- |
| **Homepage** | Introduces the brand and leads shoppers into categories and best sellers |
| **Shop** | Helps shoppers narrow eight products with filters and sorting |
| **Product Detail** | Shows the gallery, options, delivery details, reviews, and related products |
| **Cart** | Manages items and calculates the complete order total |
| **Checkout** | Collects delivery information and completes the demo order |

## Tech Stack

| Technology | Used for |
| --- | --- |
| **Next.js** | App Router, routes, images, and production build |
| **React** | Components, local state, and Context |
| **Tailwind CSS** | Design tokens and responsive styling |
| **Lucide React** | Consistent interface icons |
| **localStorage** | Cart persistence |
| **Vercel** | Deployment |

## Engineering Decisions

### One source of truth for the cart

Cart logic lives in `CartContext.jsx`. The Navbar count, product pages, cart, and checkout all read the same items and totals, so prices cannot drift between pages.

A cart row is identified by product ID, colour, and size. The same tote in two sizes correctly becomes two rows, while adding the exact same variant again increases its quantity.

### Design tokens before pages

Colours, fonts, borders, and container width were defined before the pages were built. Every screen uses the same system instead of inventing new values.

### Components by responsibility

Shared UI lives in `components/common`, page sections stay with their page, product data stays in `data`, and cart logic stays in `context`. A new developer can find the right file without searching the whole project.

### The right tool for the size of the problem

Product data is local and small, so the project uses clear arrays, filters, and Context instead of unnecessary libraries or complex data structures. The structure still leaves a clean path to an API and database.

### Honest demo scope

Lumé is a front-end project. Checkout is a demo: no real payment is processed and no card data is stored. Reviews, accounts, orders, and real payments belong to a future backend phase.

## Project Structure

```text
lume/
├── public/
│   └── images/
│       ├── banners/
│       ├── logo/
│       └── products/
└── src/
    ├── app/                 # Home, shop, product, cart, checkout routes
    ├── components/
    │   ├── cart/
    │   ├── checkout/
    │   ├── common/          # Navbar, Footer, ProductCard
    │   ├── home/
    │   ├── product/
    │   └── shop/
    ├── context/
    │   └── CartContext.jsx  # Items, totals, promo, persistence
    └── data/                # Products and product details
```

## Getting Started

```bash
npm install
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:3000`.

Verify the production build:

```bash
npm run build
npm run start
```

## Try the Complete Flow

1. Open the Shop and filter by category, colour, or size.
2. Open a product and choose a colour and size.
3. Add it to the bag, then reload the page — the bag remains.
4. Apply `LUME15` in the cart.
5. Complete checkout with test information and view the confirmation.

> Use test information only. Never enter a real card number in this demo.

## Roadmap

- [ ] Search suggestions
- [ ] New In and Sale filtered collections
- [ ] Backend API and database
- [ ] Customer accounts and saved reviews
- [ ] Real payment integration
- [ ] Admin product management

## Author

**Md Sabbir** — aspiring full-stack developer focused on clean front-end architecture, reusable components, and complete user flows.

<div align="center">

**Built with care, one screen at a time.**

</div>
