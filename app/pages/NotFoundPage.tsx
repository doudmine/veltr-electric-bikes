import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export function NotFoundPage() {
  return (
    <main className="flex min-h-[85vh] items-center">
      <Container>
        <p className="label-mono text-lime">Error / 404</p>
        <p className="mt-6 font-display text-[clamp(7rem,22vw,20rem)] font-medium leading-[0.8] tracking-[-0.07em] text-warm-white">
          404
        </p>
        <div className="mt-10 grid gap-10 border-t border-line pt-8 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-h3 font-medium uppercase">Off the map.</h1>
            <p className="mt-4 max-w-md text-lead text-muted-grey">
              This route does not exist. Let's get you moving again.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3 lg:justify-end">
            <Button to="/">Return home</Button>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 border border-line-strong px-6 py-4 font-mono text-label uppercase tracking-[0.14em] text-warm-white transition-colors hover:border-lime hover:text-lime"
            >
              Explore collection <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
