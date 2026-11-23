import { RouterProvider } from 'react-router';
import { CartProvider } from '../contexts/CartContext';
import { MockCartService } from '../services/cart/MockCartService';
import { router } from './router';

/** Single composition root. Swap this instance for a ShopifyCartService later
 * without changing any UI component. */
const cartService = new MockCartService();

export function App() {
  return (
    <CartProvider cartService={cartService}>
      <RouterProvider router={router} />
    </CartProvider>
  );
}
