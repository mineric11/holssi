import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProductById, products } from '@/mock/products';

interface ProductDetailPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id
  }));
}

function formatPrice(value: number) {
  return value.toLocaleString('ko-KR');
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const { name, price, salePrice, image, description, category } = product;
  const showSale = !!salePrice && salePrice < price;
  const discountRate = showSale
    ? Math.round(((price - salePrice!) / price) * 100)
    : 0;

  return (
    <div className="space-y-10 pb-10 pt-2 md:space-y-12 md:pb-12">
      <section className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {/* Gallery */}
        <div className="space-y-3 md:space-y-4">
          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
            <div className="relative aspect-[3/4] w-full">
              <Image
                src={image}
                alt={name}
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="flex h-16 flex-1 items-center justify-center rounded-xl bg-white/90 text-[11px] text-holssi-text/60">
              부드러운 조명 아래에서 가장 예쁜 실루엣을 완성해 줄 아이템이에요.
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="inline-flex items-center rounded-full bg-holssi-soft/80 px-3 py-1 text-[11px] text-holssi-text/70">
              {category} · holssi 시그니처 무드
            </p>
            <h1 className="text-lg font-semibold text-holssi-text md:text-xl">
              {name}
            </h1>
          </div>

          <div className="space-y-1.5 rounded-2xl bg-white/90 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <div className="flex items-baseline gap-2">
              {showSale ? (
                <>
                  <span className="text-xl font-semibold text-holssi-pink">
                    ₩{formatPrice(salePrice!)}
                  </span>
                  <span className="text-xs text-holssi-text/40 line-through">
                    ₩{formatPrice(price)}
                  </span>
                  <span className="rounded-full bg-holssi-pink/10 px-2.5 py-1 text-[11px] font-semibold text-holssi-pink">
                    {discountRate}% 할인
                  </span>
                </>
              ) : (
                <span className="text-xl font-semibold text-holssi-text">
                  ₩{formatPrice(price)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-holssi-text/55">
              실시간 결제 인기가 높은 상품이에요. 지금 선택하면 오늘의 데이트룩이 바로 완성돼요.
            </p>
          </div>

          {/* Options */}
          <div className="space-y-5 rounded-2xl bg-white/90 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-holssi-text">사이즈 선택</p>
              <div className="grid grid-cols-3 gap-2">
                {['S', 'M', 'L'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="rounded-full border border-rose-100 bg-white px-3 py-2 text-xs text-holssi-text/75 transition-all hover:border-holssi-pink hover:bg-holssi-soft/60"
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-holssi-text/55">
                정사이즈 추천 · 글램한 실루엣을 원하시면 한 사이즈 업도 예뻐요.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-medium text-holssi-text">수량 선택</p>
              <div className="inline-flex items-center rounded-full border border-rose-100 bg-white px-3 py-1.5 text-xs text-holssi-text/80">
                <span className="px-2 text-[13px]">-</span>
                <input
                  type="number"
                  min={1}
                  defaultValue={1}
                  className="w-10 border-none bg-transparent text-center text-[13px] outline-none"
                  aria-label="수량"
                />
                <span className="px-2 text-[13px]">+</span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button type="button" className="holssi-button-primary w-full">
                바로 구매하기
              </button>
              <button
                type="button"
                className="holssi-button-outline w-full bg-white"
              >
                장바구니 담기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Detail sections */}
      <section className="space-y-6 rounded-2xl bg-white/95 p-4 shadow-[0_8px_28px_rgba(15,23,42,0.04)] md:p-6">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-holssi-text">상세설명</h2>
          <p className="text-[13px] leading-relaxed text-holssi-text/80">
            {description}
          </p>
          <p className="text-[12px] leading-relaxed text-holssi-text/65">
            부드러운 촉감과 슬림하게 떨어지는 라인으로, 움직일 때마다 실루엣이
            더욱 매력적으로 표현되는 상품이에요. 사진보다 실제 착용했을 때
            더욱 예쁜 핏을 느껴보세요.
          </p>
        </div>

        <div className="h-px bg-rose-100/70" />

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-holssi-text">사이즈 가이드</h2>
          <ul className="list-disc space-y-1 pl-4 text-[12px] text-holssi-text/75">
            <li>S : 44~정55 추천 · 슬림하게 핏되는 실루엣</li>
            <li>M : 정55~66 추천 · 적당히 여유 있는 슬림핏</li>
            <li>L : 66~77 추천 · 글램한 바디라인 연출에 적합</li>
          </ul>
          <p className="text-[11px] text-holssi-text/55">
            사이즈는 재는 위치에 따라 1~3cm 정도 차이가 있을 수 있어요.
          </p>
        </div>

        <div className="h-px bg-rose-100/70" />

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-holssi-text">배송 안내</h2>
          <ul className="list-disc space-y-1 pl-4 text-[12px] text-holssi-text/75">
            <li>평일 기준 오후 2시 이전 결제 시 당일 출고를 원칙으로 하고 있어요.</li>
            <li>주말 · 공휴일을 제외하고 평균 1~3일 이내로 받아보실 수 있어요.</li>
            <li>제주 및 도서산간 지역은 1~2일 정도 추가 소요될 수 있습니다.</li>
          </ul>
        </div>

        <div className="h-px bg-rose-100/70" />

        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-holssi-text">
            교환 · 반품 안내
          </h2>
          <ul className="list-disc space-y-1 pl-4 text-[12px] text-holssi-text/75">
            <li>상품 수령 후 7일 이내 교환 · 반품 신청이 가능해요.</li>
            <li>
              향수, 화장품, 훼손 및 세탁 흔적이 있는 경우 교환 · 반품이 어려울 수
              있습니다.
            </li>
            <li>보다 자세한 사항은 고객센터 공지사항을 참고해 주세요.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

