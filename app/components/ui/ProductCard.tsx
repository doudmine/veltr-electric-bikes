import type { MouseEvent } from 'react';
import { Link } from 'react-router';
import { Plus } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import type { Product } from '../../types/product';
import { formatPrice } from '../../utils/formatPrice';

export function ProductCard({ product }: { product: Product }) {
  const { addLine } = useCart();
  const primaryImage = product.images[0];
  const defaultVariant = product.variants.find((variant) => variant.availableForSale);

  const quickAdd = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!defaultVariant) return;
    void addLine({
      variantId: defaultVariant.id,
      productHandle: product.handle,
      title: product.title,
      variantTitle: defaultVariant.title,
      price: defaultVariant.price,
      quantity: 1,
      image: defaultVariant.image ?? primaryImage,
    });
  };

  return (
    <div className="group relative">
      <Link to={`/products/${product.handle}`} className="block focus-visible:outline-offset-8">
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

        <div className="mt-5 flex items-start justify-between gap-4 pr-10">
          <div>
            <h3 className="font-display text-xl uppercase tracking-tight text-warm-white transition-colors group-hover:text-lime">
              {product.title}
            </h3>
            <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
              {defaultVariant?.title ?? 'Unavailable'}
            </p>
          </div>
          <p className="shrink-0 font-mono text-sm text-warm-white">{formatPrice(product.price)}</p>
        </div>
      </Link>

      <button
        type="button"
        onClick={quickAdd}
        disabled={!defaultVariant}
        aria-label={`Quick add ${product.title} to cart`}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-lime text-obsidian transition-colors hover:bg-warm-white disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus size={18} strokeWidth={1.5} />
      </button>
    </div>
  );
}
