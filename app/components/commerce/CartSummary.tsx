import { Link } from 'react-router';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import { Button } from '../ui/Button';

export function CartSummary() {
  const { cart, checkout, clearCart, checkoutMessage, checkoutUrl, simulatedCheckout } = useCart();

  return (
    <div className="border-t border-line pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="label-mono text-muted-grey">Subtotal</span>
        <span className="font-mono text-lg text-warm-white">{formatPrice(cart.subtotal)}</span>
      </div>
      <p className="mt-3 font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.14em] text-muted-grey">
        {simulatedCheckout
          ? 'mock.shop checkout is simulated. No order or payment is created.'
          : 'Shipping and taxes are calculated at checkout.'}
      </p>

      {!simulatedCheckout && checkoutUrl ? (
        <a
          href={checkoutUrl}
          className="mt-6 block w-full bg-lime px-6 py-4 text-center font-mono text-label uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-warm-white"
        >
          Continue to checkout
        </a>
      ) : (
        <Button type="button" onClick={checkout} className="mt-6 w-full">
          Checkout — placeholder
        </Button>
      )}
      <p aria-live="polite" className="mt-4 min-h-8 text-xs leading-relaxed text-lime">
        {checkoutMessage}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <Link to="/collections" className="label-mono text-muted-grey hover:text-lime">
          Continue shopping
        </Link>
        <button
          type="button"
          onClick={clearCart}
          className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey transition-colors hover:text-lime"
        >
          Clear cart
        </button>
      </div>
    </div>
  );
}
