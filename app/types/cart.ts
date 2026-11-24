import type { Money, ProductImage } from './product';

/** Everything the cart needs to render a line, supplied by the caller so the
 * cart service never has to import the catalog service. */
export interface CartLineInput {
  variantId: string;
  productHandle: string;
  title: string;
  variantTitle: string;
  price: Money;
  quantity: number;
  image?: ProductImage;
}

export interface CartLine {
  id: string;
  productHandle: string;
  variantId: string;
  title: string;
  variantTitle: string;
  price: Money;
  quantity: number;
  image?: ProductImage;
}

export interface Cart {
  id: string;
  lines: CartLine[];
  subtotal: Money;
  /** Shopify Storefront URL. mock.shop returns a simulated checkout URL. */
  checkoutUrl?: string;
  isSimulatedCheckout?: boolean;
}

export interface CheckoutResult {
  ok: false;
  reason: 'not_connected';
  message: string;
}
