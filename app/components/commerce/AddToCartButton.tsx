import { ShoppingBag } from 'lucide-react';
import { Button } from '../ui/Button';
import { formatPrice } from '../../utils/formatPrice';
import type { Money } from '../../types/product';

export function AddToCartButton({
  onClick,
  disabled,
  price,
}: {
  onClick: () => void;
  disabled?: boolean;
  price: Money;
}) {
  return (
    <Button type="button" onClick={onClick} disabled={disabled} size="lg" className="w-full">
      <ShoppingBag size={16} strokeWidth={1.5} />
      Add to cart — {formatPrice(price)}
    </Button>
  );
}
