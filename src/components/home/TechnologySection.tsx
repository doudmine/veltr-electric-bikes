import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useParallax, useScrollReveal } from '../../animations/scrollAnimations';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const points = [
  {
    title: 'Integrated intelligence',
    text: 'Sensors and displays are built into the machine, not bolted on after the fact.',
  },
  {
    title: 'Sealed energy',
    text: 'Battery architecture sits inside the frame — protected, balanced and out of sight.',
  },
  {
    title: 'Measured assistance',
    text: 'Power arrives in proportion to intent. Nothing more than the moment requires.',
  },
];

export function TechnologySection() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.1 });
  useParallax(ref, { amount: 6 });

  return (
    <section ref={ref} className="border-y border-line bg-surface py-24 lg:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-reveal className="label-mono text-lime">Engineering / 002</p>
            <h2 data-reveal className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Intelligence,
              <br />
              made invisible.
            </h2>
            <p data-reveal className="mt-6 max-w-lg text-lead text-muted-grey">
              Technology should never ask for attention. Ours works quietly, behind clean surfaces,
              until the road asks for more.
            </p>

            <ol className="mt-12 space-y-6">
              {points.map((point, index) => (
                <li key={point.title} data-reveal className="flex gap-5 border-t border-line pt-5">
                  <span className="font-mono text-xs text-lime">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-lg uppercase tracking-tight text-warm-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-grey">
                      {point.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <span data-reveal className="mt-12 inline-flex">
              <Button to="/technology" variant="outline">
                Explore the technology <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </span>
          </div>

          <div data-reveal className="relative self-center">
            <div className="aspect-[4/3] overflow-hidden bg-ink">
              <img
                src="/images/tech-detail.webp"
                alt="Precision drivetrain detail in graphite tones"
                width={1400}
                height={1050}
                loading="lazy"
                data-parallax
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <p className="absolute bottom-5 left-5 border-l border-lime pl-4 label-mono text-warm-white">
              01 / Precision drivetrain
            </p>
            <p className="absolute right-4 top-5 border-l border-line-strong pl-4 label-mono text-warm-white/70">
              02 / Sealed cell
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
