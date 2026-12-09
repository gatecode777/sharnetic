import About from '@/views/About';
import JsonLd from '@/components/JsonLd';
import { getActiveProductCount } from '@/server/pageData';
import { organizationJsonLd } from '@/lib/site';
import { pageMeta } from '@/lib/seoMeta';

// Cached for up to 24 hours; admin edits refresh it immediately (server/revalidate.js).
export const revalidate = 86400;

export const metadata = {
  ...pageMeta('/about'),
  alternates: { canonical: '/about' },
};

export default async function Page() {
  const productCount = await getActiveProductCount();
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <About initialProductCount={productCount} />
    </>
  );
}
