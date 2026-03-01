'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HeartIcon,
  HomeIcon,
  QueueListIcon,
  ShoppingBagIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const ITEMS = [
  { label: '홈', href: '/', icon: HomeIcon },
  { label: '카테고리', href: '/products', icon: QueueListIcon },
  { label: '찜', href: '/wishlist', icon: HeartIcon },
  { label: '장바구니', href: '/cart', icon: ShoppingBagIcon },
  { label: '마이', href: '/mypage', icon: UserIcon }
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-rose-100/70 bg-white/95 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
        {ITEMS.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-1 flex-col items-center gap-0.5 text-[11px]"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-[11px] transition-colors ${
                  isActive
                    ? 'bg-holssi-pink text-white'
                    : 'bg-holssi-soft/80 text-holssi-text/70'
                }`}
              >
                <item.icon className="h-4 w-4" />
              </span>
              <span
                className={
                  isActive
                    ? 'text-[11px] font-medium text-holssi-pink'
                    : 'text-[11px] text-holssi-text/60'
                }
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;

