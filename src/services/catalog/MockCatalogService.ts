import { collections, featuredHandles, products } from '../../data/products';
import type { Collection, Product } from '../../types/product';
import type { CatalogService } from './CatalogService';

/** Local implementation backed by the centralized fictional catalogue. */
export class MockCatalogService implements CatalogService {
  async getProducts(): Promise<Product[]> {
    return products;
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    return products.find((product) => product.handle === handle) ?? null;
  }

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    return collections.find((collection) => collection.handle === handle) ?? null;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return products.filter((product) => featuredHandles.includes(product.handle));
  }
}
