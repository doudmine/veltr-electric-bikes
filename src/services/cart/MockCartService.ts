import type { Cart, CartLine, CartLineInput, CheckoutResult } from '../../types/cart';
import type { Money } from '../../types/product';
import type { CartService } from './CartService';

const STORAGE_KEY = 'veltr.cart.v1';
const MAX_QUANTITY = 99;

const EMPTY_CART: Cart = {
  id: 'mock-cart',
  lines: [],
  subtotal: { amount: '0.00', currencyCode: 'USD' },
};

const canPersist = (() => {
  if (typeof window === 'undefined') return false;
  try {
    return Boolean(window.localStorage);
  } catch {
    return false;
  }
})();

function readCart(): Cart {
  if (!canPersist) return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CART;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as Cart).lines)) {
      return EMPTY_CART;
    }
    return parsed as Cart;
  } catch {
    return EMPTY_CART;
  }
}

function calculateSubtotal(lines: CartLine[]): Money {
  const currencyCode = lines[0]?.price.currencyCode ?? 'USD';
  const total = lines.reduce(
    (sum, line) => sum + Number(line.price.amount) * line.quantity,
    0,
  );
  return { amount: total.toFixed(2), currencyCode };
}

/** Local, clearly-labeled mock cart. No payment is processed. */
export class MockCartService implements CartService {
  private persist(cart: Cart): Cart {
    const next: Cart = { ...cart, subtotal: calculateSubtotal(cart.lines) };
    if (canPersist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Private mode or full storage — the in-memory cart still works.
      }
    }
    return next;
  }

  async getCart(): Promise<Cart> {
    return readCart();
  }

  async addLine(input: CartLineInput): Promise<Cart> {
    const cart = readCart();
    const existing = cart.lines.find((line) => line.id === input.variantId);
    const quantity = Math.max(1, Math.min(input.quantity, MAX_QUANTITY));
    const lines: CartLine[] = existing
      ? cart.lines.map((line) =>
          line.id === input.variantId
            ? { ...line, quantity: Math.min(line.quantity + quantity, MAX_QUANTITY) }
            : line,
        )
      : [
          ...cart.lines,
          {
            id: input.variantId,
            productHandle: input.productHandle,
            variantId: input.variantId,
            title: input.title,
            variantTitle: input.variantTitle,
            price: input.price,
            quantity,
            image: input.image,
          },
        ];
    return this.persist({ ...cart, lines });
  }

  async updateLine(lineId: string, quantity: number): Promise<Cart> {
    if (quantity <= 0) return this.removeLine(lineId);
    const cart = readCart();
    const lines = cart.lines.map((line) =>
      line.id === lineId
        ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) }
        : line,
    );
    return this.persist({ ...cart, lines });
  }

  async removeLine(lineId: string): Promise<Cart> {
    const cart = readCart();
    return this.persist({ ...cart, lines: cart.lines.filter((line) => line.id !== lineId) });
  }

  async clearCart(): Promise<Cart> {
    return this.persist({ ...EMPTY_CART, lines: [] });
  }

  async checkout(): Promise<CheckoutResult> {
    return {
      ok: false,
      reason: 'not_connected',
      message: 'Checkout is a placeholder in this concept store. No payment is processed.',
    };
  }
}
