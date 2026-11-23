import { useEffect, useRef } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Button } from '../ui/Button';

export function CartDrawer() {
  const { cart, isOpen, closeCart } = useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const itemCount = cart.lines.reduce((total, line) => total + line.quantity, 0);

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-line bg-obsidian"
      >
        <div className="flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-line px-6">
          <p className="label-mono text-warm-white">
            Cart <span className="text-lime">[{itemCount}]</span>
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-11 w-11 items-center justify-center text-warm-white transition-colors hover:text-lime"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <ShoppingBag size={32} strokeWidth={1} className="text-muted-grey" />
          <p className="mt-6 font-display text-2xl uppercase">Your cart is empty</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-grey">
            Explore the collection and find the machine that moves with you.
          </p>
          <Button to="/collections" onClick={closeCart} className="mt-8">
            Explore collection
          </Button>
        </div>

        <div className="shrink-0 border-t border-line px-6 py-5">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
            Checkout is a placeholder in this concept store.
          </p>
        </div>
      </aside>
    </div>
  );
}
