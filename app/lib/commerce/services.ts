import type { CartService } from '../../services/cart/CartService';
import type { CatalogService } from '../../services/catalog/CatalogService';
import { MockCartService } from '../../services/cart/MockCartService';
import { MockCatalogService } from '../../services/catalog/MockCatalogService';

/**
 * Single composition point for commerce providers.
 *
 * Phase 1 keeps the existing local services so the Hydrogen shell can be
 * verified in isolation. Phase 2 replaces the returned instances with
 * mock.shop-backed implementations; no UI component imports a provider.
 */
export function createCommerceServices(_env: Env = {}): {
  cartService: CartService;
  catalogService: CatalogService;
} {
  return {
    cartService: new MockCartService(),
    catalogService: new MockCatalogService(),
  };
}
