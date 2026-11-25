import { data, type ActionFunctionArgs } from 'react-router';
import { toClientCart } from '../lib/commerce/cart-public';
import {
  clearCartCookie,
  getCartId,
  setCartCookie,
} from '../lib/commerce/cart-session.server';
import { getCommerceServices } from '../lib/commerce/services.server';
import { CartPage } from '../pages/CartPage';

export async function action({ context, request }: ActionFunctionArgs) {
  const form = await request.formData();
  const intent = String(form.get('intent') ?? '');
  const token = String(form.get('token') ?? '');
  const { cartService } = getCommerceServices(context, request);
  const cartId = getCartId(request);
  const headers = new Headers();

  let message = '';
  let checkoutUrl: string | undefined;
  let cart = cartId ? await cartService.getCart(cartId).catch(() => null) : null;

  switch (intent) {
    case 'add': {
      const variantId = String(form.get('variantId') ?? '');
      const quantity = Number(form.get('quantity') ?? 1);
      if (!variantId) {
        message = 'No variant was selected.';
        break;
      }
      try {
        cart = cartId
          ? await cartService.addLine(cartId, { variantId, quantity })
          : await cartService.createCart([{ variantId, quantity }]);
      } catch {
        // Stale or invalid cart cookie — start a fresh Storefront cart.
        cart = await cartService.createCart([{ variantId, quantity }]);
      }
      if (cart.id !== cartId) setCartCookie(headers, cart.id);
      break;
    }
    case 'update': {
      if (!cart) {
        message = 'Your cart is empty.';
        break;
      }
      cart = await cartService.updateLine(cart.id, String(form.get('lineId') ?? ''), Number(form.get('quantity') ?? 1));
      break;
    }
    case 'remove': {
      if (!cart) {
        message = 'Your cart is empty.';
        break;
      }
      cart = await cartService.removeLine(cart.id, String(form.get('lineId') ?? ''));
      break;
    }
    case 'clear': {
      if (cart) await cartService.clearCart(cart.id);
      clearCartCookie(headers);
      cart = null;
      message = 'Cart cleared.';
      break;
    }
    case 'checkout': {
      if (!cart) {
        message = 'Your cart is empty.';
        break;
      }
      const result = await cartService.getCheckout(cart.id);
      message = result.message;
      checkoutUrl = result.url;
      break;
    }
    default:
      message = 'Unknown cart action.';
  }

  return data(
    { cart: toClientCart(cart), message, checkoutUrl: checkoutUrl ?? cart?.checkoutUrl, token },
    { headers },
  );
}

export default CartPage;
