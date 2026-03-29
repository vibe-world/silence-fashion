# SILENCE — High-End Fashion Editorial

A production-ready, full-stack fashion eCommerce platform built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Zustand.

## 🎯 Project Overview

SILENCE is a premium fashion eCommerce website featuring:

- **9 fully functional pages** with complete routing
- **Global cart management** with persistent state
- **Responsive design** across all breakpoints
- **Premium animations** using Framer Motion
- **Type-safe codebase** with TypeScript
- **Modern design system** based on quiet luxury aesthetics

## 🚀 Quick Start

### Installation

```bash
cd silence-fashion
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
silence-fashion/
├── app/                    # Next.js App Router pages
│   ├── (root)/            # Homepage
│   ├── shop/              # Product listing page
│   ├── product/[slug]/    # Dynamic product detail pages
│   ├── collections/       # Collections overview
│   │   └── [name]/        # Individual collection pages
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout flow
│   ├── account/           # User account dashboard
│   ├── about/             # Brand story page
│   ├── contact/           # Contact form
│   ├── layout.tsx         # Global layout with nav & footer
│   └── globals.css        # Global styles & Tailwind config
│
├── components/
│   ├── layout/           # Layout components
│   │   ├── Navbar.tsx    # Sticky header with scroll behavior
│   │   ├── Footer.tsx    # Persistent footer
│   │   ├── MobileMenu.tsx # Mobile drawer menu
│   │   └── CartDrawer.tsx # Cart slide-in drawer
│   │
│   ├── sections/         # Homepage sections
│   │   ├── Hero.tsx      # Split-screen hero
│   │   ├── ProductStrip.tsx # Horizontal scroll products
│   │   ├── EditorialBlock.tsx # Sustainability section
│   │   └── AsymmetricGrid.tsx # Grid-breaking product layout
│   │
│   └── ui/               # Reusable UI components
│       ├── Button.tsx    # Primary/secondary button variants
│       ├── Input.tsx     # Underline-style input fields
│       └── ProductCard.tsx # Product card with hover states
│
├── lib/
│   ├── data.ts           # Mock product & collection data
│   └── utils.ts          # Utility functions (cn, formatPrice)
│
├── store/
│   ├── useCartStore.ts   # Zustand cart state (persistent)
│   └── useUIStore.ts     # UI state (menus, drawers)
│
├── types/
│   └── index.ts          # TypeScript type definitions
│
└── public/               # Static assets
```

## 🛣️ Routes

All routes are fully functional with proper Next.js `<Link>` navigation:

- `/` → Homepage (Hero, Product Strip, Editorial, Asymmetric Grid)
- `/shop` → Product grid with category filters
- `/product/[slug]` → Product detail with image gallery, size selection, add to cart
- `/collections` → Collections overview
- `/collections/[name]` → Individual collection with products
- `/cart` → Cart page with quantity controls
- `/checkout` → Multi-step checkout (shipping, payment)
- `/account` → User account dashboard
- `/about` → Brand story and values
- `/contact` → Contact form with info

## 🎨 Design System

### Colors

Based on the "quiet luxury" aesthetic with absolute contrast:

- **Primary**: `#000000` (Black - high authority)
- **Surface**: `#f9f9f9` (Light background)
- **Secondary**: `#685c53` (Champagne Earth)
- **Tertiary**: `#373d33` (Sage Charcoal)

### Typography

- **Headlines**: Noto Serif (italic, bold, avant-garde)
- **Body/Labels**: Inter (light, spaced-out, clean)

### Key Principles

- **Zero borders** - Use tonal layering instead
- **Asymmetry** - Break the grid intentionally
- **Whitespace** - Generous spacing throughout
- **Sharp corners** - 0px border radius for precision

## 🛒 State Management

### Cart Store (Zustand + Persist)

```typescript
const { items, addItem, removeItem, updateQuantity, getTotal } = useCartStore();
```

Features:
- Add products with size selection
- Update quantities
- Remove items
- Persistent state (localStorage)
- Total calculation

### UI Store (Zustand)

```typescript
const { isMobileMenuOpen, toggleMobileMenu, openCartDrawer } = useUIStore();
```

Features:
- Mobile menu state
- Cart drawer state
- Global UI controls

## ✨ Animations

Implemented with Framer Motion:

- **Page transitions**: Subtle fade on route changes
- **Scroll reveals**: Fade + translate on scroll into view
- **Hover effects**: Smooth scale/opacity on product cards
- **Drawer animations**: Slide-in/out for cart and menu
- **Image transitions**: Hover state swaps for product cards

All animations are:
- **Minimal** - Premium, not distracting
- **Smooth** - GPU-accelerated
- **Fast** - Sub-500ms durations

## 📱 Responsive Design

Mobile-first approach with intelligent breakpoints:

- **Mobile**: 1 column, stacked layout
- **Tablet (md)**: 2 columns, condensed nav
- **Desktop (lg)**: 3-4 columns, full nav
- **Wide (xl)**: Optimized spacing

## 🧩 Key Features

### Navbar
- Transparent → solid on scroll
- Cart badge shows item count
- Mobile hamburger menu
- All links functional

### Product Cards
- Image swap on hover
- Link to product detail page
- Price display
- Label badges (Limited Edition, etc.)

### Cart System
- Global cart accessible from any page
- Persistent across sessions
- Quantity controls
- Remove items
- Total calculation

### Checkout
- Multi-step form (shipping → payment)
- Validation on inputs
- Demo mode (no real payment)

## 🔧 Technologies

- **Next.js 15** - App Router, Server Components
- **TypeScript** - Full type safety
- **Tailwind CSS v4** - Utility-first styling with CSS-based config
- **Framer Motion** - Declarative animations
- **Zustand** - Lightweight state management
- **next/image** - Optimized image loading
- **next/font** - Automatic font optimization

## 📦 Data Structure

### Product Type
```typescript
{
  id: string;
  name: string;
  slug: string;
  price: number;
  images: { main: string; hover: string };
  description: string;
  category: string;
  collection?: string;
  sizes: string[];
  inStock: boolean;
  label?: string;
}
```

### Collection Type
```typescript
{
  name: string;
  slug: string;
  description: string;
  season: string;
  image: string;
  productIds: string[];
}
```

## 🎯 Performance Optimizations

- **Image optimization**: next/image with proper sizing
- **Font optimization**: next/font for custom fonts
- **Code splitting**: Automatic with App Router
- **Dynamic imports**: For heavy components (cart, menu)
- **Lazy loading**: Images load as they enter viewport

## 🔐 Environment Variables

No environment variables required for demo. For production:

```env
# Add these when integrating real services
NEXT_PUBLIC_STRIPE_KEY=
STRIPE_SECRET_KEY=
DATABASE_URL=
```

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm run build
# Deploy to Vercel via Git integration
```

### Other Platforms

```bash
npm run build
npm start
```

Compatible with any Node.js hosting platform.

## 📝 Notes

- This is a demo with mock data
- No real payment processing (placeholder only)
- Images are hosted on Google Cloud (for demo purposes)
- Cart persists in localStorage
- No backend/database required for demo

## 🎓 Learning Highlights

This project demonstrates:

- ✅ Next.js 15 App Router architecture
- ✅ TypeScript best practices
- ✅ Tailwind CSS v4 CSS-based theming
- ✅ Global state management with Zustand
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design patterns
- ✅ Component composition
- ✅ Clean code architecture

## 📄 License

This project is for educational/portfolio purposes.

---

**Built with precision. Designed with silence.**
