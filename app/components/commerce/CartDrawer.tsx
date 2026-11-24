import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';

export function CartDrawer() {
  const { cart, isLoading, isOpen, closeCart } = useCart();
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, closeCart]);

  const itemCount = cart.lines.reduce((total, line) => total + line.quantity, 0);
  const isEmpty = cart.lines.length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="fixed inset-0 z-[60]"
        >
          <button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] as const }}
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

            {isLoading ? (
              <div className="flex flex-1 items-center justify-center">
                <span className="label-mono text-muted-grey">Loading cart…</span>
              </div>
            ) : isEmpty ? (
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
            ) : (
              <ul className="flex-1 overflow-y-auto px-6">
                {cart.lines.map((line) => (
                  <CartItem key={line.id} line={line} onNavigate={closeCart} />
                ))}
              </ul>
            )}

            <div className="shrink-0 px-6 py-5">
              {!isEmpty && !isLoading && <CartSummary />}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
