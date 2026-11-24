import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useHeroEntrance, useParallax } from '../../animations/scrollAnimations';
import type { Product } from '../../types/product';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function HeroSection({ featuredProduct }: { featuredProduct?: Product }) {
  const ref = useRef<HTMLElement>(null);
  useHeroEntrance(ref);
  useParallax(ref, { amount: 5 });

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pt-[var(--header-height)]"
    >
      <img
        src="/images/hero-veltr-one.webp"
        alt="Minimal electric bicycle with a lime frame accent against a dark wall"
        width={1920}
        height={1080}
        fetchPriority="high"
        data-parallax
        className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />

      <Container className="pb-10 pt-16 lg:pb-12">
        <div className="max-w-4xl">
          <div data-hero-eyebrow className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-lime" aria-hidden="true" />
            <p className="label-mono text-lime">001 / Urban electric</p>
          </div>

          <h1 className="font-display text-display font-medium uppercase text-warm-white">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">The future</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">moves with you.</span>
            </span>
          </h1>

          <p data-hero-copy className="mt-6 max-w-md text-lead text-warm-white/75">
            {featuredProduct
              ? `${featuredProduct.title}. ${featuredProduct.description}`
              : 'Precision engineering for the city and everything beyond it.'}
          </p>

          <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
            <span data-hero-cta className="inline-flex">
              <Button to="/collections" size="lg">
                Explore collection
              </Button>
            </span>
            <span data-hero-cta className="inline-flex">
              <Button to={featuredProduct ? `/products/${featuredProduct.handle}` : '/collections'} variant="outline" size="lg">
                Discover {featuredProduct?.title ?? 'the collection'} <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </span>
          </div>
        </div>

        <div
          data-hero-meta
          className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey"
        >
          <span>{featuredProduct?.productType ?? 'Electric mobility'}</span>
          <span>{featuredProduct?.options.join(' / ') || 'Configurable'}</span>
          <span>{featuredProduct?.availableForSale ? 'Available now' : 'Sold out'}</span>
          <span className="ml-auto hidden items-center gap-2 lg:flex">
            Scroll to explore <ArrowDown size={14} strokeWidth={1.5} />
          </span>
        </div>
      </Container>
    </section>
  );
}
