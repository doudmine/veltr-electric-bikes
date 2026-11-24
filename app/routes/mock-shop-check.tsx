import type { LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';

/** Temporary Phase 2 verification route. Removed once loaders are wired in Phase 3. */
export async function loader({ context, request }: LoaderFunctionArgs) {
  const { catalogService, cartService } = getCommerceServices(context, request);
  const [products, collections, search] = await Promise.all([
    catalogService.getProducts(3),
    catalogService.getCollections(),
    catalogService.searchProducts('cargo', 3),
  ]);

  const first = products.nodes[0];
  const cart = await cartService.createCart(
    first?.variants[0] ? [{ variantId: first.variants[0].id, quantity: 1 }] : [],
  );
  const fetched = await cartService.getCart(cart.id);
  const updated = fetched?.lines[0]
    ? await cartService.updateLine(cart.id, fetched.lines[0].id, 2)
    : null;
  const removed = updated?.lines[0]
    ? await cartService.removeLine(cart.id, updated.lines[0].id)
    : null;
  const checkout = await cartService.getCheckout(cart.id);

  return {
    products: products.nodes.map((product) => ({
      handle: product.handle,
      title: product.title,
      price: product.price,
      images: product.images.length,
      variants: product.variants.length,
      specifications: product.specifications.length,
    })),
    pageInfo: products.pageInfo,
    collections: collections.map((collection) => ({
      handle: collection.handle,
      products: collection.productHandles.length,
    })),
    search: search.map((product) => product.handle),
    cart: {
      lines: cart.lines.length,
      subtotal: cart.subtotal,
      simulatedCheckout: cart.isSimulatedCheckout,
    },
    fetchedLines: fetched?.lines.length ?? null,
    updatedQuantity: updated?.lines[0]?.quantity ?? null,
    removedLines: removed?.lines.length ?? null,
    checkout: { ok: checkout.ok, simulated: checkout.simulated, hasUrl: Boolean(checkout.url) },
  };
}

export default function MockShopCheck() {
  return <main className="p-10 font-mono text-sm">Phase 2 diagnostic — see JSON response.</main>;
}
