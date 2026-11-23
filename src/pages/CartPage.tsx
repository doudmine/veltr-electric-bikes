import { ShoppingBag } from 'lucide-react';
import { CartItem } from '../components/commerce/CartItem';
import { CartSummary } from '../components/commerce/CartSummary';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { useCart } from '../hooks/useCart';

export function CartPage() {
  const { cart, isLoading } = useCart();

  return (
    <main>
      <PageIntro
        eyebrow="Cart / Overview"
        title="Your selection."
        description="Review your configuration before proceeding."
      />

      <section className="py-16 lg:py-24">
        <Container>
          {isLoading ? (
            <span className="label-mono text-muted-grey">Loading cart…</span>
          ) : cart.lines.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
              <ShoppingBag size={36} strokeWidth={1} className="text-muted-grey" />
              <h2 className="mt-8 font-display text-h3 font-medium uppercase">Nothing selected yet.</h2>
              <p className="mt-4 max-w-sm text-muted-grey">
                Your cart is empty. The collection is a good place to start.
              </p>
              <Button to="/collections" className="mt-10">
                Explore collection
              </Button>
            </div>
          ) : (
            <div className="grid gap-14 lg:grid-cols-[1fr_360px] lg:gap-20">
              <div>
                <p className="label-mono text-lime">
                  Items [{String(cart.lines.length).padStart(2, '0')}]
                </p>
                <ul className="mt-6 border-t border-line">
                  {cart.lines.map((line) => (
                    <CartItem key={line.id} line={line} />
                  ))}
                </ul>
              </div>
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="label-mono text-muted-grey">Order summary</p>
                <div className="mt-6">
                  <CartSummary />
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
