import { useRef } from 'react';
import { useParallax, useScrollReveal } from '../../animations/scrollAnimations';
import { Container } from '../ui/Container';

export function LifestyleSection() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.15 });
  useParallax(ref, { amount: 7 });

  return (
    <section id="life" ref={ref} className="pb-24 lg:pb-36">
      <Container>
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:gap-6">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden bg-surface lg:aspect-auto lg:h-[78vh]">
            <img
              src="/images/lifestyle-trail.webp"
              alt="Cyclist on a winding road through a dark forest"
              width={1600}
              height={1000}
              loading="lazy"
              data-parallax
              className="h-full w-full scale-110 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <p className="absolute bottom-7 left-7 max-w-sm font-display text-h3 font-medium uppercase leading-tight text-warm-white sm:bottom-10 sm:left-10">
              Built for the in-between.
            </p>
          </div>

          <div data-reveal className="relative aspect-[4/3] overflow-hidden bg-surface lg:mt-24 lg:aspect-auto lg:h-[60vh]">
            <img
              src="/images/lifestyle-urban.webp"
              alt="Bicycle on a city street at night"
              width={1600}
              height={1000}
              loading="lazy"
              data-parallax
              className="h-full w-full scale-110 object-cover"
            />
            <p className="absolute bottom-5 left-5 label-mono text-warm-white">
              After dark / City
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
