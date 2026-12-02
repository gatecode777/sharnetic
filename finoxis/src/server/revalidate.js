import 'server-only';
import { revalidatePath, revalidateTag } from 'next/cache';
import Product from './models/Product';
import Seller from './models/Seller';
import Category from './models/Category';
import Order from './models/Order';
import { productPath, sellerPath } from '@/lib/routes';

/*
 * On-demand cache refresh after admin / order writes.
 *
 * A change to one product or supplier refreshes only the pages that show it. Changes that can
 * touch many pages (categories, bulk imports) refresh the whole catalog. If anything here is
 * uncertain or fails, it falls back to refreshing the whole catalog: never leave a page stale.
 */

/** Tag on cached list queries: homepage, about page, /shop and /sellers listings. */
export const CATALOG_TAG = 'catalog';
/** Tags on the "related products" query used by product pages. */
export const RELATED_TAG = 'related';
export const relatedTag = (categoryId) => `related:${categoryId}`;
/** Product pages ask for the newest 5 products of their category (and show up to 4). */
export const RELATED_LIMIT = 5;

// API areas whose writes change what public pages show: products (incl. toggles, images and
// bulk import), suppliers, categories, and orders (they change stock).
const CATALOG_WRITE_PATHS = /^\/api\/(admin\/products|sellers|categories|orders)(\/|$)/;
// A supplier with more products than this is simpler to handle as a full refresh.
const MAX_TARGETED_PRODUCTS = 500;

const ID = '([0-9a-fA-F]{24})';
const PRODUCT_ITEM = new RegExp(`^/api/admin/products/${ID}(/|$)`);
const SELLER_ITEM = new RegExp(`^/api/sellers/${ID}/?$`);
const ORDER_CANCEL = new RegExp(`^/api/orders/${ID}/cancel/?$`);

/** Drop every cached catalog page and query. */
export function refreshCatalog() {
  try {
    revalidateTag(CATALOG_TAG, { expire: 0 });
    revalidateTag(RELATED_TAG, { expire: 0 });
    revalidatePath('/');
    revalidatePath('/about');
    // Dynamic routes are matched by file path, so the (site) route group is part of the pattern.
    revalidatePath('/(site)/shop/[category]/[slug]', 'page');
    revalidatePath('/(site)/sellers/[id]', 'page');
  } catch (err) {
    // Never fail the admin's save because of the cache; the timed refresh still applies.
    console.error('refreshCatalog error:', err.message);
  }
}

/** Homepage, about page and listings: their contents or counts depend on any product/supplier. */
function refreshLists() {
  revalidateTag(CATALOG_TAG, { expire: 0 });
  revalidatePath('/');
  revalidatePath('/about');
}

function refreshPaths(paths) {
  for (const path of new Set(paths)) {
    revalidatePath(path);
    const encoded = encodeURI(path);
    if (encoded !== path) revalidatePath(encoded);
  }
}

const idsOf = (values) => [...new Set(values.filter(Boolean).map(String))];

const findProducts = (ids) =>
  Product.find({ _id: { $in: ids } })
    .select('slug category seller createdAt')
    .lean();

/** Product page URLs for these product records. */
async function productPaths(products) {
  const categories = await Category.find({ _id: { $in: idsOf(products.map((p) => p.category)) } })
    .select('slug')
    .lean();
  const slugs = new Map(categories.map((c) => [String(c._id), c.slug]));
  return products
    .filter((p) => p.slug)
    .map((p) => productPath({ slug: p.slug, category: { slug: slugs.get(String(p.category)) } }));
}

/** Supplier pages are reachable by slug and by id. */
async function sellerPaths(sellerIds, extra = []) {
  const found = await Seller.find({ _id: { $in: sellerIds } }).select('slug').lean();
  const all = [...found, ...extra, ...sellerIds.map((id) => ({ _id: id }))];
  return all.flatMap((s) => [sellerPath(s), ...(s._id ? [sellerPath({ _id: s._id })] : [])]);
}

