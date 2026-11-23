import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router';
import { CartDrawer } from '../components/commerce/CartDrawer';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <span className="label-mono text-muted-grey">Loading…</span>
    </div>
  );
}

export function RootLayout() {
  return (
    <div className="min-h-screen bg-obsidian text-warm-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-lime focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:text-obsidian"
      >
        Skip to content
      </a>
      <Header />
      <div id="main-content" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
      <CartDrawer />
      <ScrollRestoration />
    </div>
  );
}
