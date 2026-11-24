const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
  lines(first: 100) {
    nodes {
      id
      quantity
      cost { totalAmount { amount currencyCode } }
      merchandise {
        ... on ProductVariant {
          id
          title
          sku
          availableForSale
          selectedOptions { name value }
          image { id url altText width height }
          price { amount currencyCode }
          compareAtPrice { amount currencyCode }
          product { handle title }
        }
      }
    }
  }
`;

export const CART_QUERY = `
  query VeltrCart($id: ID!) {
    cart(id: $id) { ${CART_FIELDS} }
  }
`;

export const CART_CREATE_MUTATION = `
  mutation VeltrCartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { ${CART_FIELDS} }
      userErrors { message code }
    }
  }
`;

export const CART_LINES_ADD_MUTATION = `
  mutation VeltrCartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ${CART_FIELDS} }
      userErrors { message code }
    }
  }
`;

export const CART_LINES_UPDATE_MUTATION = `
  mutation VeltrCartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ${CART_FIELDS} }
      userErrors { message code }
    }
  }
`;

export const CART_LINES_REMOVE_MUTATION = `
  mutation VeltrCartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ${CART_FIELDS} }
      userErrors { message code }
    }
  }
`;
