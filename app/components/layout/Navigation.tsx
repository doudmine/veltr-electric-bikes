import { NavLink } from 'react-router';

export const navigationLinks = [
  { to: '/collections', label: 'Shop' },
  { to: '/search', label: 'Search' },
  { to: '/technology', label: 'Technology' },
  { to: '/about', label: 'About' },
];

export function Navigation({
  onNavigate,
  className = '',
  linkClassName = '',
}: {
  onNavigate?: () => void;
  className?: string;
  linkClassName?: string;
}) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {navigationLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            [
              'font-mono text-label uppercase tracking-[0.14em] transition-colors duration-300',
              isActive ? 'text-lime' : 'text-warm-white hover:text-lime',
              linkClassName,
            ].join(' ')
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
