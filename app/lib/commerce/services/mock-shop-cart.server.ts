import type { StorefrontClient } from '@shopify/hydrogen';
import type { Cart } from '../../../types/cart';
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_QUERY,
} from '../graphql/cart';
import type { RawCart } from '../graphql/raw';
import { mapCart } from '../mappers';
import type { CartLineCreationInput, CheckoutResult, CommerceCartService } from '../types';

interface CartMutationData {
  cart: RawCart | null;
  userErrors: Array<{ message: string; code: string | null }>;
}

/** Cart service using the Storefront Cart API. mock.shop supports every
 * mutation below; its checkoutUrl is simulated (no orders or payments). */
export class MockShopCartService implements CommerceCartService {
  constructor(
    protected storefront: StorefrontClient,
    protected simulatedCheckout = true,
  ) {}

  protected async graphql<T>(document: string, variables?: Record<string, unknown>): Promise<T> {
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

  private payload(data: CartMutationData): Cart {
    if (data.userErrors?.length) {
      throw new Error(data.userErrors.map((error) => error.message).join('; '));
    }
    if (!data.cart) throw new Error('Storefront API did not return a cart');
    return mapCart(data.cart, this.simulatedCheckout);
  }

  async createCart(lines: CartLineCreationInput[] = []): Promise<Cart> {
    const data = await this.graphql<{ cartCreate: CartMutationData }>(CART_CREATE_MUTATION, {
      input: {
        lines: lines.map((line) => ({ merchandiseId: line.variantId, quantity: line.quantity })),
      },
    });
    return this.payload(data.cartCreate);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const data = await this.graphql<{ cart: RawCart | null }>(CART_QUERY, { id: cartId });
    return data.cart ? mapCart(data.cart, this.simulatedCheckout) : null;
  }

  async addLine(cartId: string, input: CartLineCreationInput): Promise<Cart> {
    const data = await this.graphql<{ cartLinesAdd: CartMutationData }>(CART_LINES_ADD_MUTATION, {
      cartId,
      lines: [{ merchandiseId: input.variantId, quantity: input.quantity }],
    });
    return this.payload(data.cartLinesAdd);
  }

  async updateLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
    const data = await this.graphql<{ cartLinesUpdate: CartMutationData }>(
      CART_LINES_UPDATE_MUTATION,
      { cartId, lines: [{ id: lineId, quantity }] },
    );
    return this.payload(data.cartLinesUpdate);
  }

  async removeLine(cartId: string, lineId: string): Promise<Cart> {
    const data = await this.graphql<{ cartLinesRemove: CartMutationData }>(
      CART_LINES_REMOVE_MUTATION,
      { cartId, lineIds: [lineId] },
    );
    return this.payload(data.cartLinesRemove);
  }

  async clearCart(cartId: string): Promise<Cart> {
    const current = await this.getCart(cartId);
    if (!current) throw new Error('Cart not found');
    if (!current.lines.length) return current;
    const data = await this.graphql<{ cartLinesRemove: CartMutationData }>(
      CART_LINES_REMOVE_MUTATION,
      { cartId, lineIds: current.lines.map((line) => line.id) },
    );
    return this.payload(data.cartLinesRemove);
  }

  async getCheckout(cartId: string): Promise<CheckoutResult> {
    const cart = await this.getCart(cartId);
    if (!cart?.checkoutUrl) {
      return { ok: false, simulated: this.simulatedCheckout, message: 'Checkout URL is unavailable.' };
    }
    return this.simulatedCheckout
      ? {
          ok: true,
          url: cart.checkoutUrl,
          simulated: true,
          message: 'mock.shop checkout is simulated. No order is created and no payment is processed.',
        }
      : {
          ok: true,
          url: cart.checkoutUrl,
          simulated: false,
          message: 'Continue to Shopify checkout.',
        };
  }
}

/** Same Cart API calls, selected when COMMERCE_PROVIDER=shopify. */
export class ShopifyStorefrontCartService extends MockShopCartService {
  constructor(storefront: StorefrontClient) {
    super(storefront, false);
  }
}
