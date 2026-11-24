import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { TechnologyPage } from '../pages/TechnologyPage';

export async function loader({ context, request }: LoaderFunctionArgs) {
  const { catalogService } = getCommerceServices(context, request);
  const products = await catalogService.getProducts(12);
  return { products: products.nodes };
}

export default function TechnologyRoute() {
  const { products } = useLoaderData<typeof loader>();
  return <TechnologyPage products={products} />;
}
