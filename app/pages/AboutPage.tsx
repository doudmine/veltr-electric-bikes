import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useParallax, useScrollReveal } from '../animations/scrollAnimations';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';

const milestones = [
  { year: '2021', title: 'A question', text: 'What would a bicycle feel like if nothing unnecessary survived?' },
  { year: '2022', title: 'First prototype', text: 'A single frame, integrated cell and a display reduced to one line of information.' },
  { year: '2023', title: 'VÉLTR ONE', text: 'The urban platform. Quiet, composed, and built around the daily route.' },
  { year: '2024', title: 'VÉLTR X', text: 'A performance study in suspension and measured assistance.' },
  { year: '2026', title: 'VÉLTR CARGO', text: 'A modular platform concept for carrying more without compromising movement.' },
];

const values = [
  { number: '01', title: 'Precision', text: 'Every surface is resolved. Nothing is left to chance.' },
  { number: '02', title: 'Silence', text: 'The best technology is the kind you stop noticing.' },
  { number: '03', title: 'Autonomy', text: 'Machines that extend your own sense of possibility.' },
];

export function AboutPage() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.09 });
  useParallax(ref, { amount: 6 });

  return (
    <main ref={ref}>
      <PageIntro
        eyebrow="About / VÉLTR"
        title="We build what moves you forward."
        description="A fictional brand study in premium electric mobility."
      />

      <section className="bg-warm-white py-24 text-obsidian lg:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p data-reveal className="label-mono text-graphite">01 / Manifesto</p>
            </div>
            <div className="lg:col-span-9">
              <h2 data-reveal className="font-display text-h1 font-medium uppercase text-balance">
                Movement is the message.
              </h2>
              <div className="mt-14 grid gap-10 md:grid-cols-2">
                <p data-reveal className="text-lg leading-relaxed text-graphite">
                  VÉLTR began with a simple constraint: remove everything that does not serve the
                  ride. What remained was a set of machines that feel less like products and more
                  like extensions of intent.
                </p>
                <p data-reveal className="text-base leading-relaxed text-graphite opacity-75">
                  We are a fictional brand, built as a design study. Every specification, price and
                  milestone here is demonstration data — created to explore how premium electric
                  mobility could look, feel and communicate.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 lg:py-32">
        <Container>
          <div data-reveal className="max-w-2xl">
            <p className="label-mono text-lime">02 / Trajectory</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase">A short history.</h2>
            <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
              Fictional timeline — demonstration data
            </p>
          </div>

          <ol className="mt-14 border-t border-line">
            {milestones.map((milestone) => (
              <li
                key={milestone.year}
                data-reveal
                className="grid gap-3 border-b border-line py-7 sm:grid-cols-[120px_1fr_1.4fr] sm:items-baseline"
              >
                <span className="font-mono text-xs text-lime">{milestone.year}</span>
                <h3 className="font-display text-xl uppercase text-warm-white">{milestone.title}</h3>
                <p className="text-sm leading-relaxed text-muted-grey">{milestone.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-24 lg:py-32">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div data-reveal className="relative aspect-[16/10] overflow-hidden bg-ink">
              <img
                src="/images/philosophy.webp"
                alt="Mountain landscape reflected in a still lake at dusk"
                width={1600}
                height={900}
                loading="lazy"
                data-parallax
                className="h-full w-full scale-110 object-cover"
              />
            </div>
            <div>
              <p data-reveal className="label-mono text-lime">03 / Principles</p>
              <h2 data-reveal className="mt-6 font-display text-h2 font-medium uppercase">
                What we hold to.
              </h2>
              <div className="mt-12 space-y-7">
                {values.map((value) => (
                  <div key={value.number} data-reveal className="flex gap-6 border-t border-line pt-6">
                    <span className="font-mono text-xs text-lime">{value.number}</span>
                    <div>
                      <h3 className="font-display text-lg uppercase text-warm-white">{value.title}</h3>
                      <p className="mt-2 text-sm text-muted-grey">{value.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <div className="relative h-[50vh] min-h-72 overflow-hidden bg-surface">
          <img
            src="/images/lifestyle-field.webp"
            alt="Electric bicycle with a rear rack in an open landscape"
            width={1600}
            height={900}
            loading="lazy"
            data-parallax
            className="h-full w-full scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
          <div className="absolute bottom-10 left-0 right-0">
            <Container>
              <p data-reveal className="label-mono text-lime">04 / In practice</p>
              <p
                data-reveal
                className="mt-4 max-w-2xl font-display text-h3 font-medium uppercase leading-tight text-warm-white"
              >
                Designed for the space between destinations.
              </p>
            </Container>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <Container>
          <div data-reveal className="flex flex-wrap items-center justify-between gap-8">
            <div>
              <p className="label-mono text-lime">Next / Technology</p>
              <h2 className="mt-4 font-display text-h3 uppercase">How it works.</h2>
            </div>
            <span className="inline-flex">
              <Button to="/technology" variant="outline">
                Explore technology <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </span>
          </div>
        </Container>
      </section>

      <NewsletterSection />
    </main>
  );
}
