'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { formatImageUrl } from '@/lib/imageHelper';
import { productPath } from '@/lib/routes';

const FALLBACK_IMAGE = '/default-product.png';
// Generous on purpose: Flipkart's photo CDN can take ~15s to answer and those photos must
// still appear. Only requests that never finish get replaced.
const IMAGE_TIMEOUT_MS = 30000;

/**
 * Safety net for photo hosts that never answer: onError never fires for a hung request,
 * so the card would stay blank. Once the image is near the screen, give it 30s, then show
 * the default product image.
 */
function useImageTimeoutFallback(imgRef, src) {
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src || src === FALLBACK_IMAGE || typeof IntersectionObserver === 'undefined') return undefined;
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => {
          const loaded = img.complete && img.naturalWidth > 0;
          if (!loaded && !img.src.endsWith(FALLBACK_IMAGE)) img.src = FALLBACK_IMAGE;
        }, IMAGE_TIMEOUT_MS);
      },
      { rootMargin: '200px' }
    );
    observer.observe(img);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [imgRef, src]);
}

const ProductCard = ({ product, onEnquiry }) => {
  const imgRef = useRef(null);
  const imageUrl = product ? formatImageUrl(product.images?.[0]) : '';
  useImageTimeoutFallback(imgRef, imageUrl);

  // Grey shimmer in the photo box until the photo (or the default picture) has arrived,
  // so a slow photo server never looks like a missing product.
  const [imgReady, setImgReady] = useState(false);
  useEffect(() => {
    // The photo may have finished before React attached onLoad (server-rendered page).
    const img = imgRef.current;
    setImgReady(!!(img && img.complete && img.naturalWidth > 0));
  }, [imageUrl]);

  if (!product) return null;

  const seller = product.seller || {};
  const sellerName = seller.name || 'Verified Indian Manufacturer';
  const sellerCity = seller.city || 'India';
  const unit = product.unit || 'Piece';
  const moq = product.moq || '10 Pieces';

  const discount = product.pricing?.oldPrice && product.pricing.oldPrice > product.pricing.price
    ? Math.round(((product.pricing.oldPrice - product.pricing.price) / product.pricing.oldPrice) * 100)
    : null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Product Image */}
        <div className="relative overflow-hidden bg-gray-50 h-52">
          {!imgReady && <div className="absolute inset-0 bg-gray-200 animate-pulse" aria-hidden="true" />}
          <Link href={productPath(product)} className="relative block h-full w-full">
            {/* lazy: product photos come from third-party hosts that can hang; this lets the
                page's own scripts load first so the page is clickable immediately. */}
            <img
              ref={imgRef}
              src={imageUrl}
              alt={product.name}
              title={product.name}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onLoad={() => setImgReady(true)}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMAGE;
              }}
            />
          </Link>

          {discount && (
            <span className="absolute top-2 right-2 bg-red-600 text-white text-[11px] font-bold px-2 py-0.5 rounded shadow">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4">
          {/* Category */}
          {product.category && (
            <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1">
              {typeof product.category === 'object' ? product.category.name : product.category}
            </div>
          )}

          {/* Product Title */}
          <Link href={productPath(product)} className="block">
            <h3 className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors line-clamp-2 min-h-[40px] leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Price */}
          <div className="mt-2 mb-3 flex items-baseline justify-between border-b pb-2 border-gray-100">
            <div>
              <span className="text-lg font-bold text-gray-900">
                ₹{product.pricing?.price?.toLocaleString() || 'Contact for Price'}
              </span>
              <span className="text-xs text-gray-500 font-medium ml-1">/ {unit}</span>
            </div>
            {product.pricing?.oldPrice && (
              <span className="text-xs text-gray-400 line-through">
                ₹{product.pricing.oldPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Seller / Supplier Snapshot (IndiaMART Style) */}
          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="flex-1 min-w-0 mr-2 font-bold text-gray-800 truncate block" title={sellerName}>
                <i className="fas fa-building text-blue-600 mr-1.5"></i>
                {sellerName}
              </span>
              {seller.rating && (
                <span className="flex-shrink-0 bg-green-100 text-green-800 font-bold px-1.5 py-0.5 rounded text-[10px] flex items-center">
                  <i className="fas fa-star text-[9px] mr-1 text-green-600"></i>
                  {seller.rating}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between text-gray-500 text-[11px]">
              <span className="min-w-0 mr-2 truncate">
                <i className="fas fa-map-marker-alt text-gray-400 mr-1"></i>
                {sellerCity}
              </span>
              {seller.isVerified !== false && (
                <span className="flex-shrink-0 text-blue-700 font-semibold flex items-center text-[10px]">
                  <i className="fas fa-shield-alt text-blue-500 mr-1"></i> Verified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action CTA: ENQUIRY Button */}
      <div className="p-4 pt-0">
        <button
          onClick={() => onEnquiry(product)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg shadow hover:shadow-md transition-all flex items-center justify-center space-x-2 text-sm group-hover:bg-blue-700"
        >
          <i className="fas fa-envelope text-white"></i>
          <span>Send Enquiry</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

