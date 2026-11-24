export type CommerceProviderName = 'mock-shop' | 'shopify';

/** Verified catalog selected from mock.shop's directory for its electric-mobility range. */
export const MOCK_SHOP_DOMAIN = 'kerb-circuit-93bcb160.mock.shop';
export const STOREFRONT_API_VERSION = '2026-10';

export interface CommerceConfig {
  provider: CommerceProviderName;
  storeDomain: string;
  isMock: boolean;
  storefrontId: string;
  publicToken?: string;
  privateToken?: string;
}

/** Reads configuration only on the server. No credentials are ever returned to the browser. */
export function getCommerceConfig(env: Env = {}): CommerceConfig {
  const provider: CommerceProviderName = env.COMMERCE_PROVIDER === 'shopify' ? 'shopify' : 'mock-shop';
  const storeDomain = env.PUBLIC_STORE_DOMAIN || (provider === 'mock-shop' ? MOCK_SHOP_DOMAIN : '');

  if (!storeDomain) {
    throw new Error('PUBLIC_STORE_DOMAIN is required when COMMERCE_PROVIDER=shopify');
  }

  return {
    provider,
    storeDomain,
    isMock: provider === 'mock-shop' || storeDomain.endsWith('.mock.shop'),
    storefrontId: env.PUBLIC_STOREFRONT_ID ?? '0',
    publicToken: env.PUBLIC_STOREFRONT_API_TOKEN,
    privateToken: env.PRIVATE_STOREFRONT_API_TOKEN,
  };
}
