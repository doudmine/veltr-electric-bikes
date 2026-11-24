import type { ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useLoaderData,
  useRouteError,
  type LinksFunction,
  type LoaderFunctionArgs,
  type MetaFunction,
} from 'react-router';
import { CartDrawer } from './components/commerce/CartDrawer';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { CartProvider } from './contexts/CartContext';
import type { Cart } from './types/cart';
import { toClientCart } from './lib/commerce/cart-public';
import { getCartId } from './lib/commerce/cart-session.server';
import { getCommerceConfig } from './lib/commerce/config.server';
import { getCommerceServices } from './lib/commerce/services.server';
import stylesheet from './styles/globals.css?url';

export const meta: MetaFunction = () => [
  { title: 'VÉLTR — The Future Moves With You.' },
  {
    name: 'description',
    content: 'VÉLTR — premium electric mobility. The future moves with you.',
  },
];

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
];

export async function loader({ context, request }: LoaderFunctionArgs) {
  const { cartService } = getCommerceServices(context, request);
  const cartId = getCartId(request);
  const cart = cartId ? await cartService.getCart(cartId).catch(() => null) : null;
  return {
    cart: toClientCart(cart),
    simulatedCheckout: getCommerceConfig(context.env).isMock,
  };
}

function AppProviders({
  initialCart,
  simulatedCheckout,
  children,
}: {
  initialCart: Cart;
  simulatedCheckout: boolean;
  children: ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider initialCart={initialCart} simulatedCheckout={simulatedCheckout}>
        {children}
      </CartProvider>
    </MotionConfig>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#101211" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { cart, simulatedCheckout } = useLoaderData<typeof loader>();
  return (
    <AppProviders initialCart={cart} simulatedCheckout={simulatedCheckout}>
      <div className="min-h-screen bg-obsidian text-warm-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-lime focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:text-obsidian"
        >
          Skip to content
        </a>
        <Header />
        <div id="main-content" tabIndex={-1} className="outline-none">
          <Outlet />
        </div>
        <Footer />
        <CartDrawer />
      </div>
    </AppProviders>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Something went wrong.';

  return (
    <main className="flex min-h-[80vh] items-center">
      <div className="mx-auto w-full max-w-shell px-5">
        <p className="label-mono text-lime">Error</p>
        <h1 className="mt-6 font-display text-h1 uppercase">{message}</h1>
        <a
          href="/"
          className="mt-10 inline-flex border border-line-strong px-6 py-4 font-mono text-label uppercase tracking-[0.14em] text-warm-white"
        >
          Return home
        </a>
      </div>
    </main>
  );
}
