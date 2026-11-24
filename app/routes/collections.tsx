import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { CollectionPage } from '../pages/CollectionPage';

export async function loader({ context, request }: LoaderFunctionArgs) {
  const { catalogService } = getCommerceServices(context, request);
  const cursor = new URL(request.url).searchParams.get('cursor');
  const [products, collections] = await Promise.all([
    catalogService.getProducts(12, cursor ?? undefined),
    catalogService.getCollections(),
  ]);
  return { products, collections, collection: null, handle: null };
}

export default function CollectionsRoute() {
  const data = useLoaderData<typeof loader>();
  return <CollectionPage {...data} />;
}
