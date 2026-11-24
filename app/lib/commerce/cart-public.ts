import type { Cart } from '../../types/cart';

const EMPTY_CART: Cart = {
  id: 'current',
  lines: [],
  subtotal: { amount: '0.00', currencyCode: 'USD' },
};

/** Replaces the server-only cart ID with an opaque placeholder before any
 * cart data is serialized into the React Router document or action response. */
export function toClientCart(cart: Cart | null): Cart {
  if (!cart) return EMPTY_CART;
  const { id: _serverId, ...rest } = cart;
  return { ...rest, id: 'current' };
}
