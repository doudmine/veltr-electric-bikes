import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { CollectionPage } from '../pages/CollectionPage';
import type { Product } from '../types/product';

export async function loader({ context, request, params }: LoaderFunctionArgs) {
  const { catalogService } = getCommerceServices(context, request);
  const handle = params.handle ?? '';
  const cursor = new URL(request.url).searchParams.get('cursor');
  const [collection, collections] = await Promise.all([
    catalogService.getCollectionByHandle(handle),
    catalogService.getCollections(),
  ]);

  let products: { nodes: Product[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } } = {
    nodes: [],
    pageInfo: { hasNextPage: false, endCursor: null },
  };
  if (collection) {
    try {
      products = await catalogService.getProductsByCollection(handle, 12, cursor ?? undefined);
    } catch {
      // Treat a failed collection query as "not found" and let the page render its own state.
    }
  }

  return { collection, products, collections, handle };
}

export default function CollectionRoute() {
  const data = useLoaderData<typeof loader>();
  return <CollectionPage {...data} />;
}
