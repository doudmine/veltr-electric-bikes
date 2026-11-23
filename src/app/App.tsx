import { MotionConfig } from 'motion/react';
import { RouterProvider } from 'react-router';
import { CartProvider } from '../contexts/CartContext';
import { CatalogProvider } from '../contexts/CatalogContext';
import { MockCartService } from '../services/cart/MockCartService';
import { MockCatalogService } from '../services/catalog/MockCatalogService';
import { router } from './router';

/** Single composition root. Swap these instances for Shopify-backed services
 * later without changing any UI component. */
const cartService = new MockCartService();
const catalogService = new MockCatalogService();

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CatalogProvider catalogService={catalogService}>
        <CartProvider cartService={cartService}>
          <RouterProvider router={router} />
        </CartProvider>
      </CatalogProvider>
    </MotionConfig>
  );
}
