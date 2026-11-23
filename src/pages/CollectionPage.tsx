import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';

export function CollectionPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Collection / 001—003"
        title="Machines for the modern movement."
        description="Three flagships, engineered around one idea: effortless forward motion."
      />
      <section className="py-24">
        <Container>
          <p className="label-mono text-muted-grey">Collection grid</p>
        </Container>
      </section>
    </main>
  );
}
