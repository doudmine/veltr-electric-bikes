# VÉLTR

A premium e-commerce concept for a **fictional** electric mobility brand, running on
Shopify Hydrogen with React Router 7 framework mode. During the migration the initial
catalog provider is mock.shop (no credentials required); the real Storefront API can be
enabled later by changing one configuration value.

Products, prices, specifications, milestones and performance figures are illustrative
demonstration data. Checkout remains explicitly simulated — no payment is processed.

## Requirements

- Node **22** (installed via nvm at `~/.nvm/versions/node/v22.23.4`)
- Yarn Classic (`1.22.x`)

The shell default is Node 18, which cannot run Vite 8 / React Router 7. Prefix commands with:

```bash
export PATH="$HOME/.nvm/versions/node/v22.23.4/bin:$PATH"
```

## Commands

```bash
yarn install
yarn dev          # Hydrogen dev server (MiniOxygen) at http://localhost:5173
yarn typecheck    # react-router typegen + tsc --noEmit
yarn build        # production client + SSR build to dist/
yarn preview      # serve the production build
```

Rebuild the local image library (requires Python + Pillow):

```bash
python3 scripts/build-image-assets.py
```

## Architecture

```
app/
  root.tsx, entry.client.tsx, entry.server.tsx   Hydrogen document + SSR/client entries
  routes.ts, routes/*                            React Router framework routes
  lib/commerce/services.ts                       single provider composition point
  components/                                    layout, ui, home, product, commerce, technology
  pages/                                         existing VÉLTR pages (unchanged visuals)
  contexts/, hooks/                              cart state + data hooks
  services/, types/                              service interfaces + normalized domain types
  data/                                          legacy local catalogue (unused fallback)
  animations/, styles/                           GSAP hooks, design tokens, Tailwind styles
server.ts                                        runtime-agnostic Web fetch entry
react-router.config.ts, vite.config.ts, wrangler.jsonc
```

### Service boundaries

`app/lib/commerce/services.ts` is the only place that constructs providers. It
currently returns the legacy local services so the Hydrogen foundation can be
verified; Phase 2 will switch it to mock.shop implementations. UI code never
constructs a service.

- Components receive data through hooks (`useProducts`, `useCart`), never from `data/`.
- `Product` uses Shopify-like `Money` objects and variant IDs.
- All service methods are async, so loading states already exist in the UI.
- `MockCartService` owns localStorage persistence behind a browser guard; UI components never touch storage.
- `checkout()` returns `{ ok: false, reason: 'not_connected' }`.

### mock.shop integration (Phase 2)

- Active catalog: **Kerb Circuit** (`kerb-circuit-93bcb160.mock.shop`), selected from mock.shop's public store directory for its electric mobility range.
- The Storefront client is created per request in `app/lib/commerce/client.server.ts`. No token is needed for `*.mock.shop`.
- `app/lib/commerce/services.server.ts` is the only provider switch: `COMMERCE_PROVIDER=mock-shop` (default) or `shopify`.
- Catalog and cart GraphQL documents live in `app/lib/commerce/graphql/`; responses are normalized to the existing VÉLTR domain types by `app/lib/commerce/mappers.ts`.

**Verified mock.shop limitations:**

- Checkout is **simulated**: `checkoutUrl` is returned, but no order is created and no payment is processed. The UI must keep the explicit demonstration label.
- `products(query: ...)` silently ignores the filter. Search uses `QueryRoot.search(query:, types: [PRODUCT])`.
- `compareAtPriceRange.minVariantPrice` may be `"0.0"` when there is no compare-at price; the mapper converts it to `null`.
- Product metafields use the newer `metafield(namespace:, key:)` syntax; no VÉLTR-style specification keys were found in this catalog, so specifications are mapped from ordinary product fields.
- Cursors are supported for `products`, `collections.products` and `search`/`cart` line connections.
- The legacy `app/data/products.ts` catalogue remains in the tree as an unused fallback; it is not the primary source.
- Route loaders now fetch home/collection/product/technology/search data from the active catalog service; pages receive normalized data as props. `/collections` and `/collections/:handle` support cursor-based "Load more", and `/search?q=…` uses `QueryRoot.search`.
- The cart uses real Storefront Cart mutations through the `/cart` action. Its ID (including the secret `?key=`) is kept in an HttpOnly cookie and replaced with an opaque placeholder before any data reaches the browser. Checkout stays explicitly simulated.

### Future Shopify Hydrogen migration

1. Implement `CatalogService` and `CartService` with the Storefront API.
2. Change `COMMERCE_PROVIDER` in `.env` (and the selection in `app/lib/commerce/services.ts`).
3. Cart state moves to server actions with the cart ID in an HttpOnly cookie.

No component imports a mock implementation, so presentation code should not need changes.
React Router 7 is used now to align with the Hydrogen sibling project's routing API.

## Motion

- **GSAP + ScrollTrigger** — hero entrance, scroll reveals, image parallax. Wrapped in `gsap.context()` with `revert()` cleanup.
- **Motion** — cart drawer, mobile menu, gallery crossfade, press feedback, status messages.
- No element is animated by both libraries. `MotionConfig reducedMotion="user"` and a `prefers-reduced-motion` guard in GSAP hooks cover accessibility.

## Imagery

All local WebP assets were derived from Unsplash-licensed photography, normalized by
`scripts/build-image-assets.py` and documented in `IMAGE_CREDITS.md`. The configured image
generator was unavailable (invalid credentials), so bespoke renders were not produced.

## Verification

- `yarn typecheck` and `yarn build` pass.
- Lighthouse (Hydrogen dev): Accessibility 1.0, Best Practices 1.0, SEO 1.0.
- Verified at 360/390, 768/1000 and 1440 px widths, with reduced-motion emulation.
- GSAP hooks use an isomorphic layout effect under SSR; hero/scroll/parallax and Motion UI transitions were re-verified after the Hydrogen migration.
