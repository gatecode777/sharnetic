import fs from 'node:fs';
import path from 'node:path';
import { UPLOAD_ROOT } from '@/server/upload';

export const dynamic = 'force-dynamic';

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.bmp': 'image/bmp',
  '.ico': 'image/x-icon',
};

// Same fallbacks the Express server had for missing images.
const FALLBACKS = {
  products: 'products/default-product.png',
  categories: 'categories/default-category.png',
};

// Optional ?w=<width> returns a resized WebP copy (e.g. 160px category thumbnails instead of
// 300 KB originals). Only these widths are allowed, so the cache below stays small.
const RESIZE_WIDTHS = new Set([96, 160, 240, 320, 480, 640]);
const RESIZABLE = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const resizeCache = new Map(); // key -> { mtimeMs, data }
const RESIZE_CACHE_MAX = 300;

const resized = async (filePath, width) => {
  const { mtimeMs } = await fs.promises.stat(filePath);
  const key = `${filePath}|${width}`;
  const hit = resizeCache.get(key);
  if (hit && hit.mtimeMs === mtimeMs) return hit.data;
  const { default: sharp } = await import('sharp');
  const data = await sharp(filePath).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  if (resizeCache.size >= RESIZE_CACHE_MAX) resizeCache.delete(resizeCache.keys().next().value);
  resizeCache.set(key, { mtimeMs, data });
  return data;
};

const fileResponse = async (filePath, width) => {
  const ext = path.extname(filePath).toLowerCase();
  if (width && RESIZABLE.has(ext)) {
    try {
      return new Response(await resized(filePath, width), {
        headers: {
          'Content-Type': 'image/webp',
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    } catch (err) {
      console.error('Image resize failed, serving original:', err.message);
    }
  }
  const data = await fs.promises.readFile(filePath);
  const type = MIME_TYPES[ext] || 'application/octet-stream';
  return new Response(data, {
    headers: {
      'Content-Type': type,
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};

const isFile = (p) => {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
};

// GET /uploads/<folder>/<filename>
// Uploaded files are written at runtime, so they are served from disk here
// rather than from /public (which Next.js only serves for build-time files).
export async function GET(request, { params }) {
  const segments = (await params).path || [];
  const w = Number(new URL(request.url).searchParams.get('w'));
  const width = RESIZE_WIDTHS.has(w) ? w : null;
  const resolved = path.resolve(/*turbopackIgnore: true*/ UPLOAD_ROOT, ...segments);

  // Block path traversal outside the upload root.
  const insideRoot = resolved === UPLOAD_ROOT || resolved.startsWith(UPLOAD_ROOT + path.sep);

  if (insideRoot && isFile(resolved)) {
    return fileResponse(resolved, width);
  }

  const fallback = FALLBACKS[segments[0]];
  if (fallback) {
    const fallbackPath = path.join(/*turbopackIgnore: true*/ UPLOAD_ROOT, fallback);
    if (isFile(fallbackPath)) return fileResponse(fallbackPath, width);
  }

  return new Response('Not Found', { status: 404 });
}
