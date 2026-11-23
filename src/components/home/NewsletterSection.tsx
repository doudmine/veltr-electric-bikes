import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="border-t border-line py-24 lg:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="label-mono text-lime">Stay in motion / 005</p>
            <h2 className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Never stand still.
            </h2>
            <p className="mt-6 max-w-md text-lead text-muted-grey">
              Notes on design, engineering and the next move. Nothing else.
            </p>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col justify-end gap-4">
            <label htmlFor="newsletter-email" className="label-mono text-muted-grey">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@domain.com"
                className="min-w-0 flex-1 border border-line-strong bg-transparent px-4 py-4 text-warm-white outline-none placeholder:text-muted-grey focus:border-lime"
              />
              <Button type="submit">
                Subscribe <ArrowUpRight size={16} strokeWidth={1.5} />
              </Button>
            </div>
            <p aria-live="polite" className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey">
              {submitted
                ? 'Thanks — you are on the list. Demo only, no email is sent.'
                : 'Concept store demo. No email is sent.'}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
