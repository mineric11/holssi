'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HeartIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const NAV_ITEMS = [
  '신상품',
  '베스트',
  '페미닌',
  '글램',
  '원피스',
  '상의',
  '하의',
  '세트',
  '아우터',
  '세일'
];

export function Header() {
  const pathname = usePathname();

  const isHome = pathname === '/';

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rose-100/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-holssi-pink via-rose-300 to-holssi-soft text-white shadow-soft">
            <span className="text-sm font-semibold tracking-tight">h</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight text-holssi-text">
              holssi
            </span>
            <span className="text-[11px] text-holssi-text/60">
              당신의 실루엣을 가장 예쁘게
            </span>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center md:flex">
          <ul className="flex flex-wrap items-center gap-4 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <Link
                  href={item === '신상품' ? '/' : '/products'}
                  className="rounded-full px-3 py-1 text-[13px] text-holssi-text/75 transition-colors hover:bg-holssi-soft/80 hover:text-holssi-text"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            aria-label="검색"
            className="hidden rounded-full bg-holssi-soft/80 p-2 text-holssi-text/75 transition-colors hover:bg-holssi-soft md:inline-flex"
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="찜"
            className="hidden rounded-full bg-white p-2 text-holssi-text/75 shadow-sm transition-colors hover:bg-holssi-soft md:inline-flex"
          >
            <HeartIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="장바구니"
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-2 text-[13px] text-holssi-text shadow-sm transition-all hover:bg-holssi-soft"
          >
            <ShoppingBagIcon className="h-5 w-5" />
            <span className="hidden md:inline">장바구니</span>
          </button>
          <button
            type="button"
            aria-label="마이페이지"
            className="hidden items-center gap-1 rounded-full border border-holssi-soft bg-white px-3 py-2 text-[13px] text-holssi-text/80 transition-colors hover:bg-holssi-soft md:inline-flex"
          >
            <UserIcon className="h-5 w-5" />
            <span>마이페이지</span>
          </button>
        </div>
      </div>
      {isHome && (
        <div className="hidden border-t border-rose-50 bg-white/70 md:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-[11px] text-holssi-text/60">
            <span>오늘의 데이트룩 · 여친룩 · 섹시글램 스타일을 한 번에.</span>
            <span>₩70,000 이상 무료배송</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;

