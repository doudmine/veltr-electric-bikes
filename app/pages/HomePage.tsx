import { BrandStatement } from '../components/home/BrandStatement';
import { CollectionPreview } from '../components/home/CollectionPreview';
import { FeaturedProduct } from '../components/home/FeaturedProduct';
import { HeroSection } from '../components/home/HeroSection';
import { LifestyleSection } from '../components/home/LifestyleSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { TechnologySection } from '../components/home/TechnologySection';
import type { Product, ProductCollection } from '../lib/commerce/types';

export function HomePage({
  products,
  collections: _collections,
}: {
  products: Product[];
  collections: ProductCollection[];
}) {
  const featured = products[0];

  return (
    <main>
      <HeroSection featuredProduct={featured} />
      <BrandStatement />
      <FeaturedProduct product={featured} />
      <TechnologySection />
      <CollectionPreview products={products.slice(0, 3)} />
      <LifestyleSection />
      <PhilosophySection />
      <NewsletterSection />
    </main>
  );
}
