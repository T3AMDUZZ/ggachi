import type { IconName } from '../components/Icons'

export type MenuItem = {
  id: string
  name: string
  nameEn?: string
  price: number | null // null = 시가/변동
  priceLabel?: string // 표시용 커스텀 라벨 (구독권 등)
  category: '구독권' | '커피' | '스무디 · 디저트'
  icon: IconName
  badge?: string
  desc?: string
  reservable?: boolean // 챗봇 예약 가능 여부
}

export const menu: MenuItem[] = [
  // ---------- 정기 구독권 ----------
  {
    id: 'sub-10',
    name: '정기구독 10일권',
    nameEn: 'Subscription 10 days',
    price: 10000,
    category: '구독권',
    icon: 'ticket',
    badge: 'BEST',
    desc: '아메리카노 410ML 매일 1잔 · 결제일부터 10일',
    reservable: true,
  },
  {
    id: 'sub-20',
    name: '정기구독 20일권',
    nameEn: 'Subscription 20 days',
    price: 19900,
    category: '구독권',
    icon: 'ticket',
    desc: '아메리카노 410ML 매일 1잔 · 결제일부터 20일',
    reservable: true,
  },
  {
    id: 'sub-30',
    name: '정기구독 30일권',
    nameEn: 'Subscription 30 days',
    price: 29700,
    category: '구독권',
    icon: 'ticket',
    badge: '하루 990원',
    desc: '아메리카노 410ML 매일 1잔 · 결제일부터 30일',
    reservable: true,
  },

  // ---------- 커피 ----------
  {
    id: 'ice-americano',
    name: '아이스 아메리카노',
    nameEn: 'Iced Americano',
    price: 1200,
    category: '커피',
    icon: 'cup-ice',
    badge: '410ML',
    desc: '매일 부담 없이 즐기는 시그니처',
    reservable: true,
  },
  {
    id: 'ice-latte-410',
    name: '410 카페라떼',
    nameEn: 'Cafe Latte 410ML',
    price: 1700,
    category: '커피',
    icon: 'glass',
    badge: '410ML',
    desc: '진한 에스프레소와 부드러운 우유',
    reservable: true,
  },
  {
    id: 'americano',
    name: '아메리카노',
    nameEn: 'Americano',
    price: 3800,
    category: '커피',
    icon: 'mug',
    desc: '깔끔하게 즐기는 기본 한 잔',
    reservable: true,
  },
  {
    id: 'latte',
    name: '카페라떼',
    nameEn: 'Cafe Latte',
    price: 4500,
    category: '커피',
    icon: 'glass',
    desc: '부드럽고 진한 우유 라떼',
    reservable: true,
  },
  {
    id: 'coldbrew',
    name: '콜드브루 커피',
    nameEn: 'Cold Brew',
    price: 3800,
    category: '커피',
    icon: 'cup-ice',
    desc: '디카페인 변경 가능',
    reservable: true,
  },
  {
    id: 'coldbrew-latte',
    name: '콜드브루 라떼',
    nameEn: 'Cold Brew Latte',
    price: 4400,
    category: '커피',
    icon: 'glass',
    desc: '디카페인 변경 가능',
    reservable: true,
  },
  {
    id: 'handdrip',
    name: '핸드드립 커피',
    nameEn: 'Hand Drip',
    price: 5000,
    category: '커피',
    icon: 'drip',
    badge: 'SIGNATURE',
    desc: '바리스타가 직접 내리는 그날의 원두',
    reservable: true,
  },
  {
    id: 'gachi-latte',
    name: '까치라떼',
    nameEn: 'GGachi Latte',
    price: 5500,
    category: '커피',
    icon: 'bird',
    badge: 'SIGNATURE',
    desc: '까치커피바만의 시그니처 라떼',
    reservable: true,
  },
  {
    id: 'double-choco-latte',
    name: '더블초코 라떼',
    nameEn: 'Double Choco Latte',
    price: 4500,
    category: '커피',
    icon: 'choco',
    desc: '진한 초콜릿의 달콤함',
    reservable: true,
  },
  {
    id: 'marshmallow-mocha',
    name: '까치 마시멜로 모카',
    nameEn: 'Marshmallow Mocha',
    price: 5500,
    category: '커피',
    icon: 'mocha',
    desc: '말랑한 마시멜로를 올린 모카',
    reservable: true,
  },
  {
    id: 'coldbrew-bottle',
    name: '까치 콜드브루 원액',
    nameEn: 'Cold Brew Bottle',
    price: 6000,
    category: '커피',
    icon: 'bottle',
    badge: '250ML',
    desc: '집에서도 즐기는 콜드브루 원액',
    reservable: true,
  },

  // ---------- 스무디 · 디저트 ----------
  {
    id: 'strawberry-smoothie',
    name: '오리지널 딸기 스무디',
    nameEn: 'Strawberry Smoothie',
    price: 6000,
    category: '스무디 · 디저트',
    icon: 'smoothie',
    desc: '생딸기 가득 오리지널 스무디',
    reservable: true,
  },
  {
    id: 'mango-smoothie',
    name: '오리지널 망고 스무디',
    nameEn: 'Mango Smoothie',
    price: 6000,
    category: '스무디 · 디저트',
    icon: 'smoothie',
    desc: '진한 망고 과육의 달콤함',
    reservable: true,
  },
  {
    id: 'blueberry-smoothie',
    name: '오리지널 블루베리 스무디',
    nameEn: 'Blueberry Smoothie',
    price: 6000,
    category: '스무디 · 디저트',
    icon: 'smoothie',
    desc: '상큼한 블루베리 스무디',
    reservable: true,
  },
  {
    id: 'strawberry-sorbet',
    name: '딸기 소르베',
    nameEn: 'Strawberry Sorbet',
    price: 3900,
    category: '스무디 · 디저트',
    icon: 'sorbet',
    desc: '시원하게 즐기는 딸기 소르베',
    reservable: true,
  },
  {
    id: 'mango-sorbet',
    name: '망고 소르베',
    nameEn: 'Mango Sorbet',
    price: 3900,
    category: '스무디 · 디저트',
    icon: 'sorbet',
    desc: '달콤한 망고 소르베',
    reservable: true,
  },
  {
    id: 'madeleine',
    name: '까치 마들렌',
    nameEn: 'GGachi Madeleine',
    price: 2900,
    category: '스무디 · 디저트',
    icon: 'shell',
    badge: 'NEW',
    desc: '화이트 초코 + 다크 초코의 조합',
    reservable: true,
  },
  {
    id: 'brownie',
    name: '까치 브라우니',
    nameEn: 'GGachi Brownie',
    price: 4500,
    category: '스무디 · 디저트',
    icon: 'brownie',
    desc: '쫀득하고 진한 수제 브라우니',
    reservable: true,
  },
]

export const categories: MenuItem['category'][] = ['구독권', '커피', '스무디 · 디저트']

export function formatPrice(item: Pick<MenuItem, 'price' | 'priceLabel'>): string {
  if (item.priceLabel) return item.priceLabel
  if (item.price === null) return '시가'
  return item.price.toLocaleString('ko-KR') + '원'
}
