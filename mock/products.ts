export type ProductCategory =
  | '원피스'
  | '상의'
  | '하의'
  | '세트'
  | '아우터'
  | '페미닌'
  | '글램';

export interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  category: ProductCategory;
  image: string;
  description: string;
  tags?: string[];
  isNew?: boolean;
  isBest?: boolean;
  isOnSale?: boolean;
}

export const products: Product[] = [
  {
    id: 'slim-glam-dress-1',
    name: '슬림핏 글램 실루엣 원피스',
    price: 89000,
    salePrice: 69000,
    category: '원피스',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    description:
      '바디 라인을 부드럽게 따라가는 슬림핏 실루엣의 글램 원피스예요. 데이트, 파티, 특별한 날까지 시선을 사로잡는 실키한 텍스처로 분위기를 더해줘요.',
    tags: ['섹시글램룩', '데이트룩', '바디라인 강조'],
    isNew: true,
    isBest: true,
    isOnSale: true
  },
  {
    id: 'off-shoulder-top-1',
    name: '셔링 오프숄더 슬림 탑',
    price: 49000,
    salePrice: 39000,
    category: '상의',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=80',
    description:
      '여리한 쇄골 라인을 돋보이게 해주는 오프숄더 디자인과 자연스러운 셔링 디테일이 페미닌 무드를 완성해 주는 탑이에요.',
    tags: ['페미닌룩', '데이트룩'],
    isNew: true,
    isOnSale: true
  },
  {
    id: 'high-waist-skirt-1',
    name: '하이웨스트 슬림 미니 스커트',
    price: 42000,
    salePrice: 36000,
    category: '하의',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80',
    description:
      '허리를 잘록하게 잡아주는 하이웨스트 라인으로 다리를 더욱 길어 보이게 연출해 주는 슬림 미니 스커트예요.',
    tags: ['여친룩', '슬림핏'],
    isBest: true,
    isOnSale: true
  },
  {
    id: 'volume-cardigan-1',
    name: '볼륨 니트 가디건 셋업',
    price: 79000,
    salePrice: 64000,
    category: '세트',
    image:
      'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1000&q=80',
    description:
      '살짝 볼륨감 있는 짜임과 부드러운 터치감이 포근한 무드를 선사하는 니트 가디건 세트예요. 이너 슬림 나시와 함께 세트로 연출하면 더욱 사랑스러운 핏을 완성할 수 있어요.',
    tags: ['페미닌룩', '데일리룩'],
    isBest: true,
    isOnSale: true
  },
  {
    id: 'soft-blouse-1',
    name: '여리핏 실키 블라우스',
    price: 54000,
    category: '상의',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
    description:
      '은은한 광택이 도는 실키한 소재로 움직일 때마다 부드러운 실루엣이 살아나는 여리핏 블라우스예요. 슬림한 팬츠나 스커트와 함께 매치하면 여성스러운 데이트룩이 완성돼요.',
    tags: ['페미닌룩', '오피스룩'],
    isNew: true
  },
  {
    id: 'wrap-dress-1',
    name: '리본 랩 슬림 원피스',
    price: 98000,
    salePrice: 82000,
    category: '원피스',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80',
    description:
      '허리 리본 디테일이 잘록한 라인을 연출해 주는 랩 디자인의 슬림 원피스예요. 데이트, 소개팅, 특별한 자리에서도 부담 없이 입기 좋은 고급스러운 무드의 아이템이에요.',
    tags: ['데이트룩', '섹시글램룩'],
    isBest: true
  },
  {
    id: 'crop-jacket-1',
    name: '크롭 테일러드 자켓',
    price: 89000,
    category: '아우터',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
    description:
      '골반 위로 떨어지는 크롭 기장으로 다리가 길어 보이는 비율을 만들어 주는 테일러드 자켓이에요. 원피스, 슬림 팬츠 어디에나 가볍게 걸치기 좋은 아우터예요.',
    tags: ['페미닌룩', '세미오피스룩'],
    isNew: true
  },
  {
    id: 'slim-pants-1',
    name: '슬림 라인 히든 부츠컷 팬츠',
    price: 59000,
    salePrice: 52000,
    category: '하의',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1000&q=80',
    description:
      '허리부터 무릎까지는 슬림하게, 밑단으로 자연스럽게 퍼지는 히든 부츠컷 라인으로 다리가 더 곧고 길어 보이는 팬츠예요.',
    tags: ['슬림핏', '데일리룩'],
    isOnSale: true
  },
  {
    id: 'set-up-1',
    name: '슬림 브이넥 니트 투피스',
    price: 84000,
    salePrice: 72000,
    category: '세트',
    image:
      'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=80',
    description:
      '바디를 따라 부드럽게 떨어지는 슬림 니트 상의와 스커트로 구성된 투피스 세트예요. 단독으로 또는 다른 아이템과 믹스 매치하기 좋아 활용도가 높아요.',
    tags: ['여친룩', '페미닌룩'],
    isBest: true,
    isOnSale: true
  },
  {
    id: 'glam-top-1',
    name: '브이넥 셔링 글램 탑',
    price: 56000,
    category: '글램',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4c?auto=format&fit=crop&w=1000&q=80',
    description:
      '글램한 실루엣을 연출해 주는 브이넥와 촘촘한 셔링 디테일이 포인트인 탑이에요. 슬림 스커트나 하이웨스트 팬츠와 함께 매치하면 매혹적인 라인이 살아나요.',
    tags: ['섹시글램룩', '바디라인 강조']
  },
  {
    id: 'feminine-dress-1',
    name: '플라워 레이스 페미닌 원피스',
    price: 105000,
    salePrice: 92000,
    category: '페미닌',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    description:
      '은은한 플라워 패턴과 레이스 디테일이 로맨틱한 무드를 더해주는 페미닌 원피스예요. 특별한 날, 기념일에 입기 좋은 아이템이에요.',
    tags: ['페미닌룩', '데이트룩'],
    isBest: true,
    isOnSale: true
  },
  {
    id: 'coat-1',
    name: '소프트 라인 벨티드 코트',
    price: 159000,
    category: '아우터',
    image:
      'https://images.unsplash.com/photo-1495121553079-4c61bcce189c?auto=format&fit=crop&w=1000&q=80',
    description:
      '허리를 잘록하게 잡아주는 벨트 디테일과 부드러운 숄더 라인이 우아한 실루엣을 완성해 주는 코트예요. 겨울 데이트룩으로도 손색없는 룩을 만들어 줘요.',
    tags: ['페미닌룩', '데일리룩']
  }
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

