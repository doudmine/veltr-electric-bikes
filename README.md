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
- Lighthouse (dev): Accessibility 1.0, Best Practices 1.0, SEO 1.0.
- Verified at 360/390, 768/1000 and 1440 px widths, with reduced-motion emulation.
