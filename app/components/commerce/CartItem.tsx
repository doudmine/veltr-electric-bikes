import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import type { CartLine } from '../../types/cart';
import { formatPrice } from '../../utils/formatPrice';

export function CartItem({
  line,
  onNavigate,
}: {
  line: CartLine;
  onNavigate?: () => void;
}) {
  const { updateLine, removeLine } = useCart();
  const lineImage = line.image;
  const lineTotal = Number(line.price.amount) * line.quantity;

  return (
    <li className="flex gap-4 border-b border-line py-5">
      <Link
        to={`/products/${line.productHandle}`}
        onClick={onNavigate}
        aria-label={`View ${line.title}`}
        className="h-24 w-20 shrink-0 overflow-hidden bg-surface"
      >
        {lineImage && (
          <img
            src={lineImage.src}
            alt={lineImage.altText}
            width={lineImage.width}
            height={lineImage.height}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/products/${line.productHandle}`}
              onClick={onNavigate}
              className="font-display text-base uppercase leading-tight text-warm-white hover:text-lime"
            >
              {line.title}
            </Link>
            <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
              {line.variantTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void removeLine(line.id)}
            aria-label={`Remove ${line.title} ${line.variantTitle} from cart`}
            className="flex h-8 w-8 shrink-0 items-center justify-center text-muted-grey transition-colors hover:text-lime"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center border border-line-strong">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => void updateLine(line.id, line.quantity - 1)}
              disabled={line.quantity <= 1}
              aria-label={`Decrease quantity of ${line.title} ${line.variantTitle}`}
              className="flex h-8 w-8 items-center justify-center text-warm-white transition-colors hover:text-lime disabled:pointer-events-none disabled:opacity-30"
            >
              <Minus size={13} strokeWidth={1.5} />
            </motion.button>
            <span aria-live="polite" className="min-w-7 text-center font-mono text-xs text-warm-white">
              {line.quantity}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => void updateLine(line.id, line.quantity + 1)}
              aria-label={`Increase quantity of ${line.title} ${line.variantTitle}`}
              className="flex h-8 w-8 items-center justify-center text-warm-white transition-colors hover:text-lime"
            >
              <Plus size={13} strokeWidth={1.5} />
            </motion.button>
          </div>
          <p className="font-mono text-sm text-warm-white">
            {formatPrice({ amount: lineTotal.toFixed(2), currencyCode: line.price.currencyCode })}
          </p>
        </div>
      </div>
    </li>
  );
}
