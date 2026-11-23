import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useScrollReveal } from '../../animations/scrollAnimations';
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
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-intro-reveal]', stagger: 0.1 });

  return (
    <section
      ref={ref}
      className="border-b border-line bg-surface pb-20 pt-[calc(var(--header-height)+5rem)]"
    >
      <Container>
        <p data-intro-reveal className="label-mono mb-6 text-lime">{eyebrow}</p>
        <h1 data-intro-reveal className="max-w-5xl font-display text-h1 font-medium uppercase text-warm-white">
          {title}
        </h1>
        {description && (
          <p data-intro-reveal className="mt-8 max-w-xl text-lead text-muted-grey">{description}</p>
        )}
      </Container>
    </section>
  );
}
