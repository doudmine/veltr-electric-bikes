import { AnimatePresence, motion } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { Product, ProductImage } from '../../types/product';

export function ProductGallery({
  product,
  activeImage,
  onSelect,
}: {
  product: Product;
  activeImage: ProductImage | null;
  onSelect: (image: ProductImage) => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="grid gap-4 lg:grid-cols-[88px_1fr] lg:gap-5">
      <div className="order-2 flex gap-3 overflow-x-auto pb-1 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {product.images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => onSelect(image)}
            aria-label={`View product image ${index + 1}`}
            aria-pressed={image.id === activeImage?.id}
            className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-colors ${
              image.id === activeImage?.id ? 'border-lime' : 'border-line hover:border-muted-grey'
            }`}
          >
            <img
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="relative order-1 aspect-[4/5] overflow-hidden bg-surface lg:order-2">
        {activeImage ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.altText}
              width={activeImage.width}
              height={activeImage.height}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        ) : (
          <div className="flex h-full w-full items-center justify-center border border-line">
            <span className="label-mono text-muted-grey">Imagery not available</span>
          </div>
        )}
      </div>
    </div>
  );
}
