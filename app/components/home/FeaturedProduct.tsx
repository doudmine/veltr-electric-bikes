import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useParallax, useScrollReveal } from '../../animations/scrollAnimations';
import type { Product } from '../../types/product';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function FeaturedProduct({ product }: { product?: Product }) {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.1 });
  useParallax(ref, { amount: 6 });

  const details = (product?.specifications ?? []).slice(0, 3);

  return (
    <section ref={ref} className="overflow-hidden py-24 lg:py-36">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div data-reveal className="relative lg:-mt-10">
            <div className="relative aspect-[4/3] overflow-hidden bg-surface">
              <img
                src="/images/featured-one.webp"
                alt="Frame and front wheel detail of an electric bicycle"
                width={1400}
                height={1050}
                loading="lazy"
                data-parallax
                className="h-full w-full scale-110 object-cover"
              />
              <span className="absolute bottom-4 left-4 label-mono text-warm-white">
                Fig. 01 — {product?.title ?? 'VÉLTR'}
              </span>
            </div>
            <div className="absolute -bottom-6 -right-2 hidden h-24 w-24 border-b border-r border-lime lg:block" aria-hidden="true" />
          </div>

          <div>
            <p data-reveal className="label-mono text-lime">Featured / 001</p>
            <h2 data-reveal className="mt-6 font-display text-h2 font-medium uppercase">
              {product?.title ?? 'VÉLTR'}
            </h2>
            <p data-reveal className="mt-6 max-w-lg text-lead text-muted-grey">
              {product?.description ??
                'A quieter way through the city. Electric mobility distilled into its cleanest form.'}
            </p>

            <dl data-reveal className="mt-12 divide-y divide-line border-y border-line">
              {details.map((detail) => (
                <div key={detail.label} className="flex items-center justify-between gap-6 py-4">
                  <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
                    {detail.label}
                  </dt>
                  <dd className="font-mono text-sm text-warm-white">{detail.value}</dd>
                </div>
              ))}
            </dl>

            <span data-reveal className="mt-10 inline-flex">
              <Button to={product ? `/products/${product.handle}` : '/collections'}>
                View {product?.title ?? 'collection'} <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
