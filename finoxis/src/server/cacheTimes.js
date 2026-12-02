import 'server-only';
import { unstable_cache } from 'next/cache';

/*
 * Cache lifetime for catalog data. Admin edits refresh the affected pages immediately
 * (server/revalidate.js), so this limit only covers changes made outside the website:
 * scripts, direct database edits, or an admin panel running on another server/computer.
 *
 * Pages declare the same number as `export const revalidate = 86400` (Next.js needs a literal).
 */
export const CATALOG_MAX_AGE = 86400; // 24 hours

const shortLived = unstable_cache(async () => true, ['finoxis-retry-soon'], { revalidate: 60 });

/**
 * Call when a page had to be built without its data (database unreachable). Using a 60-second
 * cache entry lowers this render's lifetime to 60s, so the incomplete page is not kept for a day.
 */
export async function retrySoon() {
  try {
    await shortLived();
  } catch (err) {
    console.error('retrySoon error:', err.message);
  }
}
