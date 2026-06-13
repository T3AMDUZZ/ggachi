import { useEffect, useState } from 'react'
import {
  login,
  logout,
  isLoggedIn,
  listReservations,
  updateReservationStatus,
  deleteReservation,
  type Reservation,
} from '../lib/storage'

const STATUS_LABEL: Record<Reservation['status'], string> = {
  pending: '대기',
  confirmed: '확정',
  done: '완료',
}

export default function Admin() {
  const [authed, setAuthed] = useState(isLoggedIn())

  if (!authed) {
    return <LoginForm onSuccess={() => setAuthed(true)} />
  }
  return <Dashboard onLogout={() => setAuthed(false)} />
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (login(id.trim(), pw.trim())) {
      onSuccess()
    } else {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div className="admin-login">
      <form className="admin-login__card" onSubmit={submit}>
        <h1>관리자 로그인</h1>
        <p className="admin-login__hint">까치커피바 예약 관리</p>
        <label>
          아이디
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="admin" autoFocus />
        </label>
        <label>
          비밀번호
          <input
            type="password"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="0000"
          />
        </label>
        {error && <div className="admin-login__error">{error}</div>}
        <button type="submit" className="btn btn--primary">
          로그인
        </button>
        <p className="admin-login__demo">데모 계정: admin / 0000</p>
      </form>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [items, setItems] = useState<Reservation[]>([])
  const [filter, setFilter] = useState<'all' | Reservation['status']>('all')

  async function refresh() {
    setItems(await listReservations())
  }

  useEffect(() => {
    refresh()
  }, [])

  async function changeStatus(id: string, status: Reservation['status']) {
    await updateReservationStatus(id, status)
    refresh()
  }

  async function remove(id: string) {
    if (confirm('이 예약을 삭제할까요?')) {
      await deleteReservation(id)
      refresh()
    }
  }

  const filtered = filter === 'all' ? items : items.filter((r) => r.status === filter)
  const counts = {
    all: items.length,
    pending: items.filter((r) => r.status === 'pending').length,
    confirmed: items.filter((r) => r.status === 'confirmed').length,
    done: items.filter((r) => r.status === 'done').length,
  }

  return (
    <div className="admin">
      <div className="admin__bar">
        <div>
          <h1>예약 관리</h1>
          <p className="admin__sub">챗봇으로 접수된 예약 목록 (localStorage 기준)</p>
        </div>
        <div className="admin__bar-actions">
          <button className="btn btn--ghost" onClick={refresh}>
            새로고침
          </button>
          <button
            className="btn btn--ghost"
            onClick={() => {
              logout()
              onLogout()
            }}
          >
            로그아웃
          </button>
        </div>
      </div>

      <div className="admin__filters">
        {(['all', 'pending', 'confirmed', 'done'] as const).map((f) => (
          <button
            key={f}
            className={`chip ${filter === f ? 'is-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? '전체' : STATUS_LABEL[f]} ({counts[f]})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="admin__empty">
          아직 예약이 없습니다.
          <br />
          우측 하단 챗봇에서 "예약하기"로 테스트해 보세요.
        </div>
      ) : (
        <div className="admin__table-wrap">
          <table className="admin__table">
            <thead>
              <tr>
                <th>접수시각</th>
                <th>이름</th>
                <th>연락처</th>
                <th>주문내역</th>
                <th>총액</th>
                <th>예약일시</th>
                <th>메모</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const items = r.items ?? []
                const total = items.reduce((s, i) => s + (i.price ?? 0) * i.quantity, 0)
                return (
                  <tr key={r.id}>
                    <td className="admin__muted">{formatDateTime(r.createdAt)}</td>
                    <td>{r.name}</td>
                    <td>{r.phone}</td>
                    <td className="admin__items">
                      {items.map((i) => `${i.menuName} x${i.quantity}`).join(', ') || '-'}
                    </td>
                    <td>{total > 0 ? total.toLocaleString('ko-KR') + '원' : '-'}</td>
                    <td>
                      {r.date} {r.time}
                    </td>
                    <td className="admin__memo">{r.memo || '-'}</td>
                    <td>
                      <span className={`status status--${r.status}`}>{STATUS_LABEL[r.status]}</span>
                    </td>
                    <td className="admin__actions">
                      {r.status !== 'confirmed' && (
                        <button onClick={() => changeStatus(r.id, 'confirmed')}>확정</button>
                      )}
                      {r.status !== 'done' && (
                        <button onClick={() => changeStatus(r.id, 'done')}>완료</button>
                      )}
                      <button className="admin__del" onClick={() => remove(r.id)}>
                        삭제
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function formatDateTime(iso: string): string {
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
