import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';
import { Button } from '../components/ui/Button';

export function CartPage() {
  return (
    <main>
      <PageIntro eyebrow="Cart / Overview" title="Your selection." />
      <section className="py-24">
        <Container>
          <p className="text-muted-grey">Your cart is empty.</p>
          <Button to="/collections" className="mt-8">
            Explore collection
          </Button>
        </Container>
      </section>
    </main>
  );
}
