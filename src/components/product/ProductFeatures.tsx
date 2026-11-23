import { Container } from '../ui/Container';
import type { Product } from '../../types/product';

export function ProductFeatures({ product }: { product: Product }) {
  return (
    <section className="border-y border-line bg-surface py-20">
      <Container>
        <p className="label-mono text-lime">Features / {product.title}</p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {product.features.map((feature, index) => (
            <div key={feature.title} className="border-t border-line pt-6">
              <span className="font-mono text-xs text-lime">0{index + 1}</span>
              <h3 className="mt-4 font-display text-lg uppercase leading-tight text-warm-white">
                {feature.title}
              </h3>
              {feature.description && (
                <p className="mt-3 text-sm leading-relaxed text-muted-grey">
                  {feature.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
