import { Search } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { ProductCard } from '../components/ui/ProductCard';
import type { Product } from '../types/product';

export function SearchPage({ query, products }: { query: string; products: Product[] }) {
  return (
    <main>
      <PageIntro
        eyebrow="Search / Catalogue"
        title="Find your machine."
        description="Search the current mock.shop catalog by name, type or description."
      />

      <section className="py-14 lg:py-20">
        <Container>
          <form action="/search" method="get" className="flex w-full max-w-2xl items-stretch">
            <label htmlFor="search-query" className="sr-only">Search products</label>
            <input
              id="search-query"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Try “cargo” or “commuter”"
              className="min-w-0 flex-1 border border-line-strong bg-transparent px-4 py-4 text-warm-white outline-none placeholder:text-muted-grey focus:border-lime"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex w-14 shrink-0 items-center justify-center bg-lime text-obsidian transition-colors hover:bg-warm-white"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
          </form>

          {query && (
            <p className="mt-8 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
              [{String(products.length).padStart(2, '0')}] results for “{query}”
            </p>
          )}

          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {query && products.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-display text-h3 uppercase">No matches.</p>
              <p className="mt-4 text-muted-grey">Try a different term or browse the full collection.</p>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
