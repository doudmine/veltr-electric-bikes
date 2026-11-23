/** Normalized commerce types. Intentionally Storefront-API-shaped so the mock
 * catalog can be replaced without touching presentation components. */

export interface Money {
  amount: string;
  currencyCode: string;
}

export interface ProductImage {
  id: string;
  src: string;
  altText: string;
  width: number;
  height: number;
}

export interface ProductOption {
  name: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  sku: string;
  price: Money;
  compareAtPrice: Money | null;
  availableForSale: boolean;
  selectedOptions: ProductOption[];
  image?: ProductImage;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  description?: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  price: Money;
  compareAtPrice: Money | null;
  images: ProductImage[];
  variants: ProductVariant[];
  availableForSale: boolean;
  options: string[];
  specifications: ProductSpecification[];
  features: ProductFeature[];
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: ProductImage;
  productHandles: string[];
}
