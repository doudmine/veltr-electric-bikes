import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import type { CatalogService } from '../services/catalog/CatalogService';

const CatalogContext = createContext<CatalogService | null>(null);

export function CatalogProvider({
  catalogService,
  children,
}: {
  catalogService: CatalogService;
  children: ReactNode;
}) {
  return <CatalogContext.Provider value={catalogService}>{children}</CatalogContext.Provider>;
}

export function useCatalogService(): CatalogService {
  const service = useContext(CatalogContext);
  if (!service) throw new Error('useCatalogService must be used inside a CatalogProvider');
  return service;
}
