import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { menu, categories, formatPrice } from '../data/menu'
import { slotsFor } from '../data/info'
import { addReservation } from '../lib/storage'
import Icon from '../components/Icons'
import Select, { type Option } from '../components/Select'

type Cart = Record<string, number> // menuId -> 수량

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function ymd(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function localToday(): string {
  return ymd(new Date())
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토']

// 오늘부터 14일간의 예약 날짜 옵션
function dateOptions(): Option[] {
  const base = new Date()
  const out: Option[] = []
  for (let i = 0; i < 14; i++) {
    const d = new Date(base)
    d.setDate(base.getDate() + i)
    const dow = WEEK[d.getDay()]
    const tag = i === 0 ? ' · 오늘' : i === 1 ? ' · 내일' : ''
    out.push({ value: ymd(d), label: `${d.getMonth() + 1}월 ${d.getDate()}일 (${dow})${tag}` })
  }
  return out
}

export default function Menu() {
  const [cart, setCart] = useState<Cart>({})
  const [done, setDone] = useState('')
  const orderRef = useRef<HTMLElement>(null)
  const location = useLocation()

  // 챗봇 등에서 "주문서로 이동" 상태로 진입하면 하단 주문서로 스크롤
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo === 'order' || location.hash === '#order') {
      setTimeout(() => orderRef.current?.scrollIntoView({ behavior: 'smooth' }), 150)
    }
  }, [location])

  const cartItems = Object.entries(cart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => ({ item: menu.find((m) => m.id === id)!, qty }))
  const count = cartItems.reduce((s, { qty }) => s + qty, 0)
  const total = cartItems.reduce((s, { item, qty }) => s + (item.price ?? 0) * qty, 0)

  function add(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }))
    setDone('')
  }
  function sub(id: string) {
    setCart((c) => {
      const q = (c[id] ?? 0) - 1
      const next = { ...c }
      if (q <= 0) delete next[id]
      else next[id] = q
      return next
    })
  }
  function removeItem(id: string) {
    setCart((c) => {
      const next = { ...c }
      delete next[id]
      return next
    })
  }

  function scrollToOrder() {
    orderRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="menu-page">
      <div className="menu-page__head">
        <h1>MENU</h1>
        <p>메뉴를 눌러 담고, 하단 주문서에서 예약 주문하세요</p>
      </div>

      {categories.map((cat) => {
        const items = menu.filter((m) => m.category === cat)
        if (items.length === 0) return null
        return (
          <section className="menu-cat" key={cat}>
            <h2 className="menu-cat__title">{cat}</h2>
            <div className="menu-grid">
              {items.map((m) => {
                const qty = cart[m.id] ?? 0
                return (
                  <article
                    className={`menu-item ${qty > 0 ? 'is-picked' : ''}`}
                    key={m.id}
                    onClick={() => add(m.id)}
                  >
                    {m.badge && <span className="menu-item__badge">{m.badge}</span>}
                    <div className="menu-item__icon">
                      <Icon name={m.icon} size={40} />
                    </div>
                    <h3 className="menu-item__name">{m.name}</h3>
                    {m.nameEn && <p className="menu-item__en">{m.nameEn}</p>}
                    {m.desc && <p className="menu-item__desc">{m.desc}</p>}
                    <div className="menu-item__price">{formatPrice(m)}</div>
                    {qty > 0 ? (
                      <div className="stepper" onClick={(e) => e.stopPropagation()}>
                        <button type="button" onClick={() => sub(m.id)} aria-label="빼기">
                          −
                        </button>
                        <span>{qty}</span>
                        <button type="button" onClick={() => add(m.id)} aria-label="더하기">
                          +
                        </button>
                      </div>
                    ) : (
                      <div className="menu-item__add">담기</div>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )
      })}

      {/* ---------- 주문서 ---------- */}
      <section className="order" id="order" ref={orderRef}>
        <h2 className="order__title">주문서</h2>
        {cartItems.length === 0 && !done && (
          <p className="order__empty">
            아직 담은 메뉴가 없어요.
            <br />
            위에서 메뉴 카드를 눌러 담아주세요.
          </p>
        )}

        {cartItems.length > 0 && (
          <>
            <ul className="order__list">
              {cartItems.map(({ item, qty }) => (
                <li className="order__row" key={item.id}>
                  <span className="order__row-name">{item.name}</span>
                  <div className="stepper">
                    <button type="button" onClick={() => sub(item.id)} aria-label="빼기">
                      −
                    </button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => add(item.id)} aria-label="더하기">
                      +
                    </button>
                  </div>
                  <span className="order__row-price">
                    {item.price === null ? '시가' : ((item.price * qty).toLocaleString('ko-KR') + '원')}
                  </span>
                  <button
                    type="button"
                    className="order__row-del"
                    onClick={() => removeItem(item.id)}
                    aria-label="삭제"
                  >
                    <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="order__total">
              <span>합계 ({count}개)</span>
              <span>{total.toLocaleString('ko-KR')}원</span>
            </div>
            <OrderForm
              onSubmit={async (form) => {
                await addReservation({
                  name: form.name,
                  phone: form.phone,
                  date: form.date,
                  time: form.time,
                  memo: form.memo || undefined,
                  items: cartItems.map(({ item, qty }) => ({
                    menuId: item.id,
                    menuName: item.name,
                    quantity: qty,
                    price: item.price,
                  })),
                })
                setCart({})
                setDone(
                  `예약 주문이 접수되었습니다! ${form.date} ${form.time}, ${form.name}님 · ${count}개 메뉴. 매장에서 확인 후 연락드릴게요.`,
                )
              }}
            />
          </>
        )}

        {done && <div className="order__done">{done}</div>}
      </section>

      {/* 담은 메뉴 플로팅 바 */}
      {count > 0 && (
        <button type="button" className="cart-bar" onClick={scrollToOrder}>
          <span className="cart-bar__info">
            {count}개 담김 · {total.toLocaleString('ko-KR')}원
          </span>
          <span className="cart-bar__go">주문서 작성</span>
        </button>
      )}
    </div>
  )
}

type OrderFormData = { date: string; time: string; name: string; phone: string; memo: string }

function OrderForm({ onSubmit }: { onSubmit: (form: OrderFormData) => Promise<void> }) {
  const today = localToday()
  const dates = dateOptions()
  const [date, setDate] = useState(today)
  const [time, setTime] = useState(slotsFor(today)[0] ?? '')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [memo, setMemo] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const slots = slotsFor(date)
  const timeOptions: Option[] = slots.map((t) => ({ value: t, label: t }))

  // 날짜가 바뀌어 기존 시간이 불가능해지면 첫 슬롯으로
  useEffect(() => {
    if (!slots.includes(time)) setTime(slots[0] ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setError('예약자 성함을 입력해 주세요.')
    if (!/[0-9]{8,}/.test(phone.replace(/[^0-9]/g, '')))
      return setError('전화번호를 정확히 입력해 주세요. (예: 010-1234-5678)')
    if (!date || !time) return setError('예약 날짜와 시간을 선택해 주세요.')
    setError('')
    setBusy(true)
    try {
      await onSubmit({ date, time, name: name.trim(), phone: phone.trim(), memo: memo.trim() })
      setName('')
      setPhone('')
      setMemo('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="order__form" onSubmit={submit}>
      <label>
        예약 날짜
        <Select value={date} options={dates} onChange={setDate} ariaLabel="예약 날짜" />
      </label>
      <label>
        예약 시간
        <Select value={time} options={timeOptions} onChange={setTime} ariaLabel="예약 시간" />
      </label>
      <label>
        성함
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" />
      </label>
      <label>
        전화번호
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="010-1234-5678"
          inputMode="tel"
        />
      </label>
      <label className="order__form-memo">
        요청사항 (선택)
        <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="얼음 적게 해주세요" />
      </label>
      {error && <div className="order__error">{error}</div>}
      <button type="submit" className="btn btn--primary order__submit" disabled={busy}>
        {busy ? '접수 중...' : '예약 주문하기'}
      </button>
    </form>
  )
}
