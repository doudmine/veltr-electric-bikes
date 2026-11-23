import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'outline' | 'ghost' | 'dark';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  to?: string;
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-obsidian hover:bg-warm-white',
  outline: 'border border-line-strong text-warm-white hover:border-lime hover:text-lime',
  ghost: 'text-warm-white hover:text-lime',
  dark: 'border border-graphite text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-warm-white',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2.5',
  md: 'px-6 py-3.5',
  lg: 'px-8 py-4',
};

export function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...rest
}: ButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-2 font-mono text-label uppercase tracking-[0.14em]',
    'transition-colors duration-300 ease-expo disabled:pointer-events-none disabled:opacity-40',
    variants[variant],
    sizes[size],
    className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
