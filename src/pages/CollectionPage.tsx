import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { ProductCard } from '../components/ui/ProductCard';
import { useCollection, useProducts } from '../hooks/useProducts';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title';

const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  title: 'Title: A–Z',
};

export function CollectionPage() {
  const { handle } = useParams<{ handle: string }>();
  const { collection, isLoading: collectionLoading } = useCollection(handle);
  const { products, isLoading: productsLoading } = useProducts();
  const [typeFilter, setTypeFilter] = useState('all');
  const [sort, setSort] = useState<SortOption>('featured');

  const collectionProducts = useMemo(
    () => products.filter((product) => collection?.productHandles.includes(product.handle)),
    [products, collection],
  );

  const productTypes = useMemo(
    () => Array.from(new Set(collectionProducts.map((product) => product.productType))),
    [collectionProducts],
  );

  const visibleProducts = useMemo(() => {
    if (!collection) return [];
    const filtered =
      typeFilter === 'all'
        ? collectionProducts
        : collectionProducts.filter((product) => product.productType === typeFilter);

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
        sorted.sort(
          (a, b) =>
            collection.productHandles.indexOf(a.handle) -
            collection.productHandles.indexOf(b.handle),
        );
    }
    return sorted;
  }, [collection, collectionProducts, typeFilter, sort]);

  const isLoading = collectionLoading || productsLoading;

  if (!isLoading && !collection) {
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

  return (
    <main>
      <PageIntro
        eyebrow={`Collection / ${handle ?? 'all'}`}
        title={collection?.title ?? 'Loading collection…'}
        description={collection?.description}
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
              <label htmlFor="sort-products" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-products"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="border border-line-strong bg-obsidian px-4 py-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-warm-white outline-none focus:border-lime"
              >
                {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                  <option key={option} value={option}>
                    {sortLabels[option]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }, (_, index) => (
                  <div key={index} aria-hidden="true">
                    <div className="aspect-[4/5] animate-pulse bg-surface" />
                    <div className="mt-5 h-5 w-2/3 animate-pulse bg-surface" />
                  </div>
                ))
              : visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>

          {!isLoading && visibleProducts.length === 0 && (
            <p className="py-20 text-center font-mono text-label uppercase tracking-[0.14em] text-muted-grey">
              No products match this filter.
            </p>
          )}

          <p className="mt-16 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
            * Range and performance figures are illustrative estimates.
          </p>
        </Container>
      </section>
    </main>
  );
}
