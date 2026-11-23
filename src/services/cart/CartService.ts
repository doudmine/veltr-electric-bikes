import type { Cart, CartLineInput, CheckoutResult } from '../../types/cart';

/** Replaceable boundary: a future ShopifyCartService implements this
 * interface using the Storefront cart API. */
export interface CartService {
  getCart(): Promise<Cart>;
  addLine(input: CartLineInput): Promise<Cart>;
  updateLine(lineId: string, quantity: number): Promise<Cart>;
  removeLine(lineId: string): Promise<Cart>;
  clearCart(): Promise<Cart>;
  checkout(): Promise<CheckoutResult>;
}
