import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export function NotFoundPage() {
  return (
    <main className="flex min-h-[80vh] items-center">
      <Container>
        <p className="label-mono text-lime">Error / 404</p>
        <h1 className="mt-6 font-display text-h1 uppercase">Off the map.</h1>
        <p className="mt-6 max-w-md text-lead text-muted-grey">
          This route does not exist. Let's get you moving again.
        </p>
        <Button to="/" className="mt-10">
          Return home
        </Button>
      </Container>
    </main>
  );
}
