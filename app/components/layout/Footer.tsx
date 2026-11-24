import { Link } from 'react-router';
import { Container } from '../ui/Container';

const explore = [
  { to: '/collections', label: 'All products' },
  { to: '/search', label: 'Search' },
  { to: '/technology', label: 'Technology' },
  { to: '/about', label: 'About VÉLTR' },
  { to: '/cart', label: 'Cart' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink pt-16 pb-8">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl tracking-[0.2em]">VÉLTR</p>
            <p className="mt-5 max-w-xs font-mono text-[0.6875rem] uppercase tracking-[0.16em] leading-relaxed text-muted-grey">
              The future moves with you.
            </p>
          </div>

          <div>
            <p className="label-mono mb-5 text-lime">Explore</p>
            <ul className="space-y-3">
              {explore.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-warm-white transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-mono mb-5 text-lime">Concept</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-grey">
              A fictional electric mobility brand. Products, prices and performance figures are
              illustrative demonstration data.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey sm:flex-row sm:justify-between">
          <p>© 2026 VÉLTR. All rights reserved.</p>
          <p>Designed for the future of movement.</p>
        </div>
      </Container>
    </footer>
  );
}
