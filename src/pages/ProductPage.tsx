import { Container } from '../components/ui/Container';
import { PageIntro } from '../components/ui/PageIntro';

export function ProductPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Product / Detail"
        title="VÉLTR"
        description="Product gallery, configurator and specifications."
      />
      <section className="py-24">
        <Container>
          <p className="label-mono text-muted-grey">Product detail</p>
        </Container>
      </section>
    </main>
  );
}
