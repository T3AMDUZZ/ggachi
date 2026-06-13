import { Link } from 'react-router-dom'
import { cafeInfo, openHours } from '../data/info'
import { menu, formatPrice } from '../data/menu'
import Icon from '../components/Icons'

export default function Home() {
  const subs = menu.filter((m) => m.category === '구독권')
  const highlights = menu.filter((m) =>
    ['ice-americano', 'gachi-latte', 'handdrip', 'madeleine'].includes(m.id),
  )

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__inner">
          <p className="hero__eyebrow">대전 유성구 · {cafeInfo.nameEn}</p>
          <h1 className="hero__title">
            매일 한 잔의 여유,
            <br />
            <span>까치커피바</span>
          </h1>
          <p className="hero__sub">{cafeInfo.intro}</p>
          <div className="hero__cta">
            <Link to="/menu" className="btn btn--primary">
              메뉴 보기
            </Link>
            <a href={`tel:${cafeInfo.phone}`} className="btn btn--ghost">
              전화 주문 {cafeInfo.phone}
            </a>
          </div>
          <div className="hero__badge">
            <Icon name="card" size={18} />
            {cafeInfo.payment}
          </div>
        </div>
        <div className="hero__art" aria-hidden>
          <div className="hero__art-icon">
            <Icon name="mug" size={130} strokeWidth={1.4} />
          </div>
          <div className="hero__price-tag">아메리카노 매일 1,000원</div>
        </div>
      </section>

      {/* 공지사항 */}
      <section className="notice">
        <div className="notice__head">
          <span className="notice__head-icon">
            <Icon name="megaphone" size={22} />
          </span>
          <h2 className="notice__title">공지사항</h2>
          <span className="notice__tape">까치 소식</span>
        </div>
        <div className="notice__list">
          {cafeInfo.notices.map((n) => (
            <div
              className={`notice-card ${n.pinned ? 'notice-card--pinned' : ''}`}
              key={n.title}
            >
              <span className="notice-card__icon">
                <Icon name={n.icon} size={24} />
              </span>
              <div className="notice-card__body">
                <div className="notice-card__meta">
                  <span
                    className={`notice-card__tag ${
                      n.tag === 'NEW' ? 'notice-card__tag--new' : 'notice-card__tag--info'
                    }`}
                  >
                    {n.tag}
                  </span>
                  <span className="notice-card__date">{n.date}</span>
                </div>
                <div className="notice-card__name">{n.title}</div>
                <p className="notice-card__desc">{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 구독권 */}
      <section className="section">
        <div className="section__head">
          <h2>정기 구독권</h2>
          <p>매일 커피 한 잔이 필요하신 분! 아메리카노 410ML를 단돈 천원에.</p>
        </div>
        <div className="sub-grid">
          {subs.map((s) => (
            <div className={`sub-card ${s.badge === 'BEST' ? 'sub-card--best' : ''}`} key={s.id}>
              {s.badge && <span className="sub-card__badge">{s.badge}</span>}
              <div className="sub-card__icon">
                <Icon name="ticket" size={34} />
              </div>
              <div className="sub-card__days">{s.name.replace('정기구독 ', '')}</div>
              <div className="sub-card__price">{formatPrice(s)}</div>
              <div className="sub-card__desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 시그니처 메뉴 */}
      <section className="section section--alt">
        <div className="section__head">
          <h2>시그니처 메뉴</h2>
          <p>까치커피바에서 가장 사랑받는 메뉴들</p>
        </div>
        <div className="highlight-grid">
          {highlights.map((m) => (
            <div className="highlight-card" key={m.id}>
              <div className="highlight-card__icon">
                <Icon name={m.icon} size={42} />
              </div>
              <div className="highlight-card__name">{m.name}</div>
              <div className="highlight-card__price">{formatPrice(m)}</div>
            </div>
          ))}
        </div>
        <div className="section__more">
          <Link to="/menu" className="btn btn--primary">
            전체 메뉴 보기
          </Link>
        </div>
      </section>

      {/* 이용 안내 */}
      <section className="section">
        <div className="section__head">
          <h2>이용 안내</h2>
          <p>편하게 즐기실 수 있도록 준비했어요</p>
        </div>
        <div className="features">
          {cafeInfo.features.map((f) => (
            <div className="feature" key={f.label}>
              <span className="feature__icon">
                <Icon name={f.icon} size={32} />
              </span>
              <span className="feature__label">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 위치 / 영업시간 / 연락 */}
      <section className="section section--alt">
        <div className="info-grid">
          <div className="info-card">
            <h3>
              <Icon name="pin" size={20} />
              오시는 길
            </h3>
            <p>{cafeInfo.address}</p>
            <a
              className="info-card__link"
              href={`https://map.kakao.com/?q=${encodeURIComponent(cafeInfo.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              지도에서 보기
            </a>
          </div>
          <div className="info-card">
            <h3>
              <Icon name="clock" size={20} />
              영업시간
            </h3>
            <p>
              월~토 {openHours.weekday.open} ~ {openHours.weekday.close}
              <br />
              일요일 {openHours.sunday.open} ~ {openHours.sunday.close}
            </p>
          </div>
          <div className="info-card">
            <h3>
              <Icon name="phone" size={20} />
              연락처
            </h3>
            <p>
              <a href={`tel:${cafeInfo.phone}`}>{cafeInfo.phone}</a>
            </p>
            <a className="info-card__link" href={cafeInfo.instagramUrl} target="_blank" rel="noreferrer">
              @{cafeInfo.instagram}
            </a>
          </div>
        </div>
        <p className="home__hint">우측 하단 챗봇으로 자주 묻는 질문 확인과 메뉴 예약이 가능해요</p>
      </section>
    </div>
  )
}
