import type { CartService } from '../../services/cart/CartService';
import type { CatalogService } from '../../services/catalog/CatalogService';
import { MockCartService } from '../../services/cart/MockCartService';
import { MockCatalogService } from '../../services/catalog/MockCatalogService';

/** Temporary local providers used until the UI is migrated in Phases 3–4. */
export function createLegacyServices(): {
  cartService: CartService;
  catalogService: CatalogService;
} {
  return {
    cartService: new MockCartService(),
    catalogService: new MockCatalogService(),
  };
}
