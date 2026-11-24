import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { CartService } from '../services/cart/CartService';
import type { Cart, CartLineInput, CheckoutResult } from '../types/cart';

const EMPTY_CART: Cart = {
  id: 'mock-cart',
  lines: [],
  subtotal: { amount: '0.00', currencyCode: 'USD' },
};

interface CartContextValue {
  cart: Cart;
  isLoading: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (input: CartLineInput) => Promise<void>;
  updateLine: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  checkout: () => Promise<CheckoutResult>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  cartService,
  children,
}: {
  cartService: CartService;
  children: ReactNode;
}) {
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let active = true;
    cartService
      .getCart()
      .then((next) => {
        if (active) setCart(next);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [cartService]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addLine = useCallback(
    async (input: CartLineInput) => {
      setCart(await cartService.addLine(input));
      setIsOpen(true);
    },
    [cartService],
  );

  const updateLine = useCallback(
    async (lineId: string, quantity: number) => {
      setCart(await cartService.updateLine(lineId, quantity));
    },
    [cartService],
  );

  const removeLine = useCallback(
    async (lineId: string) => {
      setCart(await cartService.removeLine(lineId));
    },
    [cartService],
  );

  const clearCart = useCallback(async () => {
    setCart(await cartService.clearCart());
  }, [cartService]);

  const checkout = useCallback(() => cartService.checkout(), [cartService]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isLoading,
      isOpen,
      openCart,
      closeCart,
      addLine,
      updateLine,
      removeLine,
      clearCart,
      checkout,
    }),
    [cart, isLoading, isOpen, openCart, closeCart, addLine, updateLine, removeLine, clearCart, checkout],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside a CartProvider');
  return context;
}
