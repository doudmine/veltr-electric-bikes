import type { ReactNode } from 'react';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}
    >
      {eyebrow && <p className="label-mono mb-5 text-lime">{eyebrow}</p>}
      <h2 className="font-display text-h2 font-medium uppercase text-warm-white">{title}</h2>
      {description && (
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-grey">{description}</p>
      )}
    </div>
  );
}
