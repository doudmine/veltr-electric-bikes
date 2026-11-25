# VÉLTR

A premium e-commerce concept for a **fictional** electric mobility brand, built with
Shopify Hydrogen and React Router 7 framework mode. The active commerce provider is a
**live Shopify store** using its Storefront API. mock.shop remains a credential-free
fallback that can be re-enabled with a single environment variable.

The five VÉLTR products and their metafields were created in the live store via Admin
GraphQL. Product data and prices are demonstration data; checkout now hands off to
Shopify's real hosted checkout.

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

# Cloudflare Workers (see docs/CLOUDFLARE_WORKERS.md; nothing is deployed yet)
yarn deploy:cloudflare:dry   # build + Wrangler dry run
wrangler dev --port 8787     # local Workers runtime test
yarn deploy:cloudflare       # build + deploy (when ready)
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
COMMERCE_PROVIDER=shopify     # active: live Shopify Storefront API
COMMERCE_PROVIDER=mock-shop   # fallback: credential-free mock.shop catalog
```

The live store uses its **public** Storefront token. An Admin `shpat_…` token does not
work as a Storefront token; it is used separately for Admin GraphQL operations.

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

The live store contains the seeded VÉLTR catalogue (`veltr-one`, `veltr-x`,
`veltr-cargo`, `integrated-light-kit`, `modular-cargo-deck`) with `custom` metafields for
range, motor, battery, weight, features and accessory details. Route loaders fetch
products, collections, collection contents, product details and search results; pages
receive normalized data as props. `/collections` and `/collections/:handle` support
cursor-based "Load more"; `/search?q=…` uses `QueryRoot.search`.

Each product has two Unsplash-sourced media images attached in Shopify, so galleries are
populated. Collections `bikes`, `accessories` and `all` are created and published via
Admin GraphQL. Products without media still render an explicit "Imagery not available"
panel rather than a broken image.

### Cart and checkout

The `/cart` action uses real Storefront Cart mutations (`cartCreate`, `cartLinesAdd`,
`cartLinesUpdate`, `cartLinesRemove`). The cart ID contains a secret `?key=` component:
it is stored only in an HttpOnly cookie and replaced with the opaque `"current"` value
before any data reaches the browser. With the live provider the UI shows a
"Continue to checkout" link to Shopify's real hosted checkout; mock.shop keeps the
explicit simulated-checkout placeholder.

### Verified mock.shop limitations (fallback provider)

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
| Live store: products, variants and `custom` metafields via Storefront API | pass |
| Live store: cart add + genuine checkout URL / "Continue to checkout" link | pass |
| Admin GraphQL: metafield definitions, product seeding, publication to sales channels | pass |
| Simulated checkout message (mock.shop fallback) | pass |
| GSAP hero/reveals/parallax, Motion transitions, reduced-motion emulation | pass |
| Responsive 390/768/1440 px; Lighthouse Accessibility / Best Practices / SEO | 1.0 / 1.0 / 1.0 |
| Production build served via `yarn preview` | pass |
| Cloudflare Workers: Wrangler dry run + local `wrangler dev` SSR/cart smoke test | pass (not deployed) |

Deployment instructions: [docs/CLOUDFLARE_WORKERS.md](docs/CLOUDFLARE_WORKERS.md).

**Still merchant-side work:** attaching product media in Shopify, configuring real
inventory/prices, and completing a test payment in Shopify checkout. The Storefront
public token is intentionally public; the Admin token and app secret are server-only and
are never included in the browser bundle or version control.
