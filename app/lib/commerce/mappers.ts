import type { Cart, CartLine } from '../../types/cart';
import type {
  Money,
  Product,
  ProductFeature,
  ProductImage,
  ProductSpecification,
  ProductVariant,
} from '../../types/product';
import type {
  RawCart,
  RawCollection,
  RawImage,
  RawMoney,
  RawPage,
  RawPageInfo,
  RawProduct,
  RawVariant,
} from './graphql/raw';
import type { Page, PageInfo, ProductCollection } from './types';

function money(raw?: RawMoney | null): Money {
  if (!raw) return { amount: '0.00', currencyCode: 'USD' };
  return {
    amount: Number(raw.amount).toFixed(2),
    currencyCode: raw.currencyCode || 'USD',
  };
}

/** mock.shop returns 0.0 in compareAtPriceRange when there is no compare-at price. */
function compareAtMoney(raw?: RawMoney | null): Money | null {
  if (!raw || Number(raw.amount) <= 0) return null;
  return money(raw);
}

function imageUrl(url: string, width = 1200): string {
  const join = url.includes('?') ? '&' : '?';
  return `${url}${join}width=${width}&format=webp`;
}

function productImage(raw: RawImage | null | undefined, fallbackId: string): ProductImage | undefined {
  if (!raw?.url) return undefined;
  return {
    id: raw.id || fallbackId,
    src: imageUrl(raw.url),
    altText: raw.altText || 'Electric mobility product photography',
    width: raw.width ?? 1200,
    height: raw.height ?? 1500,
  };
}

function mapVariant(raw: RawVariant): ProductVariant {
  return {
    id: raw.id,
    title: raw.title,
    sku: raw.sku ?? '',
    price: money(raw.price),
    compareAtPrice: compareAtMoney(raw.compareAtPrice),
    availableForSale: raw.availableForSale,
    selectedOptions: raw.selectedOptions,
    image: productImage(raw.image, raw.id),
  };
}

export function mapProduct(raw: RawProduct): Product {
  const images = (raw.images?.nodes ?? [])
    .map((image, index) => productImage(image, `${raw.handle}-${index}`))
    .filter((image): image is ProductImage => Boolean(image));
  const featured = productImage(raw.featuredImage, `${raw.handle}-featured`);
  const allImages = featured && !images.some((image) => image.src === featured.src)
    ? [featured, ...images]
    : images;

  const metafieldSpecifications: ProductSpecification[] = (
    [
      ['Estimated range', raw.range?.value],
      ['Motor', raw.motor?.value],
      ['Battery', raw.battery?.value],
      ['Weight', raw.weight?.value],
      ['Light output', raw.output?.value],
      ['Load capacity', raw.load?.value],
      ['Material', raw.material?.value],
      ['Compatibility', raw.compatibility?.value],
    ] as Array<[string, string | null | undefined]>
  )
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([label, value]) => ({ label, value }));

  const specifications = metafieldSpecifications.length
    ? metafieldSpecifications
    : [
        { label: 'Product type', value: raw.productType || '—' },
        { label: 'Vendor', value: raw.vendor || '—' },
        {
          label: 'Options',
          value: (raw.options ?? []).map((option) => `${option.name}: ${option.values.join(', ')}`).join(' / ') || '—',
        },
        { label: 'Availability', value: raw.availableForSale ? 'Available' : 'Sold out' },
      ];

  const features: ProductFeature[] = raw.features?.value
    ? raw.features.value
        .split(/\n|\|/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((title) => ({ title }))
    : [];

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    productType: raw.productType,
    price: money(raw.priceRange?.minVariantPrice),
    compareAtPrice: compareAtMoney(raw.compareAtPriceRange?.minVariantPrice),
    images: allImages,
    variants: (raw.variants?.nodes ?? []).map(mapVariant),
    availableForSale: raw.availableForSale,
    options: (raw.options ?? []).map((option) => option.name),
    specifications,
    features,
  };
}

export function mapCollection(raw: RawCollection): ProductCollection {
  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    image: productImage(raw.image, raw.handle),
    productHandles: (raw.products?.nodes ?? []).map((product) => product.handle),
  };
}

export function mapPage<T, R>(raw: RawPage<T>, mapper: (node: T) => R): Page<R> {
  return {
    nodes: (raw.nodes ?? []).map(mapper),
    pageInfo: {
      hasNextPage: Boolean(raw.pageInfo?.hasNextPage),
      endCursor: raw.pageInfo?.endCursor ?? null,
    },
  };
}

export function mapPageInfo(raw: RawPageInfo | undefined): PageInfo {
  return {
    hasNextPage: Boolean(raw?.hasNextPage),
    endCursor: raw?.endCursor ?? null,
  };
}

export function mapCart(raw: RawCart, simulatedCheckout = true): Cart {
  const lines: CartLine[] = (raw.lines?.nodes ?? [])
    .filter((line) => Boolean(line.merchandise))
    .map((line) => {
      const merchandise = line.merchandise as NonNullable<typeof line.merchandise>;
      return {
        id: line.id,
        productHandle: merchandise.product.handle,
        variantId: merchandise.id,
        title: merchandise.product.title,
        variantTitle: merchandise.title,
        price: money(merchandise.price),
        quantity: line.quantity,
        image: productImage(merchandise.image, merchandise.id),
      };
    });

  return {
    id: raw.id,
    lines,
    subtotal: money(raw.cost?.subtotalAmount),
    checkoutUrl: raw.checkoutUrl,
    isSimulatedCheckout: simulatedCheckout,
  };
}
