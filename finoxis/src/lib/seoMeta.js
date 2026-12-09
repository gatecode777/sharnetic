// Meta title, description and keywords per page, from the SEO sheet ("meta tag" → Finoxis tab).
// Keyed by URL path. Category pages use /shop/<category-slug>.
// Titles are used as-is (not passed through the "%s | Finoxis" template in app/layout.jsx).

const PAGE_META = {
  '/': {
    title: 'B2B Marketplace India – Wholesale Suppliers & Manufacturers',
    description:
      'Source bulk products from verified wholesale suppliers and manufacturers in India on Finoxis. Compare B2B quotes and buy direct at factory prices.',
    keywords: 'B2B Marketplace India, Wholesale Suppliers in India, wholesale manufacturers in india',
  },
  '/shop': {
    title: 'Buy Wholesale Products in Bulk Across India | Finoxis B2B',
    description:
      'Explore wholesale products in India across 25+ categories. Source bulk inventory directly from verified manufacturers and distributors on Finoxis.',
    keywords: 'wholesale products india, buying products in bulk',
  },
  '/sellers': {
    title: 'Verified Wholesale Distributors & Manufacturers in India',
    description:
      'Connect with trusted wholesale distributors and manufacturers in India. Register as a B2B supplier or source direct bulk orders on Finoxis.',
    keywords: 'wholesale distributors in india, wholesale manufacturers in india',
  },
  '/about': {
    title: "About Finoxis – India's Trusted B2B Wholesale Marketplace",
    description:
      'Learn how Finoxis connects Indian manufacturers, wholesalers, and bulk buyers on a transparent B2B marketplace built for seamless bulk sourcing.',
    keywords: 'B2B Marketplace India, Finoxis B2B wholesale',
  },
  '/contact': {
    title: 'Contact Finoxis – B2B Wholesale & Supplier Support India',
    description:
      'Need help with bulk sourcing or supplier onboarding? Contact the Finoxis B2B team for wholesale quotes, catalog assistance, and account support.',
    keywords: 'Finoxis B2B support, wholesale supplier inquiry India',
  },
  '/shop/ebooks': {
    title: 'Bulk Educational eBooks India – Wholesale Digital Catalogs',
    description:
      'Source bulk educational eBooks and digital learning resources in India for schools, institutes, and resellers at wholesale B2B pricing on Finoxis.',
    keywords: 'bulk educational ebooks india',
  },
  '/shop/eyewear': {
    title: 'Eyewear Wholesale Manufacturers & Bulk Suppliers in India',
    description:
      'Buy optical frames, reading glasses, and eyewear in bulk from verified wholesale manufacturers in India. Get factory-direct B2B rates on Finoxis.',
    keywords: 'eyewear wholesale manufacturers',
  },
  '/shop/home-entertainment': {
    title: 'Bluetooth Speaker Manufacturers & Audio Wholesale in India',
    description:
      'Source wireless speakers, soundbars, and home audio systems from top Bluetooth speaker manufacturers in India at competitive bulk B2B prices.',
    keywords: 'bluetooth speaker manufacturers in india',
  },
  '/shop/home-improvement': {
    title: 'Hand Tools Manufacturers & Home Improvement Wholesale India',
    description:
      'Source durable hand tools, hardware, and home improvement products in bulk from verified Indian manufacturers and B2B suppliers on Finoxis.',
    keywords: 'hand tools manufacturers in india, home improvement products wholesale',
  },
  '/shop/gaming': {
    title: 'Gaming Accessories Wholesale Suppliers & Bulk Distributors',
    description:
      'Buy gaming headsets, keyboards, mice, and controllers in bulk from verified gaming accessories wholesale suppliers in India at low B2B prices.',
    keywords: 'gaming accessories wholesale suppliers',
  },
  '/shop/health-personal-care-appliances': {
    title: 'Personal Care Appliances Wholesale Suppliers in India',
    description:
      'Source trimmers, hair dryers, massagers, and grooming gadgets in bulk from verified personal care appliances wholesale suppliers on Finoxis.',
    keywords: 'personal care appliances wholesale',
  },
  '/shop/cameras-accessories': {
    title: 'Camera Accessories Wholesale Suppliers & Bulk Distributors',
    description:
      'Buy tripods, ring lights, lenses, and camera gear in bulk from trusted camera accessories wholesale suppliers in India on Finoxis B2B marketplace.',
    keywords: 'camera accessories wholesale suppliers',
  },
  '/shop/computers': {
    title: 'Computer Accessories & Laptop Skins Wholesale Suppliers',
    description:
      'Source keyboards, mice, cables, and laptop skins in bulk from top computer accessories wholesale suppliers in India at factory-direct B2B rates.',
    keywords: 'computer accessories wholesale, laptop skins wholesale suppliers',
  },
  '/shop/kitchen-dining': {
    title: 'Kitchenware Wholesale Suppliers & Bulk Manufacturers India',
    description:
      'Buy stainless steel utensils, cookware, and dining essentials in bulk from verified kitchenware wholesale suppliers in India on Finoxis B2B.',
    keywords: 'kitchenware wholesale suppliers',
  },
  '/shop/sunglasses': {
    title: 'Sunglasses Wholesale Suppliers & Bulk Eyewear in India',
    description:
      'Source polarized, UV-protected, and fashion sunglasses in bulk from verified sunglasses wholesale suppliers in India at low factory prices.',
    keywords: 'sunglasses wholesale suppliers',
  },
  '/shop/toys-school-supplies': {
    title: 'Toy & Soft Toys Manufacturers in India – Bulk B2B Supply',
    description:
      'Source plastic toys, educational games, and plush toys directly from verified toy and soft toys manufacturers in India at wholesale B2B rates.',
    keywords: 'toy manufacturers in india, soft toys manufacturer',
  },
  '/shop/watches': {
    title: 'Watch Manufacturers in India – Bulk Wristwatches Wholesale',
    description:
      'Buy analog, digital, and smart wristwatches in bulk from verified watch manufacturers in India. Compare B2B supplier quotes on Finoxis.',
    keywords: 'watch manufacturers in india',
  },
  '/shop/mobiles-accessories': {
    title: 'Mobile Phone Accessories Wholesale in India – Bulk B2B',
    description:
      'Source chargers, cables, cases, and earphones in bulk from verified mobile phone accessories wholesale suppliers in India at factory prices.',
    keywords: 'mobile phone accessories wholesale in india',
  },
  '/shop/baby-care': {
    title: 'Baby Products Manufacturers & Wholesale Baby Clothes India',
    description:
      'Buy baby gear, care essentials, and garments in bulk from verified baby products manufacturers and wholesale baby clothes suppliers in India.',
    keywords: 'baby products manufacturers in india, wholesale baby clothes suppliers india',
  },
  '/shop/home-furnishing': {
    title: 'Curtain Cloth Manufacturers & Home Furnishing Wholesale',
    description:
      'Source curtain fabrics, bedsheets, and cushion covers in bulk from verified curtain cloth manufacturers in India at factory-direct B2B rates.',
    keywords: 'curtain cloth manufacturers in india',
  },
  '/shop/jewellery': {
    title: 'Artificial & Fashion Jewellery Manufacturers in India',
    description:
      'Buy imitation necklaces, earrings, and bridal sets in bulk from verified artificial and fashion jewellery manufacturers in India on Finoxis.',
    keywords: 'artificial jewellery manufacturers in india, fashion jewellery wholesale suppliers',
  },
  '/shop/automotive': {
    title: 'Automotive Parts, Plastic Components & Floor Mat Wholesale',
    description:
      'Source OEM spares, plastic components, and car mats in bulk from verified automotive parts and floor mat manufacturers in India on Finoxis.',
    keywords:
      'automotive parts manufacturers in india, automotive plastic parts manufacturers, automotive floor mat manufacturers',
  },
  '/shop/home-decor-festive-needs': {
    title: 'Festive Decor & Seasonal Gifts Wholesale Suppliers India',
    description:
      'Source diyas, string lights, and festive decorations in bulk from verified Indian wholesale manufacturers and B2B suppliers on Finoxis.',
    keywords: 'festive decor wholesale suppliers india',
  },
  '/shop/bags-wallets-belts': {
    title: 'Cloth Bags & School Bags Manufacturers in India – B2B Bulk',
    description:
      'Buy eco-friendly tote bags, backpacks, and wallets in bulk from verified cloth bags and school bags manufacturers in India on Finoxis.',
    keywords: 'cloth bags manufacturers, school bags manufacturers in india',
  },
  '/shop/beauty-and-personal-care': {
    title: 'Personal Care & Grooming Products Wholesale in India',
    description:
      'Source skincare, haircare, and daily hygiene essentials in bulk from verified personal care wholesale suppliers in India at B2B prices.',
    keywords: 'personal care products wholesale india',
  },
  '/shop/sports-fitness': {
    title: 'Fitness Equipment Manufacturers & Sports Wholesale India',
    description:
      'Buy gym weights, yoga mats, and home workout gear in bulk from verified fitness equipment manufacturers in India at factory B2B prices.',
    keywords: 'fitness equipment manufacturers in india',
  },
  '/shop/pens-stationery': {
    title: 'Wholesale Stationery Suppliers & Bulk Office Supplies India',
    description:
      'Source pens, notebooks, files, and school supplies in bulk from verified wholesale stationery suppliers in India at competitive B2B prices.',
    keywords: 'wholesale stationery suppliers',
  },
  '/shop/others': {
    title: 'General Merchandise & Bulk Wholesale Goods in India | Finoxis',
    description:
      'Explore diverse B2B wholesale categories and bulk industrial or commercial supplies from verified Indian manufacturers on Finoxis.',
    keywords: 'bulk wholesale goods india, general merchandise B2B',
  },
  '/shop/pet-supplies': {
    title: 'Pet Products Manufacturers & Wholesale Pet Supplies India',
    description:
      'Source dog toys, collars, beds, and pet accessories in bulk from verified pet products manufacturers in India at factory B2B rates.',
    keywords: 'pet products manufacturers in india',
  },
  '/shop/footwear': {
    title: 'Footwear Manufacturers & Wholesale Footwear Suppliers India',
    description:
      "Buy men's, women's, and kids' shoes and sandals in bulk from verified footwear manufacturers and wholesale suppliers in India on Finoxis.",
    keywords: 'footwear manufacturers in india, wholesale footwear suppliers',
  },
  '/shop/furniture': {
    title: 'Furniture Manufacturers in India – Bulk Home & Office B2B',
    description:
      'Source wooden, metal, and modular furniture in bulk from verified furniture manufacturers in India. Get direct B2B factory quotes on Finoxis.',
    keywords: 'furniture manufacturers in india',
  },
  '/shop/grocery': {
    title: 'Wholesale Grocery & Bulk Food Suppliers in India | Finoxis',
    description:
      'Source grains, spices, pulses, and packaged food items in bulk from verified wholesale grocery suppliers in India at B2B trade prices.',
    keywords: 'wholesale grocery suppliers india, bulk food products B2B',
  },
  '/shop/clothing': {
    title: 'Clothing Manufacturers in Surat & Wholesale Apparel India',
    description:
      'Source ethnic wear, sarees, and garments in bulk from top clothing manufacturers in Surat and wholesale clothing suppliers across India.',
    keywords: 'clothing manufacturers in surat, wholesale clothing suppliers',
  },
  '/shop/home-decor': {
    title: 'Home Decor Wholesale Suppliers & Handicrafts in India',
    description:
      'Buy wall art, showpieces, lamps, and interior accents in bulk from verified home decor wholesale suppliers in India at factory-direct prices.',
    keywords: 'home decor wholesale suppliers',
  },
  '/shop/beauty': {
    title: 'Wholesale Cosmetics Suppliers in India – Bulk Beauty B2B',
    description:
      'Source makeup, skincare, and salon beauty products in bulk from verified wholesale cosmetics suppliers in India at direct B2B rates.',
    keywords: 'wholesale cosmetics suppliers in india',
  },
  '/shop/accessories': {
    title: 'Fashion Accessories Wholesale Suppliers in India | Finoxis',
    description:
      'Buy belts, scarves, hair accessories, and lifestyle goods in bulk from verified fashion accessories wholesale suppliers in India on Finoxis.',
    keywords: 'fashion accessories wholesale suppliers india',
  },
};

/**
 * Next.js metadata fields (title, description, keywords) for a path, or {} when the sheet has none.
 * `page` > 1 adds " - Page N" to the title so paginated pages don't share one title.
 */
export function pageMeta(path, page = 1) {
  const meta = PAGE_META[path];
  if (!meta) return {};
  const title = page > 1 ? `${meta.title} - Page ${page}` : meta.title;
  return {
    title: { absolute: title },
    description: meta.description,
    keywords: meta.keywords,
    openGraph: { title, description: meta.description },
  };
}
