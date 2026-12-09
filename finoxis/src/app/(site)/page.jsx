import Home from '@/views/Home';
import JsonLd from '@/components/JsonLd';
import { getHomeData } from '@/server/pageData';
import { organizationJsonLd, websiteJsonLd } from '@/lib/site';
import { pageMeta } from '@/lib/seoMeta';

// Cached for up to 24 hours; admin edits refresh it immediately (server/revalidate.js).
export const revalidate = 86400;

export const metadata = { ...pageMeta('/'), alternates: { canonical: '/' } };

export default async function Page() {
  // Categories, products and suppliers are in the first HTML, so crawlers see every card and link.
  const { categories, products, sellers } = await getHomeData();
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Home initialCategories={categories} initialProducts={products} initialSellers={sellers} />
    </>
  );
}
