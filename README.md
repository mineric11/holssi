## holssi - 20대 한국 여성 감성 쇼핑몰

이 프로젝트는 Next.js(App Router)와 Tailwind CSS로 제작된 한국 여성 패션 데모 쇼핑몰 **holssi** 입니다.

- 타깃: 20대 한국 여성
- 스타일: 페미닌룩, 섹시글램룩, 데이트룩, 여친룩, 슬림핏, 바디라인 강조
- 분위기: 소프트 핑크 & 베이지, 감성 있는 인스타그램 무드, 라이트 럭셔리

### 실행 방법

```bash
npm install
npm run dev
```

### 주요 파일 구조

- `app/layout.tsx` – 공통 레이아웃, 상단 헤더·하단 푸터·모바일 하단 내비게이션
- `app/page.tsx` – 메인 페이지 (히어로 배너, 카테고리 바로가기, 추천 상품 그리드, 룩북 섹션)
- `app/products/page.tsx` – 상품 리스트 페이지 (필터/정렬, 그리드)
- `app/products/[id]/page.tsx` – 상품 상세 페이지
- `components/Header.tsx` – 상단 내비게이션 (신상품, 베스트, 페미닌, 글램, 원피스, 상의, 하의, 세트, 아우터, 세일)
- `components/MobileNav.tsx` – 모바일 하단 내비게이션 (홈, 카테고리, 찜, 장바구니, 마이)
- `components/ProductCard.tsx` – 재사용 가능한 상품 카드 컴포넌트
- `mock/products.ts` – 목업 상품 데이터 (12개 이상)

모든 UI 텍스트는 한국어로 작성되어 있으며, 프리미엄 여성 쇼핑몰 분위기를 목표로 디자인되었습니다.

