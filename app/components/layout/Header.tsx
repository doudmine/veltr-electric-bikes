import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';
import { Navigation } from './Navigation';

export function Header() {
  const { cart, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const itemCount = cart.lines.reduce((total, line) => total + line.quantity, 0);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-obsidian/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          to="/"
          aria-label="VÉLTR home"
          className="font-display text-lg tracking-[0.24em] text-warm-white sm:text-xl"
        >
          VÉLTR
        </Link>

        <Navigation className="hidden items-center gap-9 lg:flex" />

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            className="relative flex h-11 w-11 items-center justify-center text-warm-white transition-colors hover:text-lime"
          >
            <ShoppingBag size={19} strokeWidth={1.5} />
            {itemCount > 0 && (
              <motion.span
                key={itemCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="absolute right-0 top-1 flex h-4 min-w-4 items-center justify-center bg-lime px-1 font-mono text-[0.625rem] text-obsidian"
              >
                {itemCount}
              </motion.span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center text-warm-white lg:hidden"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
