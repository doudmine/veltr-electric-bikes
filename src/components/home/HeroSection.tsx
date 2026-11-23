import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function HeroSection() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-[var(--header-height)]">
      <img
        src="/images/hero-veltr-one.webp"
        alt="Minimal electric bicycle with a lime frame accent against a dark wall"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />

      <Container className="pb-10 pt-16 lg:pb-12">
        <div className="max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-lime" aria-hidden="true" />
            <p className="label-mono text-lime">001 / Urban electric</p>
          </div>

          <h1 className="font-display text-display font-medium uppercase text-warm-white">
            The future
            <br />
            moves with you.
          </h1>

          <p className="mt-8 max-w-md text-lead text-warm-white/75">
            VÉLTR ONE. Precision engineering for the city and everything beyond it.
          </p>

          <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
            <Button to="/collections" size="lg">
              Explore collection
            </Button>
            <Button to="/products/veltr-one" variant="outline" size="lg">
              Discover ONE <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
          <span>80 km est. range*</span>
          <span>Integrated lighting</span>
          <span>Smart display</span>
          <span className="ml-auto hidden items-center gap-2 lg:flex">
            Scroll to explore <ArrowDown size={14} strokeWidth={1.5} />
          </span>
        </div>
      </Container>
    </section>
  );
}
