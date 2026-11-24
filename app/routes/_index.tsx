import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { HomePage } from '../pages/HomePage';

export async function loader({ context, request }: LoaderFunctionArgs) {
  const { catalogService } = getCommerceServices(context, request);
  const [products, collections] = await Promise.all([
    catalogService.getProducts(12),
    catalogService.getCollections(),
  ]);
  return { products: products.nodes, collections };
}

export default function IndexRoute() {
  const { products, collections } = useLoaderData<typeof loader>();
  return <HomePage products={products} collections={collections} />;
}
