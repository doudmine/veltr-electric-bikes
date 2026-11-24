import { useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { getCommerceServices } from '../lib/commerce/services.server';
import { SearchPage } from '../pages/SearchPage';

export async function loader({ context, request }: LoaderFunctionArgs) {
  const query = new URL(request.url).searchParams.get('q')?.trim() ?? '';
  if (!query) return { query, products: [] };
  const { catalogService } = getCommerceServices(context, request);
  const products = await catalogService.searchProducts(query, 24);
  return { query, products };
}

export default function SearchRoute() {
  const data = useLoaderData<typeof loader>();
  return <SearchPage {...data} />;
}
