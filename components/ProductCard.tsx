 'use client';

import Image from 'next/image';
import Link from 'next/link';
import { HeartIcon } from '@heroicons/react/24/outline';
import type { Product } from '@/mock/products';

interface ProductCardProps {
  product: Product;
}

function formatPrice(value: number) {
  return value.toLocaleString('ko-KR');
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, name, price, salePrice, image, isNew, isBest, isOnSale } =
    product;

  const showSale = !!salePrice && salePrice < price;
  const discountRate = showSale
    ? Math.round(((price - salePrice!) / price) * 100)
    : 0;

  return (
    <Link
      href={`/products/${id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white/90 shadow-[0_10px_30px_rgba(15,23,42,0.04)] ring-1 ring-rose-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft hover:ring-holssi-pink/30"
    >
      <div className="relative overflow-hidden">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 250px, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <button
          type="button"
          aria-label="찜"
          className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-holssi-text/70 shadow-sm transition-colors hover:bg-holssi-soft/90 hover:text-holssi-pink"
          onClick={(e) => e.preventDefault()}
        >
          <HeartIcon className="h-4 w-4" />
        </button>
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {isNew && (
            <span className="holssi-tag bg-holssi-pink/90 text-[11px] font-semibold text-white">
              신상품
            </span>
          )}
          {isBest && (
            <span className="holssi-tag bg-black/70 text-[11px] font-medium text-white">
              베스트
            </span>
          )}
          {isOnSale && (
            <span className="holssi-tag bg-white/95 text-[10px] font-semibold text-holssi-pink">
              세일
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-3.5 pb-3.5 pt-3">
        <p className="line-clamp-2 text-[13px] font-medium text-holssi-text">
          {name}
        </p>
        <div className="mt-0.5 flex items-baseline gap-1.5">
          {showSale ? (
            <>
              <span className="text-[14px] font-semibold text-holssi-pink">
                ₩{formatPrice(salePrice!)}
              </span>
              <span className="text-[11px] text-holssi-text/40 line-through">
                ₩{formatPrice(price)}
              </span>
              <span className="ml-auto text-[11px] font-semibold text-holssi-pink">
                {discountRate}%
              </span>
            </>
          ) : (
            <span className="text-[14px] font-semibold text-holssi-text">
              ₩{formatPrice(price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;

