import path from 'node:path';

// Production only: strip unused Tailwind v2 utilities from src/styles/tailwind.min.css.
// In `next dev` the full file is used, so newly added classes work without a restart.
// (Turbopack bundles this config into .next/, so resolve the plugin from the project root.)
const isProd = process.env.NODE_ENV === 'production';
const purgePlugin = path.join(process.cwd(), 'scripts', 'postcss-purge-tailwind.cjs');

export default {
  plugins: isProd ? [purgePlugin] : [],
};
