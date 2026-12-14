/**
 * PostCSS plugin: strips unused rules from the precompiled Tailwind v2 file
 * (src/styles/tailwind.min.css, ~2.8 MB) in production builds.
 *
 * Only that one file is touched. Every other stylesheet (Font Awesome, react-toastify,
 * our own CSS) passes through unchanged, so their dynamically built class names are safe.
 *
 * Classes are kept when they appear anywhere in src/ (JSX, JS, CSS). If you build a
 * Tailwind class name from pieces at runtime (e.g. `bg-${color}-500`), add it to SAFELIST.
 */
const path = require('node:path');
const purgecss = require('@fullhuman/postcss-purgecss').default || require('@fullhuman/postcss-purgecss');

const root = path.join(__dirname, '..');
const TARGET = path.join('src', 'styles', 'tailwind.min.css');

// Class names that never appear literally in the source but must survive.
const SAFELIST = [];

const purge = purgecss({
  content: [path.join(root, 'src/**/*.{js,jsx,ts,tsx,mdx,html}').replace(/\\/g, '/')],
  // Tailwind-style extractor: keeps tokens such as md:flex, w-1/2, hover:bg-blue-600, py-0.5.
  defaultExtractor: (content) => content.match(/[^<>"'`\s]*[^<>"'`\s:]/g) || [],
  safelist: { standard: SAFELIST, greedy: [/^(html|body)$/] },
  keyframes: true,
  fontFace: false,
  variables: false,
});

module.exports = () => ({
  postcssPlugin: 'purge-tailwind',
  async OnceExit(cssRoot, helpers) {
    const file = cssRoot.source && cssRoot.source.input && cssRoot.source.input.file;
    if (!file || !path.normalize(file).endsWith(TARGET)) return;
    await purge.OnceExit(cssRoot, helpers);
  },
});
module.exports.postcss = true;
