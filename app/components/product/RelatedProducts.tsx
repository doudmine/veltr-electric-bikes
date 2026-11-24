import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { ProductCard } from '../ui/ProductCard';
import type { Product } from '../../types/product';

export function RelatedProducts({
  product,
  products,
}: {
  product: Product;
  products: Product[];
}) {
  const related = products
    .filter((candidate) => candidate.handle !== product.handle)
    .sort(
      (a, b) =>
        Number(b.productType === product.productType) -
        Number(a.productType === product.productType),
    )
    .slice(0, 3);

  return (
    <section className="py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-mono text-lime">Continue exploring</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase">Related machines.</h2>
          </div>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.14em] text-warm-white transition-colors hover:text-lime"
          >
            All products <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((candidate) => (
            <ProductCard key={candidate.id} product={candidate} />
          ))}
        </div>
      </Container>
    </section>
  );
}