/**
 * Was or is this product among the newest ones of its category (what "related products" shows)?
 * Compared with the current 5th newest, which also catches a product that was just removed.
 */
async function affectsRelated(product) {
  const [fifth] = await Product.find({ category: product.category, isActive: true })
    .sort({ createdAt: -1 })
    .skip(RELATED_LIMIT - 1)
    .limit(1)
    .select('createdAt')
    .lean();
  return !fifth || !product.createdAt || product.createdAt >= fifth.createdAt;
}

/** `states` = the changed products as they were before and as they are after the write. */
async function refreshProducts(states) {
  if (!states.length) return;
  refreshLists();
  const sellers = idsOf(states.map((p) => p.seller));
  refreshPaths([...(await productPaths(states)), ...(await sellerPaths(sellers))]);
  for (const product of states) {
    if (product.category && (await affectsRelated(product))) {
      revalidateTag(relatedTag(product.category), { expire: 0 });
    }
  }
}

async function refreshSeller(id, before, products) {
  if (products.length > MAX_TARGETED_PRODUCTS) return refreshCatalog();
  refreshLists();
  // Their own page, plus every product page that prints their details. (Related-product cards
  // show no supplier details, so other product pages are unaffected.)
  refreshPaths([...(await sellerPaths([id], before ? [before] : [])), ...(await productPaths(products))]);
}

/** Reads what is about to change and returns the function that refreshes it afterwards. */
async function planTargeted(method, path) {
  const productId = path.match(PRODUCT_ITEM)?.[1];
  if (productId) {
    const before = await findProducts([productId]);
    return async () => refreshProducts([...before, ...(await findProducts([productId]))]);
  }

  if (method === 'POST' && /^\/api\/admin\/products\/?$/.test(path)) {
    return async (response) => {
      const id = response?.product?._id;
      if (!id) return refreshCatalog();
      return refreshProducts(await findProducts([id]));
    };
  }

  const sellerId = path.match(SELLER_ITEM)?.[1];
  if (sellerId) {
    // Read first: deleting a supplier unlinks its products.
    const [before, products] = await Promise.all([
      Seller.findById(sellerId).select('slug').lean(),
      Product.find({ seller: sellerId }).select('slug category').limit(MAX_TARGETED_PRODUCTS + 1).lean(),
    ]);
    return () => refreshSeller(sellerId, before, products);
  }

  if (method === 'POST' && /^\/api\/sellers\/?$/.test(path)) {
    return async (response) => {
      const id = response?.seller?._id;
      if (!id) return refreshCatalog();
      return refreshSeller(id, null, []);
    };
  }

  if (method === 'POST' && /^\/api\/orders\/?$/.test(path)) {
    return async (response) => {
      const items = response?.order?.items;
      if (!items) return refreshCatalog();
      return refreshProducts(await findProducts(idsOf(items.map((i) => i.product))));
    };
  }

  const orderId = path.match(ORDER_CANCEL)?.[1];
  if (orderId) {
    const order = await Order.findById(orderId).select('items.product').lean();
    const ids = idsOf((order?.items || []).map((i) => i.product));
    return async () => refreshProducts(await findProducts(ids));
  }

  // Categories (name / URL shown on many pages), bulk imports, and anything not listed above.
  return null;
}

/**
 * Call just BEFORE a controller runs. Returns null when the request cannot change public pages,
 * otherwise `refresh(statusCode, responseBody)` to call after the controller.
 */
export async function planRefresh(method, path) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(method) || !CATALOG_WRITE_PATHS.test(path)) return null;

  let targeted = null;
  try {
    targeted = await planTargeted(method, path);
  } catch (err) {
    console.error('planRefresh error:', err.message);
  }

  return async (statusCode, responseBody) => {
    try {
      if (!targeted) return refreshCatalog(); // also after a failure: an import can save some rows
      if (statusCode >= 400 && statusCode < 500) return undefined; // rejected: nothing was saved
      return await targeted(responseBody ? JSON.parse(responseBody) : null);
    } catch (err) {
      console.error('refresh error:', err.message);
      return refreshCatalog();
    }
  };
}
