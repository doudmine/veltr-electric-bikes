import type { Cart, CartLine } from '../../types/cart';
import type { Money, Product, ProductImage, ProductVariant } from '../../types/product';

export interface PageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

export interface Page<T> {
  nodes: T[];
  pageInfo: PageInfo;
}

export interface CommerceCatalogService {
  getProducts(first?: number, after?: string): Promise<Page<Product>>;
  getProductByHandle(handle: string): Promise<Product | null>;
  getCollections(): Promise<ProductCollection[]>;
  getCollectionByHandle(handle: string): Promise<ProductCollection | null>;
  getProductsByCollection(handle: string, first?: number, after?: string): Promise<Page<Product>>;
  searchProducts(query: string, first?: number): Promise<Product[]>;
  getProductVariants(handle: string): Promise<ProductVariant[]>;
}

/** Collection shape returned by the commerce layer (product handles for UI filtering). */
export interface ProductCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: ProductImage;
  productHandles: string[];
}

export interface CartLineCreationInput {
  variantId: string;
  quantity: number;
}

export interface CheckoutResult {
  ok: boolean;
  url?: string;
  simulated: boolean;
  message: string;
}

export interface CommerceCartService {
  createCart(lines?: CartLineCreationInput[]): Promise<Cart>;
  getCart(cartId: string): Promise<Cart | null>;
  addLine(cartId: string, input: CartLineCreationInput): Promise<Cart>;
  updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart>;
  removeLine(cartId: string, lineId: string): Promise<Cart>;
  clearCart(cartId: string): Promise<Cart>;
  getCheckout(cartId: string): Promise<CheckoutResult>;
}

export type { Cart, CartLine, Money, Product, ProductImage, ProductVariant };
