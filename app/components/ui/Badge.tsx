import type { ReactNode } from 'react';

export function Badge({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center border border-line-strong px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey ${className}`}
    >
      {children}
    </span>
  );
}
