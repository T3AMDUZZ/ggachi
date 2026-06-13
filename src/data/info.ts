import type { IconName } from '../components/Icons'

// 까치커피바 기본 정보 (INFO.md 기반)
export const cafeInfo = {
  name: '까치커피바',
  nameEn: 'GGachi Coffee Bar',
  tagline: '매일 커피 한 잔이 필요하신 분!',
  intro: '대전 유성구의 작은 커피바, 까치커피바입니다. 매일 천원에 즐기는 아메리카노 정기구독부터 직접 내리는 핸드드립, 갓 구운 디저트까지.',
  address: '대전 유성구 대학로81번길 59 101호',
  phone: '0507-1445-6303',
  instagram: 'GGachi_coffeebar',
  instagramUrl: 'https://instagram.com/GGachi_coffeebar',
  // 이용 안내
  features: [
    { icon: 'drip', label: '핸드드립' },
    { icon: 'bag', label: '포장 / 테이크아웃 할인' },
    { icon: 'scooter', label: '배달' },
    { icon: 'people', label: '단체 이용 가능' },
    { icon: 'wc', label: '남/녀 화장실 구분' },
    { icon: 'parking', label: '주차 가능' },
  ] as { icon: IconName; label: string }[],
  // 결제 안내
  payment: '교육 피해지원금 사용 가능 매장 (신용 / 체크카드)',
  // 공지사항 (pinned: 상단 강조 / tag: 라벨 종류)
  notices: [
    {
      date: '상시',
      tag: '안내',
      title: '교육 피해지원금 사용 가능 매장',
      body: '신용 / 체크카드로 교육 피해지원금 결제가 가능합니다.',
      icon: 'card',
      pinned: true,
    },
    {
      date: '6월 8일',
      tag: 'NEW',
      title: '쫀득한 까치 사브레 출시',
      body: '갓 구운 쫀득한 까치 사브레가 새로 나왔어요. 커피와 함께 즐겨보세요.',
      icon: 'cookie',
    },
    {
      date: '6월 5일',
      tag: 'NEW',
      title: '까치 커피바 키링 출시',
      body: '까치커피바 굿즈, 키링이 새로 출시되었습니다.',
      icon: 'key',
    },
  ] as { date: string; tag: 'NEW' | '안내'; title: string; body: string; icon: IconName; pinned?: boolean }[],
}

// 운영 시간 (예약 가능 시간대로도 사용)
export const openHours = {
  weekday: { open: '08:00', close: '20:00' }, // 월~토
  sunday: { open: '12:00', close: '20:00' }, // 일요일
  text: '월~토 08:00 ~ 20:00 · 일 12:00 ~ 20:00',
}

// 특정 날짜(YYYY-MM-DD)의 예약 가능 시간 슬롯 (1시간 단위, 마감 1시간 전까지)
export function slotsFor(date: string): string[] {
  const day = new Date(date + 'T00:00:00').getDay() // 0 = 일요일
  const { open, close } = day === 0 ? openHours.sunday : openHours.weekday
  const start = parseInt(open.slice(0, 2), 10)
  const end = parseInt(close.slice(0, 2), 10)
  const slots: string[] = []
  for (let h = start; h < end; h++) slots.push(String(h).padStart(2, '0') + ':00')
  return slots
}
