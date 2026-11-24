import type { Product } from '../../types/product';

export function ProductSpecifications({ product }: { product: Product }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[0.4fr_1fr]">
      <p className="label-mono text-lime">Technical data</p>
      <div>
        <dl className="divide-y divide-line border-y border-line">
          {product.specifications.map((specification) => (
            <div
              key={specification.label}
              className="flex flex-wrap items-center justify-between gap-4 py-5"
            >
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
                {specification.label}
              </dt>
              <dd className="text-sm text-warm-white">{specification.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
          * Figures marked are illustrative estimates for demonstration.
        </p>
      </div>
    </div>
  );
}
