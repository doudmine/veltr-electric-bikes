/** Verified against the Kerb Circuit mock.shop Storefront API in Phase 0. */

const IMAGE_FIELDS = `
  id
  url
  altText
  width
  height
`;

const VARIANT_FIELDS = `
  id
  title
  sku
  availableForSale
  selectedOptions { name value }
  image { ${IMAGE_FIELDS} }
  price { amount currencyCode }
  compareAtPrice { amount currencyCode }
`;

const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  productType
  vendor
  availableForSale
  featuredImage { ${IMAGE_FIELDS} }
  images(first: 12) { nodes { ${IMAGE_FIELDS} } }
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  compareAtPriceRange {
    minVariantPrice { amount currencyCode }
  }
  options { name values }
  range: metafield(namespace: "custom", key: "range") { value }
  motor: metafield(namespace: "custom", key: "motor") { value }
  battery: metafield(namespace: "custom", key: "battery") { value }
  weight: metafield(namespace: "custom", key: "weight") { value }
  features: metafield(namespace: "custom", key: "features") { value }
  output: metafield(namespace: "custom", key: "output") { value }
  load: metafield(namespace: "custom", key: "load") { value }
  material: metafield(namespace: "custom", key: "material") { value }
  compatibility: metafield(namespace: "custom", key: "compatibility") { value }
  variants(first: 100) { nodes { ${VARIANT_FIELDS} } }
`;

export const PRODUCTS_QUERY = `
  query VeltrProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      pageInfo { hasNextPage endCursor }
      nodes { ${PRODUCT_FIELDS} }
    }
  }
`;

export const PRODUCT_QUERY = `
  query VeltrProduct($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export const COLLECTIONS_QUERY = `
  query VeltrCollections {
    collections(first: 50) {
      nodes {
        id
        handle
        title
        description
        image { ${IMAGE_FIELDS} }
        products(first: 100) { nodes { handle } }
      }
    }
  }
`;

export const COLLECTION_QUERY = `
  query VeltrCollection($handle: String!, $first: Int!, $after: String) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image { ${IMAGE_FIELDS} }
      products(first: $first, after: $after) {
        pageInfo { hasNextPage endCursor }
        nodes { ${PRODUCT_FIELDS} }
      }
    }
  }
`;

/** mock.shop's products(query:) silently ignores the filter, so use QueryRoot.search. */
export const SEARCH_QUERY = `
  query VeltrSearch($query: String!, $first: Int!) {
    search(query: $query, first: $first, types: [PRODUCT]) {
      nodes {
        ... on Product { ${PRODUCT_FIELDS} }
      }
    }
  }
`;

export const VARIANTS_QUERY = `
  query VeltrVariants($handle: String!) {
    product(handle: $handle) {
      variants(first: 100) { nodes { ${VARIANT_FIELDS} } }
    }
  }
`;
