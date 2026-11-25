/** Typed shapes of the Storefront API responses actually used by VÉLTR. */

export interface RawMoney {
  amount: string;
  currencyCode: string;
}

export interface RawImage {
  id: string;
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
}

export interface RawVariant {
  id: string;
  title: string;
  sku: string | null;
  availableForSale: boolean;
  selectedOptions: Array<{ name: string; value: string }>;
  image?: RawImage | null;
  price: RawMoney;
  compareAtPrice?: RawMoney | null;
}

export interface RawMetafield {
  value: string | null;
}

export interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  vendor: string;
  availableForSale: boolean;
  featuredImage?: RawImage | null;
  images: { nodes: RawImage[] };
  priceRange: { minVariantPrice: RawMoney; maxVariantPrice: RawMoney };
  compareAtPriceRange?: { minVariantPrice: RawMoney } | null;
  options: Array<{ name: string; values: string[] }>;
  range?: RawMetafield | null;
  motor?: RawMetafield | null;
  battery?: RawMetafield | null;
  weight?: RawMetafield | null;
  features?: RawMetafield | null;
  output?: RawMetafield | null;
  load?: RawMetafield | null;
  material?: RawMetafield | null;
  compatibility?: RawMetafield | null;
  variants: { nodes: RawVariant[] };
}

export interface RawPageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

export interface RawPage<T> {
  pageInfo: RawPageInfo;
  nodes: T[];
}

export interface RawCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: RawImage | null;
  products: { nodes: Array<{ handle: string }> };
}

export interface RawCartLine {
  id: string;
  quantity: number;
  cost: { totalAmount: RawMoney };
  merchandise: (RawVariant & { product: { handle: string; title: string } }) | null;
}

export interface RawCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: RawMoney;
    totalAmount: RawMoney;
  };
  lines: { nodes: RawCartLine[] };
}
