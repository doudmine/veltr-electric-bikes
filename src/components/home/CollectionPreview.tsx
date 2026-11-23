import { ArrowUpRight } from 'lucide-react';
import { useFeaturedProducts } from '../../hooks/useProducts';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { ProductCard } from '../ui/ProductCard';

export function CollectionPreview() {
  const { products, isLoading } = useFeaturedProducts();

  return (
    <section id="collection" className="py-24 lg:py-36">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="label-mono text-lime">Collection / 003</p>
            <h2 className="mt-6 max-w-2xl font-display text-h2 font-medium uppercase text-balance">
              Three machines. One direction.
            </h2>
          </div>
          <Button to="/collections" variant="outline">
            View all <ArrowUpRight size={16} strokeWidth={1.5} />
          </Button>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }, (_, index) => (
                <div key={index} aria-hidden="true">
                  <div className="aspect-[4/5] animate-pulse bg-surface" />
                  <div className="mt-5 h-5 w-2/3 animate-pulse bg-surface" />
                </div>
              ))
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>

        <p className="mt-10 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
          * Range and performance figures are illustrative estimates.
        </p>
      </Container>
    </section>
  );
}
