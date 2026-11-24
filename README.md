# VÉLTR

A premium e-commerce concept for a **fictional** electric mobility brand, built with
Shopify Hydrogen and React Router 7 framework mode. It currently runs against
[mock.shop](https://mock.shop/) (no credentials required); the real Shopify Storefront
API can be enabled later by changing environment variables only.

Products, prices, specifications and checkout are demonstration data. mock.shop checkout
is simulated — no order is created and no payment is processed.

## Requirements

- Node **22** (nvm: `~/.nvm/versions/node/v22.23.4`)
- Yarn Classic `1.22.x`

The default shell Node is 18, which cannot run Vite 8 / React Router 7:

```bash
export PATH="$HOME/.nvm/versions/node/v22.23.4/bin:$PATH"
```

## Commands

```bash
yarn install
yarn dev          # http://localhost:5173 (MiniOxygen)
yarn typecheck    # react-router typegen + tsc --noEmit
yarn build        # client + SSR build to dist/
yarn preview      # serve the production build
python3 scripts/build-image-assets.py   # rebuild local WebP assets (Pillow)
```

## Architecture

```
app/
  root.tsx, entry.client.tsx, entry.server.tsx   Hydrogen document + SSR/client entries
  routes.ts, routes/*                            framework routes with loaders/actions
  lib/commerce/
    config.server.ts        provider + store configuration (server only)
    client.server.ts        per-request Hydrogen Storefront client
    services.server.ts      THE provider switch
    graphql/                catalog + cart query documents
    mappers.ts              raw GraphQL -> normalized VÉLTR types
    types.ts                shared service interfaces
    cart-session.server.ts  HttpOnly cart cookie
    cart-public.ts          strips the server cart ID before serialization
  components/               layout, ui, home, product, commerce, technology
  pages/                    VÉLTR pages (visual design preserved)
  contexts/, hooks/         cart state + reduced-motion
  animations/, styles/      GSAP hooks, tokens, Tailwind
  services/, data/          legacy local mocks (unused fallbacks, kept by request)
server.ts                   runtime-agnostic Web fetch entry
```

### Provider boundary

`app/lib/commerce/services.server.ts` is the single switch:

```ts
COMMERCE_PROVIDER=mock-shop   # default; needs no token
COMMERCE_PROVIDER=shopify     # real Storefront API
```

`MockShopCatalogService` / `MockShopCartService` and their `ShopifyStorefront*`
subclasses share identical GraphQL documents and mappers. UI components depend only on
normalized `Product`, `Collection` and `Cart` types — never on GraphQL shapes.

| Variable | Purpose |
|---|---|
| `COMMERCE_PROVIDER` | `mock-shop` or `shopify` |
| `PUBLIC_STORE_DOMAIN` | `kerb-circuit-93bcb160.mock.shop` by default; real store domain for `shopify` |
| `PUBLIC_STOREFRONT_ID` | Storefront identifier |
| `PRIVATE_STOREFRONT_API_TOKEN` | Required only for `shopify` provider; server-side |
| `PUBLIC_STOREFRONT_API_TOKEN` | Optional public token |
| `SESSION_SECRET` | Optional, for future Hydrogen session usage |

Copy `.env.example` to `.env` and never commit real values. See
[docs/STOREFRONT_MIGRATION.md](docs/STOREFRONT_MIGRATION.md) for the full switch guide.

### Catalog

Active mock catalog: **Kerb Circuit** (`kerb-circuit-93bcb160.mock.shop`), selected from
mock.shop's directory for its electric mobility range. Route loaders fetch products,
collections, collection contents, product details and search results; pages receive
normalized data as props. `/collections` and `/collections/:handle` support cursor-based
"Load more"; `/search?q=…` uses `QueryRoot.search`.

### Cart and checkout

The `/cart` action uses real Storefront Cart mutations (`cartCreate`, `cartLinesAdd`,
`cartLinesUpdate`, `cartLinesRemove`). The cart ID contains a secret `?key=` component:
it is stored only in an HttpOnly cookie and replaced with the opaque `"current"` value
before any data reaches the browser. Checkout stays labeled as simulated for mock.shop;
with a real store the UI automatically shows a link to the genuine `checkoutUrl`.

### Verified mock.shop limitations

- Checkout is simulated: a URL is returned, but no order or payment is created.
- `products(query: …)` silently ignores the filter; search uses `QueryRoot.search`.
- `compareAtPriceRange.minVariantPrice` can be `"0.0"`; the mapper converts it to `null`.
- Metafields use `metafield(namespace:, key:)`; the chosen catalog has no VÉLTR-style
  specification keys, so specifications are mapped from ordinary product fields.
- Catalog products have one image each and variants share images, so the gallery
  crossfade can't be visually exercised with this data.
- Cursors work for `products`, `collection.products` and cart lines.

## Motion

- **GSAP + ScrollTrigger** owns hero entrance, scroll reveals and image parallax, with
  `gsap.context()` cleanup and an isomorphic layout effect for SSR.
- **Motion** owns cart drawer, mobile menu, gallery crossfade, press feedback and status
  messages; `MotionConfig reducedMotion="user"` respects device preferences.
- No element is animated by both libraries.

## Imagery

Local WebP assets were derived from Unsplash-licensed photography via
`scripts/build-image-assets.py` and documented in `IMAGE_CREDITS.md`. The image generator
originally planned for bespoke renders was unavailable (invalid credentials), so those
assets are honest stand-ins.

## Verification matrix

| Area | Status |
|---|---|
| `yarn typecheck`, `yarn build` | pass |
| 11-route walk (home, collections, collection detail, product, technology, about, cart, search, not-found states) | pass, zero console errors |
| Catalog loaders, cursor "Load more" (12 → 24 cards), search results | pass |
| Variant selection + server cart add/update/remove/clear; subtotal calculation | pass |
| Cart cookie HttpOnly; no cart secret in DOM, action body or client bundle | pass |
| Simulated checkout message | pass |
| GSAP hero/reveals/parallax, Motion transitions, reduced-motion emulation | pass |
| Responsive 390/768/1440 px; Lighthouse Accessibility / Best Practices / SEO | 1.0 / 1.0 / 1.0 |
| Production build served via `yarn preview` | pass |

**Requires a real Shopify store:** actual checkout/payment, real inventory and prices,
customer data, and Storefront API rate limits/credentials.
