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
      <Header />
      <Suspense fallback={<PageFallback />}>
        <Outlet />
      </Suspense>
      <Footer />
      <CartDrawer />
      <ScrollRestoration />
    </div>
  );
}
