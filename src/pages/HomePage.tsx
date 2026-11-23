import { BrandStatement } from '../components/home/BrandStatement';
import { CollectionPreview } from '../components/home/CollectionPreview';
import { FeaturedProduct } from '../components/home/FeaturedProduct';
import { HeroSection } from '../components/home/HeroSection';
import { LifestyleSection } from '../components/home/LifestyleSection';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { TechnologySection } from '../components/home/TechnologySection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <BrandStatement />
      <FeaturedProduct />
      <TechnologySection />
      <CollectionPreview />
      <LifestyleSection />
      <PhilosophySection />
      <NewsletterSection />
    </main>
  );
}
