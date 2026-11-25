import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useFetcher } from 'react-router';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { ProductCard } from '../components/ui/ProductCard';
import type { Page, ProductCollection } from '../lib/commerce/types';
import type { Product } from '../types/product';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title';

const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  title: 'Title: A–Z',
};

interface CollectionPageProps {
  collection: ProductCollection | null;
  products: Page<Product>;
  collections: ProductCollection[];
  handle?: string | null;
}

export function CollectionPage({ collection, products, collections, handle }: CollectionPageProps) {
  const [items, setItems] = useState<Product[]>(products.nodes);
  const [cursor, setCursor] = useState<string | null>(products.pageInfo.endCursor);
  const [hasNextPage, setHasNextPage] = useState(products.pageInfo.hasNextPage);
  const [requestedCursor, setRequestedCursor] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const lastCursor = useRef<string | null>(null);
  const fetcher = useFetcher();

  useEffect(() => {
    setItems(products.nodes);
    setCursor(products.pageInfo.endCursor);
    setHasNextPage(products.pageInfo.hasNextPage);
    setRequestedCursor(null);
    lastCursor.current = null;
  }, [products]);

  useEffect(() => {
    const data = fetcher.data as { products?: Page<Product> } | undefined;
    const next = data?.products;
    const usedCursor = requestedCursor;
    if (!next || !usedCursor || lastCursor.current === usedCursor) return;
    lastCursor.current = usedCursor;
    setItems((current) => {
      const known = new Set(current.map((product) => product.handle));
      return [...current, ...next.nodes.filter((product) => !known.has(product.handle))];
    });
    setCursor(next.pageInfo.endCursor);
    setHasNextPage(next.pageInfo.hasNextPage);
  }, [fetcher.data, requestedCursor]);

  const productTypes = useMemo(
    () => Array.from(new Set(items.map((product) => product.productType))),
    [items],
  );

  const visibleProducts = useMemo(() => {
    const filtered =
      typeFilter === 'all' ? items : items.filter((product) => product.productType === typeFilter);
    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => Number(a.price.amount) - Number(b.price.amount));
        break;
      case 'price-desc':
        sorted.sort((a, b) => Number(b.price.amount) - Number(a.price.amount));
        break;
      case 'title':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        break;
    }
    return sorted;
  }, [items, typeFilter, sort]);

  if (handle && !collection) {
    return (
      <main>
        <PageIntro
          eyebrow="Collection / 404"
          title="This collection does not exist."
          description="Explore the full range instead."
        />
        <section className="py-20">
          <Container>
            <Link to="/collections" className="label-mono text-lime">
              ← All products
            </Link>
          </Container>
        </section>
      </main>
    );
  }

  const relatedCollections = collections
    .filter((item) => item.handle !== collection?.handle && item.handle !== 'frontpage')
    .slice(0, 3);

  return (
    <main>
      <PageIntro
        eyebrow={`Collection / ${handle ?? 'all'}`}
        title={collection?.title ?? 'All products'}
        description={collection?.description ?? 'The complete electric mobility range.'}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2">
              {['all', ...productTypes].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  aria-pressed={typeFilter === type}
                  className={`border px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] transition-colors ${
                    typeFilter === type
                      ? 'border-lime bg-lime text-obsidian'
                      : 'border-line-strong text-muted-grey hover:border-warm-white hover:text-warm-white'
                  }`}
                >
                  {type === 'all' ? 'All' : type}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
                [{String(visibleProducts.length).padStart(2, '0')}] products
              </span>
              <label htmlFor="sort-products" className="sr-only">Sort products</label>
              <select
                id="sort-products"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="border border-line-strong bg-obsidian px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-warm-white outline-none focus:border-lime"
              >
                {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                  <option key={option} value={option}>{sortLabels[option]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {visibleProducts.length === 0 && (
            <p className="py-20 text-center font-mono text-label uppercase tracking-[0.14em] text-muted-grey">
              No products match this filter.
            </p>
          )}

          <div className="mt-16 flex flex-col items-center gap-6">
            {hasNextPage && cursor && (
              <button
                type="button"
                onClick={() => {
                  setRequestedCursor(cursor);
                  fetcher.load(`${handle ? `/collections/${handle}` : '/collections'}?cursor=${encodeURIComponent(cursor)}`);
                }}
                disabled={fetcher.state !== 'idle'}
                className="border border-line-strong px-8 py-4 font-mono text-label uppercase tracking-[0.14em] text-warm-white transition-colors hover:border-lime hover:text-lime disabled:opacity-40"
              >
                {fetcher.state === 'loading' ? 'Loading…' : 'Load more'}
              </button>
            )}
            {relatedCollections.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-4 border-t border-line pt-8">
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
                  Explore:
                </span>
                {relatedCollections.map((item) => (
                  <Link
                    key={item.id}
                    to={`/collections/${item.handle}`}
                    className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-warm-white hover:text-lime"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <p className="mt-12 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
            Catalog data provided by the live Shopify demonstration store.
          </p>
        </Container>
      </section>
    </main>
  );
}
