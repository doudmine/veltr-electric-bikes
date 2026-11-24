import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useParallax, useScrollReveal } from '../animations/scrollAnimations';
import { TechDiagram } from '../components/technology/TechDiagram';
import { SpecComparison } from '../components/technology/SpecComparison';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import type { Product } from '../types/product';

const systems = [
  {
    number: '01',
    title: 'Power, contained.',
    text: 'The battery lives inside the frame — protected from the elements and removed from the silhouette. Balance stays low; the design stays clean.',
    image: '/images/tech-detail.webp',
    alt: 'Precision drivetrain detail in graphite tones',
  },
  {
    number: '02',
    title: 'Assist, calibrated.',
    text: 'A control unit reads cadence, torque and speed, then delivers only the power the moment requires. Acceleration feels intentional, never abrupt.',
    image: '/images/performance-motion.webp',
    alt: 'Performance rider in motion at dusk',
  },
  {
    number: '03',
    title: 'Interface, quiet.',
    text: 'The display appears when it is useful and recedes when it is not. Information is reduced to what matters: speed, assistance, remaining distance.',
    image: '/images/product-one.webp',
    alt: 'Minimal urban electric bicycle with a lime frame accent',
  },
];

export function TechnologyPage({ products }: { products: Product[] }) {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.09 });
  useParallax(ref, { amount: 6 });

  return (
    <main ref={ref}>
      <PageIntro
        eyebrow="Engineering / Philosophy"
        title="Intelligence, made invisible."
        description="A look inside the fictional systems behind every VÉLTR machine."
      />

      <section className="relative overflow-hidden">
        <div className="relative h-[52vh] min-h-72 overflow-hidden bg-surface">
          <img
            src="/images/tech-detail.webp"
            alt="Macro detail of a precision drivetrain"
            width={1400}
            height={1050}
            data-parallax
            className="h-full w-full scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
          <div className="absolute bottom-8 left-0 right-0">
            <Container>
              <p className="label-mono text-lime">System / 001</p>
              <p className="mt-4 max-w-2xl font-display text-h3 font-medium uppercase leading-tight text-warm-white">
                Designed to be felt, not seen.
              </p>
            </Container>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-36">
        <Container>
          <div data-reveal className="max-w-3xl">
            <p className="label-mono text-lime">Three systems / One logic</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Nothing added. Nothing missing.
            </h2>
            <p className="mt-6 text-lead text-muted-grey">
              We treat technology as a material. It should serve the ride and then step aside.
            </p>
          </div>

          <div className="mt-16 space-y-20">
            {systems.map((system) => (
              <div key={system.number} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div data-reveal className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <img
                    src={system.image}
                    alt={system.alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    data-parallax
                    className="h-full w-full scale-110 object-cover"
                  />
                </div>
                <div data-reveal>
                  <p className="font-mono text-xs text-lime">{system.number}</p>
                  <h3 className="mt-4 font-display text-h3 font-medium uppercase">{system.title}</h3>
                  <p className="mt-5 max-w-md text-lead text-muted-grey">{system.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-24">
        <Container>
          <div data-reveal className="max-w-2xl">
            <p className="label-mono text-lime">Architecture / 002</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase">Signal path.</h2>
            <p className="mt-6 text-muted-grey">
              Four systems, one continuous exchange of information. A conceptual map of how the
              machine thinks.
            </p>
          </div>
          <div data-reveal className="mt-12">
            <TechDiagram />
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-32">
        <Container>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="label-mono text-lime">Data / 003</p>
              <h2 className="mt-6 font-display text-h2 font-medium uppercase">By the numbers.</h2>
            </div>
            <p className="max-w-sm font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.14em] text-muted-grey">
              All specifications are fictional demonstration data. Range figures are estimates.
            </p>
          </div>
          <div data-reveal className="mt-12">
            <SpecComparison products={products} />
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20">
        <Container>
          <div data-reveal className="flex flex-wrap items-center justify-between gap-8">
            <div>
              <p className="label-mono text-lime">Next / Collection</p>
              <h2 className="mt-4 font-display text-h3 uppercase">See the systems at work.</h2>
            </div>
            <span className="inline-flex">
              <Button to="/collections">
                Explore collection <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </span>
          </div>
        </Container>
      </section>
    </main>
  );
}
