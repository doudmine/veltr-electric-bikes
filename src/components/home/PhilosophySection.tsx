import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

const principles = [
  { number: '01', title: 'Precision', text: 'Nothing decorative. Everything considered.' },
  { number: '02', title: 'Silence', text: 'Progress without noise.' },
  { number: '03', title: 'Autonomy', text: 'Go further, on your own terms.' },
];

export function PhilosophySection() {
  return (
    <section id="philosophy" className="bg-warm-white py-24 text-obsidian lg:py-36">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[16/10] overflow-hidden bg-graphite">
            <img
              src="/images/philosophy.webp"
              alt="Mountain landscape reflected in a still lake at dusk"
              width={1600}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <p className="absolute bottom-4 left-4 label-mono text-warm-white">
              Fig. 03 — Form follows purpose
            </p>
          </div>

          <div>
            <p className="label-mono text-graphite">Brand philosophy / 004</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Every detail
              <br />
              is a decision.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-graphite">
              We reduce until only purpose remains. What is left is a machine that feels obvious —
              one you understand the moment you move with it.
            </p>

            <div className="mt-12 grid gap-6 border-t border-graphite/20 pt-8 sm:grid-cols-3">
              {principles.map((principle) => (
                <div key={principle.number}>
                  <p className="font-mono text-xs text-graphite">{principle.number}</p>
                  <h3 className="mt-3 font-display text-lg uppercase">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite opacity-75">
                    {principle.text}
                  </p>
                </div>
              ))}
            </div>

            <Button to="/about" variant="dark" className="mt-12">
              Our story
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
