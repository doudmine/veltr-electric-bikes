import type { Collection, Product } from '../../types/product';

/** Replaceable boundary: a future ShopifyCatalogService implements this
 * interface using the Storefront API. */
export interface CatalogService {
  getProducts(): Promise<Product[]>;
  getProductByHandle(handle: string): Promise<Product | null>;
  getCollectionByHandle(handle: string): Promise<Collection | null>;
  getFeaturedProducts(): Promise<Product[]>;
}
