import type { ReactNode } from 'react';
import { Container } from './Container';

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <section className="border-b border-line bg-surface pb-20 pt-[calc(var(--header-height)+5rem)]">
      <Container>
        <p className="label-mono mb-6 text-lime">{eyebrow}</p>
        <h1 className="max-w-5xl font-display text-h1 font-medium uppercase text-warm-white">
          {title}
        </h1>
        {description && (
          <p className="mt-8 max-w-xl text-lead text-muted-grey">{description}</p>
        )}
      </Container>
    </section>
  );
}
