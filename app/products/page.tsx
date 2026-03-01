'use client';

import { useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, type Product } from '@/mock/products';

type SortOption = '신상품순' | '인기순' | '가격순' | '기본';

const SORT_FILTERS: SortOption[] = ['카테고리' as SortOption, '가격순', '인기순', '신상품순'];

const CATEGORY_FILTERS = [
  '전체',
  '페미닌',
  '글램',
  '원피스',
  '상의',
  '하의',
  '세트',
  '아우터',
  '세일'
];

function sortProducts(list: Product[], sort: SortOption): Product[] {
  if (sort === '가격순') {
    return [...list].sort((a, b) => {
      const aPrice = a.salePrice ?? a.price;
      const bPrice = b.salePrice ?? b.price;
      return aPrice - bPrice;
    });
  }
  if (sort === '인기순') {
    return [...list].sort((a, b) => {
      const scoreA = (a.isBest ? 2 : 0) + (a.isOnSale ? 1 : 0);
      const scoreB = (b.isBest ? 2 : 0) + (b.isOnSale ? 1 : 0);
      return scoreB - scoreA;
    });
  }
  if (sort === '신상품순') {
    return [...list].sort((a, b) => {
      const aNew = a.isNew ? 1 : 0;
      const bNew = b.isNew ? 1 : 0;
      if (aNew !== bNew) return bNew - aNew;
      return 0;
    });
  }
  return list;
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [selectedSort, setSelectedSort] = useState<SortOption>('신상품순');

  const filtered = useMemo(() => {
    let base = products;

    if (selectedCategory !== '전체') {
      if (selectedCategory === '세일') {
        base = base.filter((p) => p.isOnSale || p.salePrice);
      } else {
        base = base.filter(
          (p) => p.category === selectedCategory || p.name.includes(selectedCategory)
        );
      }
    }

    return sortProducts(base, selectedSort);
  }, [selectedCategory, selectedSort]);

  return (
    <div className="space-y-6 pb-6 md:space-y-8 md:pb-8">
      <header className="space-y-2 pt-1 md:pt-2">
        <h1 className="text-lg font-semibold text-holssi-text md:text-xl">
          holssi 전체 상품
        </h1>
        <p className="text-[11px] text-holssi-text/55 md:text-xs">
          페미닌룩, 섹시 글램룩, 데이트룩까지 오늘 기분에 맞는 실루엣을 골라보세요.
        </p>
      </header>

      {/* Top filters */}
      <section className="space-y-3">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1.5">
          {SORT_FILTERS.map((option) => {
            const isCategoryChip = option === '카테고리';
            const isActive = !isCategoryChip && selectedSort === option;

            return (
              <button
                key={option}
                type="button"
                className={`whitespace-nowrap rounded-full border px-3.5 py-2 text-xs transition-all ${
                  isCategoryChip
                    ? 'border-holssi-soft bg-white text-holssi-text/80'
                    : isActive
                    ? 'border-holssi-pink bg-holssi-pink text-white shadow-soft'
                    : 'border-rose-100 bg-white text-holssi-text/65 hover:border-holssi-pink/50'
                }`}
                onClick={() => {
                  if (!isCategoryChip) {
                    setSelectedSort(option);
                  }
                }}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Category rail */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {CATEGORY_FILTERS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] transition-all ${
                  isActive
                    ? 'bg-holssi-text text-white shadow-soft'
                    : 'bg-white text-holssi-text/70 ring-1 ring-rose-100 hover:bg-holssi-soft/70'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Result info */}
      <section className="flex items-center justify-between text-[11px] text-holssi-text/55">
        <span>총 {filtered.length}개 스타일</span>
        <span className="hidden md:inline">
          감성 있는 20대 여성 데일리룩 · 데이트룩을 한 눈에.
        </span>
      </section>

      {/* Grid */}
      <section>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

