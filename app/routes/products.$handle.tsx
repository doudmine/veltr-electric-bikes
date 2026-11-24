import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { ProductPage } from '../pages/ProductPage';

export async function loader({ context, request, params }: LoaderFunctionArgs) {
  const { catalogService } = getCommerceServices(context, request);
  const handle = params.handle ?? '';
  const [product, related] = await Promise.all([
    catalogService.getProductByHandle(handle),
    catalogService.getProducts(6),
  ]);
  return { product, related: related.nodes.filter((candidate) => candidate.handle !== handle).slice(0, 3) };
}

export default function ProductRoute() {
  const data = useLoaderData<typeof loader>();
  return <ProductPage {...data} />;
}
