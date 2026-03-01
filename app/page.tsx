import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/mock/products';

const CATEGORY_SHORTCUTS = [
  { label: '데일리 원피스', tag: '원피스' },
  { label: '섹시 글램룩', tag: '글램' },
  { label: '페미닌 블라우스', tag: '페미닌' },
  { label: '슬림핏 스커트', tag: '하의' },
  { label: '데이트 셋업', tag: '세트' },
  { label: '가볍게 걸치는 아우터', tag: '아우터' }
];

const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1518131678677-bc1a4dca4ccb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1516826435555-bf075dcfb9a4?auto=format&fit=crop&w=900&q=80'
];

const COUPANG_LINKS = [
  {
    id: 1,
    title: 'holssi 쿠팡 상품 1',
    description: '쿠팡에서 holssi 상품을 바로 만나보세요.',
    href: 'https://www.coupang.com/vp/products/9199585006?itemId=27160666165&vendorItemId=94128414446&q=holssi&searchId=c123078a11302402&sourceType=search&itemsCount=36&searchRank=1&rank=1'
  },
  {
    id: 2,
    title: 'holssi 쿠팡 상품 2',
    description: '편하게 주문하고 빠르게 받아보는 holssi 아이템.',
    href: 'https://www.coupang.com/vp/products/9196570543?itemId=27147347401&vendorItemId=94115190840&q=holssi&searchId=c123078a11302402&sourceType=search&itemsCount=36&searchRank=2&rank=2'
  },
  {
    id: 3,
    title: 'holssi 쿠팡 상품 3',
    description: '쿠팡에서 등록된 또 다른 holssi 스타일을 확인해 보세요.',
    href: 'https://www.coupang.com/vp/products/9062729710?itemId=26608475883&vendorItemId=93581569534&q=holssi&searchId=c123078a11302402&sourceType=search&itemsCount=36&searchRank=3&rank=3'
  }
];

export default function HomePage() {
  const highlightProducts = products.slice(0, 8);

  return (
    <div className="space-y-10 pb-8 md:space-y-14 md:pb-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-holssi-soft via-white to-holssi-beige shadow-soft">
        <div className="absolute inset-0 opacity-60">
          <Image
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
            alt="holssi 감성의 페미닌 글램 룩을 입은 모델"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative flex flex-col gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
          <div className="max-w-md space-y-4">
            <p className="inline-flex items-center rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-white">
              섬세한 실루엣 · holssi
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white drop-shadow md:text-4xl">
              당신의 실루엣을
              <br />
              가장 예쁘게 보여주는 순간
            </h1>
            <p className="text-sm leading-relaxed text-rose-50/95 md:text-[15px]">
              페미닌, 섹시 글램, 데이트룩까지.
              <br />
              오늘의 분위기를 제대로 담아줄 20대 여성 감성 쇼핑몰 holssi.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <Link href="/products" className="holssi-button-primary">
                오늘 신상 보러가기
              </Link>
              <button
                type="button"
                className="holssi-button-outline bg-white/90 text-xs md:text-sm"
              >
                데이트룩 추천 코디 보기
              </button>
            </div>
          </div>
          <div className="mt-4 hidden w-full max-w-xs md:block">
            <div className="holssi-blur-card relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80"
                  alt="슬림핏 글램 원피스를 입은 모델"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
              <div className="space-y-1.5 px-4 pb-4 pt-3">
                <p className="text-xs font-medium text-holssi-text/60">
                  오늘의 실루엣 추천
                </p>
                <p className="text-sm font-semibold text-holssi-text">
                  슬림핏 글램 실루엣 원피스
                </p>
                <p className="text-[11px] text-holssi-text/50">
                  부드럽게 감싸는 핏으로 바디 라인을 예쁘게 정리해줘요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category shortcuts */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-holssi-text">
            오늘 무드별 카테고리
          </h2>
          <span className="text-[11px] text-holssi-text/55">
            지금 많이 찾는 스타일을 골라보세요.
          </span>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
          {CATEGORY_SHORTCUTS.map((item) => (
            <Link
              key={item.label}
              href="/products"
              className="flex min-w-[92px] flex-col items-center gap-2 rounded-2xl bg-white/95 px-3 py-3 text-center text-xs text-holssi-text shadow-[0_8px_22px_rgba(15,23,42,0.03)] ring-1 ring-rose-50 transition-transform duration-200 hover:-translate-y-0.5 hover:ring-holssi-pink/40"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-holssi-soft/80 text-[11px] font-medium text-holssi-text">
                {item.tag}
              </div>
              <span className="line-clamp-2 text-[11px] leading-snug">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="space-y-4 md:space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-holssi-text">
              오늘의 holssi 픽
            </h2>
            <p className="mt-0.5 text-[11px] text-holssi-text/55">
              데이트룩, 여친룩으로 많이 찾는 아이템만 골랐어요.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden text-[11px] text-holssi-text/60 underline-offset-4 hover:underline md:inline-block"
          >
            전체 상품 보기
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {highlightProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Coupang links */}
      <section className="space-y-4 md:space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-holssi-text">
              holssi 쿠팡 스토어
            </h2>
            <p className="mt-0.5 text-[11px] text-holssi-text/55">
              쿠팡에서 구매 가능한 holssi 관련 상품들을 한 번에 모았어요.
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {COUPANG_LINKS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl bg-white/95 p-4 text-sm text-holssi-text shadow-[0_8px_24px_rgba(15,23,42,0.04)] ring-1 ring-rose-50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft hover:ring-holssi-pink/40"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-holssi-text/60">
                  외부 구매 링크
                </p>
                <p className="text-[13px] font-semibold">{item.title}</p>
                <p className="text-[11px] leading-relaxed text-holssi-text/60">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-holssi-pink">
                <span>쿠팡에서 열기</span>
                <span className="transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Lookbook */}
      <section className="space-y-4 md:space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-holssi-text">
              holssi 무드
            </h2>
            <p className="mt-0.5 text-[11px] text-holssi-text/55">
              인스타그램처럼 감각적인 무드를 담은 룩북이에요.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {LOOKBOOK_IMAGES.map((src, index) => (
            <div
              key={src}
              className={`group relative overflow-hidden rounded-2xl bg-rose-50/70 shadow-[0_8px_24px_rgba(15,23,42,0.04)] ${
                index === 0 ? 'row-span-2 md:row-span-2' : ''
              }`}
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={src}
                  alt="holssi 감성 룩북 이미지"
                  fill
                  sizes="(min-width: 1024px) 250px, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-[11px] text-rose-50">
                <p className="font-medium">
                  {index === 0 && '데이트 전 설레는 순간'}
                  {index === 1 && '빛 아래에서 더 예쁜 실루엣'}
                  {index === 2 && '도시 속 감성 있는 하루'}
                  {index === 3 && '부드러운 컬러로 완성한 여친룩'}
                </p>
                <p className="mt-0.5 text-[10px] text-rose-100/85">
                  holssi가 제안하는 오늘의 무드 한 컷.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

