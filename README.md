# ohp

A from-scratch clone of [take.app](https://take.app) — a no-code platform for spinning up beautiful storefronts that take orders on WhatsApp, Telegram, and Instagram.

Built with **Next.js 15 · Tailwind · Supabase · Framer Motion**.

```
ohp/
├── app/                          Routes (App Router)
│   ├── page.tsx                  Marketing landing page
│   ├── login/                    Phone OTP auth
│   ├── auth/                     OAuth callback + signout
│   ├── dashboard/                Seller dashboard
│   │   ├── page.tsx              Home overview + stats
│   │   ├── products/             Product list, create, edit
│   │   ├── orders/               Order list + detail with status pipeline
│   │   ├── customers/            Customer list
│   │   ├── analytics/            Revenue + top products + traffic
│   │   ├── storefront/           Theme + layout editor with live preview
│   │   └── settings/             Store, branding, payments, shipping, channels
│   └── [storeSlug]/              Public storefront (per store)
│       ├── page.tsx              Product grid
│       ├── p/[productId]/        Product detail
│       ├── cart/                 Cart
│       └── checkout/             4-step checkout → WhatsApp/Telegram handoff
├── components/
│   ├── ui/                       Design system (Button, Input, Card, Modal, …)
│   ├── marketing/                Landing page sections
│   ├── dashboard/                Sidebar, topbar, charts, forms
│   └── storefront/               Public store components
├── lib/
│   ├── supabase/                 Server + browser + middleware clients
│   ├── cart-store.ts             Zustand cart, persisted to localStorage
│   ├── demo/data.ts              Mock data for running without a backend
│   └── utils.ts                  cn, formatCurrency, slugify, …
├── supabase/
│   ├── migrations/0001_init.sql  Schema (stores, products, orders, …)
│   ├── migrations/0002_rls.sql   Row-Level Security
│   └── README.md                 Setup instructions
└── middleware.ts                 Auth gating
```

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

**No environment needed for the demo** — the app falls back to mock data when
`NEXT_PUBLIC_SUPABASE_URL` is missing. OTP code is `123456`.

## Hook up Supabase

Copy `.env.local.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Then follow `supabase/README.md` to run the migrations.

## What's inside

### Marketing landing page (`/`)
Animated hero with floating phone mock, feature grid, "Made in ohp" showcase,
testimonials, 3-tier pricing, FAQ accordion, animated CTA, and footer.

### Phone OTP login (`/login`)
Country picker (~30 countries), 6-box OTP input with paste support, 30-second
resend timer, demo mode fallback.

### Seller dashboard (`/dashboard`)
- Sidebar with store switcher and upgrade CTA
- Overview with revenue chart, recent orders, top products, traffic source breakdown
- Product list (grid/list views, category filters, dropdown actions)
- Product form with emoji + gradient picker, image slots, pricing, inventory, preview
- Orders with tabs by status, status-pipeline timeline, WhatsApp/phone CTAs
- Customers with VIP tagging
- Analytics: line chart, top products with bars, traffic sources
- Storefront editor: 6 themes, 3 layouts, live phone preview
- Settings: store, branding (color + logo + cover), payments (4 providers),
  shipping zones, channels (WhatsApp/Telegram/Instagram), billing

### Public storefront (`/[storeSlug]`)
- Branded header with cover, logo, social links
- Searchable / category-filtered product grid
- Product detail with thumbs, quantity stepper, perks, related products
- Sliding cart fab
- Cart page with quantity controls, promo input, shipping calc, free-shipping nudge
- 4-step animated checkout (Contact → Shipping → Payment → Review)
- Success screen with confetti vibes + direct WhatsApp/Telegram hand-off to seller

## Tech notes

- **App Router + Server Components** for routing and data fetching
- **`@supabase/ssr`** for cookie-based auth across server/client/middleware
- **Zustand + `persist`** for cart state (localStorage)
- **Framer Motion** for layout transitions, accordions, gestures
- **CVA + tailwind-merge** for component variants
- **`sonner`** for toasts
- **`lucide-react`** for icons
