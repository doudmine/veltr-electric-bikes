import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../../animations/scrollAnimations';
import { useFeaturedProducts } from '../../hooks/useProducts';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ProductCard } from '../ui/ProductCard';

export function CollectionPreview() {
  const ref = useRef<HTMLElement>(null);
  const { products, isLoading } = useFeaturedProducts();
  const resetKey = isLoading ? 'loading' : 'loaded';

  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.1 });
  useScrollReveal(ref, { selector: '[data-card]', stagger: 0.12, resetKey });

  return (
    <section id="collection" ref={ref} className="py-24 lg:py-36">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p data-reveal className="label-mono text-lime">Collection / 003</p>
            <h2 data-reveal className="mt-6 max-w-2xl font-display text-h2 font-medium uppercase text-balance">
              Three machines. One direction.
            </h2>
          </div>
          <span data-reveal className="inline-flex">
            <Button to="/collections" variant="outline">
              View all <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </span>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }, (_, index) => (
                <div key={index} data-card aria-hidden="true">
                  <div className="aspect-[4/5] animate-pulse bg-surface" />
                  <div className="mt-5 h-5 w-2/3 animate-pulse bg-surface" />
                </div>
              ))
            : products.map((product) => (
                <div key={product.id} data-card>
                  <ProductCard product={product} />
                </div>
              ))}
        </div>

        <p className="mt-10 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
          * Range and performance figures are illustrative estimates.
        </p>
      </Container>
    </section>
  );
}
