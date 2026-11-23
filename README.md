# VÉLTR

A premium, frontend-only e-commerce concept for a **fictional** electric mobility brand.
Products, prices, specifications, milestones and performance figures are illustrative
demonstration data. Checkout is a placeholder — no payment is processed.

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
yarn dev          # http://localhost:5173
yarn typecheck    # tsc --noEmit
yarn build        # typecheck + production build to dist/
yarn preview      # serve the production build
```

Rebuild the local image library (requires Python + Pillow):

```bash
python3 scripts/build-image-assets.py
```

## Architecture

```
src/
  app/          composition root, router, root layout
  components/   layout, ui, home, product, commerce, technology
  pages/        route components (lazy loaded)
  contexts/     CartContext (state + UI actions), CatalogContext (service injection)
  hooks/        useCart, useProducts/useProduct/useCollection, useReducedMotion
  services/     CatalogService / CartService interfaces + mock implementations
  data/         single source of truth for the fictional catalogue
  types/        normalized Product / Collection / Cart types
  animations/   GSAP registration and scroll hooks
  styles/       design tokens and global styles
```

### Service boundaries

`App.tsx` is the only place that constructs services:

```ts
const cartService = new MockCartService();
const catalogService = new MockCatalogService();
```

- Components receive data through hooks (`useProducts`, `useCart`), never from `data/`.
- `Product` uses Shopify-like `Money` objects and variant IDs.
- All service methods are async, so loading states already exist in the UI.
- `MockCartService` owns localStorage persistence behind a browser guard; UI components never touch storage.
- `checkout()` returns `{ ok: false, reason: 'not_connected' }`.

### Future Shopify Hydrogen migration

1. Implement `CatalogService` and `CartService` with the Storefront API.
2. Replace the two service instances in `App.tsx`.
3. Move `CartProvider`'s state to Hydrogen's cart route data if desired.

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
