# Switching from mock.shop to a real Shopify Storefront

The application already routes every commerce operation through a provider abstraction.
Switching backends is an environment/configuration change, **not** a UI rewrite.

## What is already backend-agnostic

- All components receive normalized `Product`, `Collection` and `Cart` objects.
- The GraphQL documents in `app/lib/commerce/graphql/` use standard Storefront API
  fields (the same queries work against mock.shop and a real store).
- `app/lib/commerce/mappers.ts` converts raw responses into the VÉLTR domain types.
- Route loaders and the `/cart` action call services from
  `app/lib/commerce/services.server.ts` — the only provider switch.
- The cart ID stays server-side in an HttpOnly cookie; no component ever sees it.

## 1. Obtain Storefront API credentials

In your Shopify admin, create or use a Storefront API access token. For server-side
rendering, a **private** token is preferred because it allows buyer-IP context and is
never exposed to the browser. An Admin API token must never be used here.

Note your store domain, e.g. `your-store.myshopify.com`, and optional storefront ID.

## 2. Configure the environment

Copy `.env.example` to `.env` and set:

```dotenv
COMMERCE_PROVIDER=shopify
PUBLIC_STORE_DOMAIN=your-store.myshopify.com
PUBLIC_STOREFRONT_ID=123456
PRIVATE_STOREFRONT_API_TOKEN=shpat_...   # server-only; never commit
```

`SESSION_SECRET` is optional at this stage; it is reserved for future Hydrogen session
usage. Restart the dev server after changing `.env`.

`getCommerceConfig()` in `app/lib/commerce/config.server.ts` validates the configuration:
the `shopify` provider requires a store domain and a private token, and throws a clear
server error if they are missing.

## 3. How the switch works

`createCommerceServices()` in `app/lib/commerce/services.server.ts`:

| `COMMERCE_PROVIDER` | Catalog service | Cart service |
|---|---|---|
| `mock-shop` (default) | `MockShopCatalogService` | `MockShopCartService` (simulated checkout) |
| `shopify` | `ShopifyStorefrontCatalogService` | `ShopifyStorefrontCartService` (real checkout) |

The `ShopifyStorefront*` classes extend the same implementations with
`simulatedCheckout = false`; all queries and mappers are shared. The Storefront client in
`app/lib/commerce/client.server.ts` switches from a tokenless public client to a private
client with `buyerIp` when the provider is `shopify`. The API version is pinned in one
place (`STOREFRONT_API_VERSION`).

## 4. Automatic UI changes after the switch

- `CartSummary` receives `simulatedCheckout: false` from the root loader and renders a
  "Continue to checkout" link to the genuine `checkoutUrl` returned by the Storefront API
  instead of the placeholder button.
- The simulated-checkout notice is replaced by the normal "Shipping and taxes are
  calculated at checkout" message.
- Product data, images, prices and availability come from the real store automatically.

No product card, collection page, product page, cart item or animation component needs to
be edited.

## 5. Verification checklist

1. `yarn typecheck && yarn build`
2. `yarn dev` — home, collections, collection detail, product detail and `/search` load
   real store data.
3. Add a product, change quantity, remove a line, clear the cart — totals match the store.
4. Checkout redirects to Shopify's hosted checkout; complete a test purchase only in a
   development store.
5. Inspect the browser bundle: no `PRIVATE_STOREFRONT_API_TOKEN` or cart `?key=` value.
6. Confirm the `Set-Cookie` header for `veltr_cart` remains `HttpOnly; SameSite=Lax`
   (and `Secure` in production).

## 6. Data-mapping notes for a real catalog

The current normalization derives `specifications` from standard product fields because
mock.shop has no VÉLTR-style metafields. With a real store you may want to extend
`app/lib/commerce/mappers.ts` to read metafields via
`metafield(namespace:, key:)` (for example range, motor and battery), and extend the
GraphQL product fragment accordingly. This is an additive change inside the data layer;
the UI already renders whatever specification rows are returned.

## 7. Rollback

Set `COMMERCE_PROVIDER=mock-shop` (or remove it) and remove the Shopify token from `.env`,
then restart the dev server. The mock catalog requires no credentials.
