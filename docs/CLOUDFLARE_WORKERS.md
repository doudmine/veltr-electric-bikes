# Cloudflare Workers deployment

The storefront is already Workers-ready. The production build emits a module Worker
(`dist/server/index.js`) with a Web-standard `fetch` handler from `server.ts`, plus a
static client directory (`dist/client`). Nothing in `app/` imports Cloudflare- or
Oxygen-specific APIs.

**No deployment has been performed.** The steps below are for when you are ready.

## 1. Prerequisites

- Node 22 (`export PATH="$HOME/.nvm/versions/node/v22.23.4/bin:$PATH"`)
- Yarn install (`yarn install`) — `wrangler` is a dev dependency
- A Cloudflare account (`npx wrangler login` or `CLOUDFLARE_API_TOKEN`)

## 2. Configuration

`wrangler.jsonc` contains only non-secret values:

- `name`: `veltr-storefront`
- `main`: `./dist/server/index.js`
- `assets.directory`: `./dist/client`
- `compatibility_date`: `2026-11-23`, with `nodejs_compat`
- `vars`: `COMMERCE_PROVIDER=shopify`, `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_ID`

Set the Storefront token as a Worker secret (never in `wrangler.jsonc` or git):

```bash
wrangler secret put PUBLIC_STOREFRONT_API_TOKEN
# paste the public Storefront token when prompted
```

For local Wrangler testing, copy the same values into a gitignored `.dev.vars` file:

```dotenv
COMMERCE_PROVIDER="shopify"
PUBLIC_STORE_DOMAIN="veltr-dyurynce.myshopify.com"
PUBLIC_STOREFRONT_ID="436298"
PUBLIC_STOREFRONT_API_TOKEN="<public storefront token>"
```

`.env` is used by the Vite dev server; `.dev.vars` is used by `wrangler dev`. Keep them in sync.

## 3. Commands

```bash
yarn deploy:cloudflare:dry   # build + wrangler deploy --dry-run (no upload)
wrangler dev --port 8787     # local Workers runtime smoke test
yarn deploy:cloudflare       # build + upload to Cloudflare (when ready)
```

The dry run prints the Worker bindings and bundle size without deploying.

## 4. Verified locally

- `yarn build` produces `dist/server/index.js` with a default `fetch` export
- `wrangler deploy --dry-run` succeeds (48 static assets, ~326 kB gzip upload)
- `wrangler dev --port 8787` serves `/`, `/collections`, `/products/veltr-one`,
  `/search?q=cargo` and `/cart` with live store data
- The `/cart` action works inside the Workers runtime: real Storefront cart mutation,
  `Set-Cookie: veltr_cart=…; HttpOnly; SameSite=Lax`, and a genuine checkout URL

## 5. Before going live

1. Rotate credentials that were shared in chat (Admin token/app secret), and update any
   local `.env` / `.dev.vars` and Worker secrets.
2. Product media and collections are already seeded in Shopify; confirm they look right.
3. Re-run the dry run, then `yarn deploy:cloudflare`.
4. Optionally add a custom domain in the Cloudflare dashboard.
5. Run a test checkout in Shopify to confirm the handoff.

The Admin token is only needed for product/metafield seeding and is **not** used by the
deployed Worker.
