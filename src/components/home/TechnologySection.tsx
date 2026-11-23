import { ArrowUpRight } from 'lucide-react';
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
  return (
    <section className="border-y border-line bg-surface py-24 lg:py-36">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="label-mono text-lime">Engineering / 002</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Intelligence,
              <br />
              made invisible.
            </h2>
            <p className="mt-6 max-w-lg text-lead text-muted-grey">
              Technology should never ask for attention. Ours works quietly, behind clean surfaces,
              until the road asks for more.
            </p>

            <ol className="mt-12 space-y-6">
              {points.map((point, index) => (
                <li key={point.title} className="flex gap-5 border-t border-line pt-5">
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

            <Button to="/technology" variant="outline" className="mt-12">
              Explore the technology <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </div>

          <div className="relative self-center">
            <div className="aspect-[4/3] overflow-hidden bg-ink">
              <img
                src="/images/tech-detail.webp"
                alt="Precision drivetrain detail in graphite tones"
                width={1400}
                height={1050}
                loading="lazy"
                className="h-full w-full object-cover"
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
