import { Link } from 'react-router';
import { formatPrice } from '../../utils/formatPrice';
import type { Product } from '../../types/product';

export function ProductCard({ product }: { product: Product }) {
  const primaryImage = product.images[0];

  return (
    <Link to={`/products/${product.handle}`} className="group block focus-visible:outline-offset-8">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        {primaryImage && (
          <img
            src={primaryImage.src}
            alt={primaryImage.altText}
            width={primaryImage.width}
            height={primaryImage.height}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute left-4 top-4 border border-line-strong bg-obsidian/70 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-warm-white backdrop-blur-sm">
          {product.productType}
        </span>
        {!product.availableForSale && (
          <span className="absolute bottom-4 left-4 label-mono text-lime">Sold out</span>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl uppercase tracking-tight text-warm-white transition-colors group-hover:text-lime">
            {product.title}
          </h3>
          <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
            {product.variants.length} {product.variants.length === 1 ? 'variant' : 'variants'}
          </p>
        </div>
        <p className="shrink-0 font-mono text-sm text-warm-white">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
