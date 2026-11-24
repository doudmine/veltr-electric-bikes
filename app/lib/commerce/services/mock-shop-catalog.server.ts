import type { StorefrontClient } from '@shopify/hydrogen';
import type { Product, ProductVariant } from '../../../types/product';
import {
  COLLECTIONS_QUERY,
  COLLECTION_QUERY,
  PRODUCTS_QUERY,
  PRODUCT_QUERY,
  SEARCH_QUERY,
  VARIANTS_QUERY,
} from '../graphql/catalog';
import type {
  RawCollection,
  RawPage,
  RawProduct,
  RawVariant,
} from '../graphql/raw';
import { mapCollection, mapPage, mapProduct } from '../mappers';
import type { CommerceCatalogService, Page, ProductCollection } from '../types';

/** Catalog service backed by a real Storefront API connection. With the
 * mock.shop domain configured it queries the Kerb Circuit mock catalog. */
export class MockShopCatalogService implements CommerceCatalogService {
  constructor(protected storefront: StorefrontClient) {}

  protected async graphql<T>(document: string, variables?: Record<string, unknown>): Promise<T> {
    // Hydrogen infers `never` for plain-string documents without codegen; the
    // response shape is asserted once here and reused by all service methods.
    const result = (await this.storefront.graphql(
      document,
      (variables ? { variables } : undefined) as never,
    )) as unknown as { data: T | null; errors?: Array<{ message: string }> };
    if (result.errors?.length) {
      throw new Error(result.errors.map((error) => error.message).join('; '));
    }
    if (!result.data) throw new Error('Storefront API returned no data');
    return result.data as T;
  }

  async getProducts(first = 24, after?: string): Promise<Page<Product>> {
    const data = await this.graphql<{ products: RawPage<RawProduct> }>(PRODUCTS_QUERY, {
      first,
      after: after ?? null,
    });
    if (!data.products) throw new Error('Storefront API did not return products');
    return mapPage(data.products, mapProduct);
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    const data = await this.graphql<{ product: RawProduct | null }>(PRODUCT_QUERY, { handle });
    return data.product ? mapProduct(data.product) : null;
  }

  async getCollections(): Promise<ProductCollection[]> {
    const data = await this.graphql<{ collections: { nodes: RawCollection[] } }>(COLLECTIONS_QUERY);
    return (data.collections?.nodes ?? []).map(mapCollection);
  }

  async getCollectionByHandle(handle: string): Promise<ProductCollection | null> {
    const data = await this.graphql<{
      collection: (RawCollection & { products: RawPage<RawProduct> }) | null;
    }>(COLLECTION_QUERY, { handle, first: 100, after: null });
    return data.collection ? mapCollection(data.collection) : null;
  }

  async getProductsByCollection(handle: string, first = 24, after?: string): Promise<Page<Product>> {
    const data = await this.graphql<{
      collection: { products: RawPage<RawProduct> } | null;
    }>(COLLECTION_QUERY, { handle, first, after: after ?? null });
    if (!data.collection?.products) throw new Error(`Collection "${handle}" not found`);
    return mapPage(data.collection.products, mapProduct);
  }

  async searchProducts(query: string, first = 24): Promise<Product[]> {
    const data = await this.graphql<{ search: { nodes: Array<RawProduct | null> } }>(SEARCH_QUERY, {
      query,
      first,
    });
    return (data.search?.nodes ?? [])
      .filter((node): node is RawProduct => Boolean(node))
      .map(mapProduct);
  }

  async getProductVariants(handle: string): Promise<ProductVariant[]> {
    const data = await this.graphql<{
      product: { variants: { nodes: RawVariant[] } } | null;
    }>(VARIANTS_QUERY, { handle });
    return (data.product?.variants?.nodes ?? []).map((variant) => ({
      id: variant.id,
      title: variant.title,
      sku: variant.sku ?? '',
      price: {
        amount: Number(variant.price.amount).toFixed(2),
        currencyCode: variant.price.currencyCode,
      },
      compareAtPrice:
        variant.compareAtPrice && Number(variant.compareAtPrice.amount) > 0
          ? {
              amount: Number(variant.compareAtPrice.amount).toFixed(2),
              currencyCode: variant.compareAtPrice.currencyCode,
            }
          : null,
      availableForSale: variant.availableForSale,
      selectedOptions: variant.selectedOptions,
    }));
  }
}

/** Same queries and mappers, selected when COMMERCE_PROVIDER=shopify. */
export class ShopifyStorefrontCatalogService extends MockShopCatalogService {}
