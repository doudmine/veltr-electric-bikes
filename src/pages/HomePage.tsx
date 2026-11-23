import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export function HomePage() {
  return (
    <main>
      <section className="relative flex min-h-screen items-center overflow-hidden pt-[var(--header-height)]">
        <Container>
          <p className="label-mono mb-8 text-lime">Electric mobility / 001</p>
          <h1 className="font-display text-display font-medium uppercase text-warm-white">
            The future
            <br />
            moves with you.
          </h1>
          <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
            <Button to="/collections" size="lg">
              Explore collection
            </Button>
            <Button to="/technology" variant="outline" size="lg">
              The technology
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
