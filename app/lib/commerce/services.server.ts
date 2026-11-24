import type { StorefrontClient } from '@shopify/hydrogen';
import type { AppLoadContext } from 'react-router';
import { createCommerceClient } from './client.server';
import { getCommerceConfig } from './config.server';
import {
  MockShopCatalogService,
  ShopifyStorefrontCatalogService,
} from './services/mock-shop-catalog.server';
import {
  MockShopCartService,
  ShopifyStorefrontCartService,
} from './services/mock-shop-cart.server';
import type { CommerceCartService, CommerceCatalogService } from './types';

export interface CommerceServices {
  client: StorefrontClient;
  catalogService: CommerceCatalogService;
  cartService: CommerceCartService;
}

/** The only provider-selection switch in the application. */
export function createCommerceServices(
  client: StorefrontClient,
  env: Env = {},
): Pick<CommerceServices, 'catalogService' | 'cartService'> {
  const { provider } = getCommerceConfig(env);

  if (provider === 'shopify') {
    return {
      catalogService: new ShopifyStorefrontCatalogService(client),
      cartService: new ShopifyStorefrontCartService(client),
    };
  }

  return {
    catalogService: new MockShopCatalogService(client),
    cartService: new MockShopCartService(client),
  };
}

/** Convenience for route loaders: builds a per-request client from the Web context. */
export function getCommerceServices(context: AppLoadContext, request: Request): CommerceServices {
  const client = createCommerceClient(request, context.env, context.cache, context.waitUntil);
  return { client, ...createCommerceServices(client, context.env) };
}
