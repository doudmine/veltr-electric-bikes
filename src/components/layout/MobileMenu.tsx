import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import { X } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Navigation } from './Navigation';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] as const }}
          className="fixed inset-0 z-40 flex flex-col bg-obsidian lg:hidden"
        >
          <div className="flex h-[var(--header-height)] items-center justify-between border-b border-line px-5">
            <span className="font-display text-lg tracking-[0.24em]">VÉLTR</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center text-warm-white"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>
          <div className="flex flex-1 flex-col justify-between px-5 py-10">
            <Navigation
              onNavigate={onClose}
              className="flex flex-col items-start gap-7"
              linkClassName="!font-display !text-h2 !tracking-[-0.035em]"
            />
            <div className="space-y-3">
              <p className="label-mono text-lime">The future moves with you.</p>
              <Link
                to="/collections"
                onClick={onClose}
                className="block border border-line-strong px-6 py-4 text-center font-mono text-label uppercase tracking-[0.14em]"
              >
                Explore collection
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
