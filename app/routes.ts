import type { RouteConfig } from '@react-router/dev/routes';

/** Existing VÉLTR URLs are preserved exactly. */
export default [
  { path: '/', file: 'routes/_index.tsx' },
  { path: 'collections', file: 'routes/collections.tsx' },
  { path: 'collections/:handle', file: 'routes/collections.$handle.tsx' },
  { path: 'products/:handle', file: 'routes/products.$handle.tsx' },
  { path: 'technology', file: 'routes/technology.tsx' },
  { path: 'about', file: 'routes/about.tsx' },
  { path: 'cart', file: 'routes/cart.tsx' },
  { path: 'search', file: 'routes/search.tsx' },
  { path: '*', file: 'routes/404.tsx' },
] satisfies RouteConfig;
