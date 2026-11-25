import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../../animations/scrollAnimations';
import type { Product } from '../../types/product';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ProductCard } from '../ui/ProductCard';

export function CollectionPreview({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.1 });
  useScrollReveal(ref, { selector: '[data-card]', stagger: 0.12, resetKey: products.length });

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
          {products.map((product) => (
            <div key={product.id} data-card>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <p className="mt-10 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
          Catalog data from the live Shopify demonstration store.
        </p>
      </Container>
    </section>
  );
}
