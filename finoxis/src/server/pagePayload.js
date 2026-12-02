/*
 * What the cached pages send to the browser. Only fields the views never read are removed, so
 * pages look and behave the same, are smaller to store, and do not change (and get re-written)
 * when only an invisible field such as `updatedAt` changes. The /api responses are untouched.
 */
const omit = (object, keys) => {
  if (!object || typeof object !== 'object') return object;
  return Object.fromEntries(Object.entries(object).filter(([key]) => !keys.includes(key)));
};

const pick = (object, keys) => {
  if (!object || typeof object !== 'object') return object;
  return Object.fromEntries(keys.filter((key) => key in object).map((key) => [key, object[key]]));
};

const TIMESTAMPS = ['createdAt', 'updatedAt', '__v'];
// Supplier fields printed on a product card or passed to its enquiry popup.
const CARD_SELLER = ['_id', 'name', 'slug', 'city', 'rating', 'isVerified'];

/** A product shown as a card (homepage, supplier catalog). */
export const toCard = (product) => ({
  ...omit(product, [...TIMESTAMPS, 'description', 'stock', 'tags', 'isActive']),
  images: (product.images || []).slice(0, 1),
  ...(product.seller ? { seller: pick(product.seller, CARD_SELLER) } : {}),
});

/** "Similar products" on a product page: photo, name, price and the link. */
export const toRelated = (product) => ({
  ...pick(product, ['_id', 'name', 'slug', 'category', 'pricing']),
  images: (product.images || []).slice(0, 1),
});

/** The product of a product page: everything shown, without bookkeeping fields. */
export const toDetail = (product) => ({
  ...omit(product, TIMESTAMPS),
  ...(product.stock ? { stock: pick(product.stock, ['inStock']) } : {}),
});

/** Supplier page: the profile and its catalog. The page gives every card this same supplier. */
export const toSellerProfile = (seller, products) => ({
  seller: omit(seller, [...TIMESTAMPS, 'categories']),
  products: products.map((product) => omit(toCard(product), ['seller'])),
});

export const toHomeCategory = (category) => omit(category, [...TIMESTAMPS, 'description', 'order']);

export const toHomeSeller = (seller) =>
  omit(seller, [...TIMESTAMPS, 'categories', 'email', 'phone', 'contactPerson', 'address', 'gstin', 'logo', 'banner']);
