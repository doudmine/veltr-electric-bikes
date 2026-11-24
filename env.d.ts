/// <reference types="vite/client" />
/// <reference types="react-router" />
/// <reference types="@cloudflare/workers-types" />
/// <reference types="@shopify/oxygen-workers-types" />

import type { CacheInstance } from '@shopify/hydrogen';

declare global {
  interface Env {
    /** Active commerce provider: `mock-shop` (default) or `shopify`. */
    COMMERCE_PROVIDER?: 'mock-shop' | 'shopify';
    /** Hostname only, e.g. `kerb-circuit-93bcb160.mock.shop`. */
    PUBLIC_STORE_DOMAIN?: string;
    PUBLIC_STOREFRONT_ID?: string;
    PUBLIC_STOREFRONT_API_TOKEN?: string;
    PRIVATE_STOREFRONT_API_TOKEN?: string;
    SESSION_SECRET?: string;
  }

  interface HydrogenRouterContext {
    cache: CacheInstance;
    env: Env;
    waitUntil: ExecutionContext['waitUntil'];
  }
}

declare module 'react-router' {
  interface AppLoadContext extends HydrogenRouterContext {}
  interface RouterContextProvider extends HydrogenRouterContext {}
}

export {};
