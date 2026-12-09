import { Suspense } from 'react';
import SellersPage from '@/views/Sellers';
import { getSellersPageData, readSellerFilters } from '@/server/pageData';
import { buildQuery } from '@/server/seo';
import { pageMeta } from '@/lib/seoMeta';

// Rendered per request (reads ?page= etc.); data comes from the shared data cache in server/pageData.js.

export async function generateMetadata({ searchParams }) {
  const filters = readSellerFilters(await searchParams);
  return {
    ...pageMeta('/sellers', filters.page),
    alternates: { canonical: `/sellers${buildQuery(filters)}` },
  };
}

export default async function Page({ searchParams }) {
  // Suppliers for the requested ?page= / filters are rendered on the server.
  const filters = readSellerFilters(await searchParams);
  const data = await getSellersPageData(filters);
  return (
    <Suspense fallback={null}>
      <SellersPage initialFilters={filters} initialData={data.sellers} initialCategories={data.categories} />
    </Suspense>
  );
}
