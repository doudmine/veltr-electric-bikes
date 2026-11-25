import {
  createShopifyRequestContext,
  createStorefrontClient,
  defineShopifyI18n,
} from '@shopify/hydrogen';
import type { CacheInstance, StorefrontClient } from '@shopify/hydrogen';
import { getCommerceConfig, STOREFRONT_API_VERSION } from './config.server';

const i18n = defineShopifyI18n({ defaultLocale: { language: 'EN', country: 'US' } });

/** Per-request Storefront client. mock.shop needs no token; a real store uses
 * its private token on the server with a trusted buyer IP. */
export function createCommerceClient(
  request: Request,
  env: Env,
  cache: CacheInstance,
  waitUntil: ExecutionContext['waitUntil'],
): StorefrontClient {
  const config = getCommerceConfig(env);

  if (config.isMock) {
    return createStorefrontClient({
      type: 'public',
      requestContext: createShopifyRequestContext({ request, i18n }),
      config: {
        storeDomain: config.storeDomain,
        storefrontId: config.storefrontId,
        apiVersion: STOREFRONT_API_VERSION,
        cache,
        waitUntil,
      },
    });
  }

  if (config.privateToken) {
    const buyerIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('cf-connecting-ip') ||
      '127.0.0.1';

    return createStorefrontClient({
      type: 'private',
      requestContext: createShopifyRequestContext({ request, i18n, buyerIp }),
      config: {
        storeDomain: config.storeDomain,
        privateStorefrontToken: config.privateToken,
        storefrontId: config.storefrontId,
        apiVersion: STOREFRONT_API_VERSION,
        cache,
        waitUntil,
      },
    });
  }

  if (config.publicToken) {
    return createStorefrontClient({
      type: 'public',
      requestContext: createShopifyRequestContext({ request, i18n }),
      config: {
        storeDomain: config.storeDomain,
        publicStorefrontToken: config.publicToken,
        storefrontId: config.storefrontId,
        apiVersion: STOREFRONT_API_VERSION,
        cache,
        waitUntil,
      },
    });
  }

  throw new Error(
    'COMMERCE_PROVIDER=shopify requires PUBLIC_STOREFRONT_API_TOKEN or PRIVATE_STOREFRONT_API_TOKEN',
  );
}
