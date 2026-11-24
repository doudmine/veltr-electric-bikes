import { useEffect, useState } from 'react';
import { useCatalogService } from '../contexts/CatalogContext';
import type { Collection, Product } from '../types/product';

export function useProducts() {
  const service = useCatalogService();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    service
      .getProducts()
      .then((result) => {
        if (active) setProducts(result);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [service]);

  return { products, isLoading };
}

export function useFeaturedProducts() {
  const service = useCatalogService();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    service
      .getFeaturedProducts()
      .then((result) => {
        if (active) setProducts(result);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [service]);

  return { products, isLoading };
}

export function useProduct(handle: string) {
  const service = useCatalogService();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    service
      .getProductByHandle(handle)
      .then((result) => {
        if (active) setProduct(result);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [service, handle]);

  return { product, isLoading };
}

export function useCollection(handle: string | undefined) {
  const service = useCatalogService();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!handle) {
      service
        .getCollectionByHandle('all')
        .then((result) => {
          if (active) setCollection(result);
        })
        .finally(() => {
          if (active) setIsLoading(false);
        });
    } else {
      service
        .getCollectionByHandle(handle)
        .then((result) => {
          if (active) setCollection(result);
        })
        .finally(() => {
          if (active) setIsLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [service, handle]);

  return { collection, isLoading };
}
