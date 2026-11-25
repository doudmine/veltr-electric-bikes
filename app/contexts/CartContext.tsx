import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { useFetcher } from 'react-router';
import type { Cart, CartLineInput } from '../types/cart';

export interface CartActionData {
  cart: Cart;
  message: string;
  checkoutUrl?: string;
  token?: string;
}

interface CartContextValue {
  cart: Cart;
  isLoading: boolean;
  isOpen: boolean;
  checkoutMessage: string;
  checkoutUrl?: string;
  simulatedCheckout: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (input: CartLineInput) => void;
  updateLine: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  checkout: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  initialCart,
  simulatedCheckout,
  children,
}: {
  initialCart: Cart;
  simulatedCheckout: boolean;
  children: ReactNode;
}) {
  const [cart, setCart] = useState<Cart>(initialCart);
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const [checkoutUrl, setCheckoutUrl] = useState<string | undefined>(initialCart.checkoutUrl);
  const lastToken = useRef<string | null>(null);
  const submissionCount = useRef(0);
  const fetcher = useFetcher<CartActionData>();

  useEffect(() => {
    const result = fetcher.data;
    if (!result?.token || result.token === lastToken.current) return;
    lastToken.current = result.token;
    setCart(result.cart);
    setCheckoutMessage(result.message ?? '');
    setCheckoutUrl(result.checkoutUrl);
  }, [fetcher.data]);

  const submit = useCallback(
    (fields: Record<string, string>) => {
      const token = String(++submissionCount.current);
      fetcher.submit({ ...fields, token }, { method: 'post', action: '/cart' });
    },
    [fetcher],
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addLine = useCallback(
    (input: CartLineInput) => {
      setIsOpen(true);
      submit({
        intent: 'add',
        variantId: input.variantId,
        quantity: String(input.quantity),
      });
    },
    [submit],
  );

  const updateLine = useCallback(
    (lineId: string, quantity: number) => {
      submit({ intent: 'update', lineId, quantity: String(quantity) });
    },
    [submit],
  );

  const removeLine = useCallback(
    (lineId: string) => submit({ intent: 'remove', lineId }),
    [submit],
  );

  const clearCart = useCallback(() => submit({ intent: 'clear' }), [submit]);
  const checkout = useCallback(() => submit({ intent: 'checkout' }), [submit]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isLoading: fetcher.state !== 'idle',
      isOpen,
      checkoutMessage,
      checkoutUrl,
      simulatedCheckout,
      openCart,
      closeCart,
      addLine,
      updateLine,
      removeLine,
      clearCart,
      checkout,
    }),
    [cart, fetcher.state, isOpen, checkoutMessage, checkoutUrl, simulatedCheckout, openCart, closeCart, addLine, updateLine, removeLine, clearCart, checkout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside a CartProvider');
  return context;
}
