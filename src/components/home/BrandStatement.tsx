import { Container } from '../ui/Container';

export function BrandStatement() {
  return (
    <section className="bg-warm-white py-24 text-obsidian lg:py-40">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="label-mono text-graphite">01 / Our position</p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-display text-h1 font-medium uppercase text-balance">
              Less machine.
              <br />
              More movement.
            </h2>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <p className="text-lg leading-relaxed text-graphite">
                VÉLTR is a study in reduction. Every component earns its place. Electric
                performance, integrated intelligence and a silence that lets the city breathe.
              </p>
              <p className="text-base leading-relaxed text-graphite opacity-75">
                We design for the space between destinations — the daily route, the long way home,
                the first light on an open road. The technology disappears. The feeling remains.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
