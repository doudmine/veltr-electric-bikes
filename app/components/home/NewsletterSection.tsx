import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../../animations/scrollAnimations';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function NewsletterSection() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  useScrollReveal(ref, { selector: '[data-reveal]', stagger: 0.1 });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section ref={ref} className="border-t border-line py-24 lg:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p data-reveal className="label-mono text-lime">Stay in motion / 005</p>
            <h2 data-reveal className="mt-6 font-display text-h2 font-medium uppercase text-balance">
              Never stand still.
            </h2>
            <p data-reveal className="mt-6 max-w-md text-lead text-muted-grey">
              Notes on design, engineering and the next move. Nothing else.
            </p>
          </div>

          <form onSubmit={onSubmit} data-reveal className="flex flex-col justify-end gap-4">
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
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={submitted ? 'submitted' : 'idle'}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                aria-live="polite"
                className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-grey"
              >
                {submitted
                  ? 'Thanks — you are on the list. Demo only, no email is sent.'
                  : 'Concept store demo. No email is sent.'}
              </motion.p>
            </AnimatePresence>
          </form>
        </div>
      </Container>
    </section>
  );
}
