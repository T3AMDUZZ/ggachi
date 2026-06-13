// 예약 데이터 저장소.
// 지금은 localStorage 목업. 추후 supabase 연동 시 이 파일의 함수 구현만 교체하면 됩니다.
// (각 함수를 async 로 두어 supabase 비동기 호출로 바꾸기 쉽게 했습니다.)

export type ReservationItem = {
  menuId: string
  menuName: string
  quantity: number
  price: number | null // 주문 시점 단가 (시가 등은 null)
}

export type Reservation = {
  id: string
  name: string
  phone: string
  items: ReservationItem[]
  date: string // YYYY-MM-DD
  time: string // HH:mm
  memo?: string
  createdAt: string // ISO
  status: 'pending' | 'confirmed' | 'done'
}

const KEY = 'gachi_reservations'

function read(): Reservation[] {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as unknown[]) : []
    // 구버전(단일 메뉴) 데이터를 items 배열 형태로 정규화
    return list.map((r) => {
      const o = r as Reservation & { menuId?: string; menuName?: string; quantity?: number }
      if (o.items) return o
      return {
        ...o,
        items: o.menuId
          ? [{ menuId: o.menuId, menuName: o.menuName ?? '', quantity: o.quantity ?? 1, price: null }]
          : [],
      }
    })
  } catch {
    return []
  }
}

function write(list: Reservation[]) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export async function listReservations(): Promise<Reservation[]> {
  return read().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export async function addReservation(
  input: Omit<Reservation, 'id' | 'createdAt' | 'status'>,
): Promise<Reservation> {
  const list = read()
  const reservation: Reservation = {
    ...input,
    id: genId(),
    createdAt: new Date().toISOString(),
    status: 'pending',
  }
  list.push(reservation)
  write(list)
  return reservation
}

export async function updateReservationStatus(
  id: string,
  status: Reservation['status'],
): Promise<void> {
  const list = read()
  const idx = list.findIndex((r) => r.id === id)
  if (idx >= 0) {
    list[idx].status = status
    write(list)
  }
}

export async function deleteReservation(id: string): Promise<void> {
  write(read().filter((r) => r.id !== id))
}

function genId(): string {
  return 'r_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36)
}

// --- 관리자 인증 (목업) ---
const ADMIN_ID = 'admin'
const ADMIN_PW = '0000'
const AUTH_KEY = 'gachi_admin_auth'

export function login(id: string, pw: string): boolean {
  if (id === ADMIN_ID && pw === ADMIN_PW) {
    sessionStorage.setItem(AUTH_KEY, '1')
    return true
  }
  return false
}

export function logout() {
  sessionStorage.removeItem(AUTH_KEY)
}

export function isLoggedIn(): boolean {
  return sessionStorage.getItem(AUTH_KEY) === '1'
}
