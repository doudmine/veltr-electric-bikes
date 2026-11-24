import { motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { AddToCartButton } from '../commerce/AddToCartButton';
import type { Product, ProductVariant } from '../../types/product';

const swatches: Record<string, string> = {
  Obsidian: '#101211',
  Graphite: '#343a38',
  'Warm White': '#f0f0ea',
  'Electric Lime': '#d7ff35',
};

export function ProductConfigurator({
  product,
  selectedVariant,
  onVariantChange,
  quantity,
  onQuantityChange,
  onAddToCart,
}: {
  product: Product;
  selectedVariant: ProductVariant;
  onVariantChange: (variant: ProductVariant) => void;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const tap = reducedMotion ? undefined : { scale: 0.95 };

  return (
    <div className="mt-12 border-t border-line pt-10">
      <fieldset>
        <legend className="label-mono text-muted-grey">
          Color — <span className="text-warm-white">{selectedVariant.title}</span>
        </legend>
        <div className="mt-5 flex flex-wrap gap-3">
          {product.variants.map((variant) => (
            <motion.button
              key={variant.id}
              type="button"
              whileTap={tap}
              disabled={!variant.availableForSale}
              aria-pressed={variant.id === selectedVariant.id}
              onClick={() => onVariantChange(variant)}
              className={`flex items-center gap-3 border px-4 py-3 transition-colors disabled:pointer-events-none disabled:opacity-40 ${
                variant.id === selectedVariant.id
                  ? 'border-lime text-warm-white'
                  : 'border-line-strong text-muted-grey hover:border-warm-white hover:text-warm-white'
              }`}
            >
              <span
                className="h-5 w-5 rounded-full border border-line-strong"
                style={{ backgroundColor: swatches[variant.title] ?? '#343a38' }}
                aria-hidden="true"
              />
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em]">
                {variant.title}
              </span>
            </motion.button>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex flex-wrap items-end gap-6">
        <div>
          <p className="label-mono text-muted-grey">Quantity</p>
          <div className="mt-3 flex items-center gap-4">
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
              className="flex h-11 w-11 items-center justify-center border border-line-strong text-warm-white transition-colors hover:border-lime hover:text-lime"
            >
              <Minus size={16} strokeWidth={1.5} />
            </motion.button>
            <span aria-live="polite" className="min-w-8 text-center font-mono text-sm text-warm-white">
              {quantity}
            </span>
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => onQuantityChange(Math.min(99, quantity + 1))}
              aria-label="Increase quantity"
              className="flex h-11 w-11 items-center justify-center border border-line-strong text-warm-white transition-colors hover:border-lime hover:text-lime"
            >
              <Plus size={16} strokeWidth={1.5} />
            </motion.button>
          </div>
        </div>

        <div className="min-w-[260px] flex-1">
          <AddToCartButton
            onClick={onAddToCart}
            disabled={!selectedVariant.availableForSale}
            price={selectedVariant.price}
          />
        </div>
      </div>

      <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
        Demo store — no payment is processed at checkout.
      </p>
    </div>
  );
}
