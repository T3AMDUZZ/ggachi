import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cafeInfo, openHours } from '../data/info'
import Icon from './Icons'

type Msg = { from: 'bot' | 'user'; text: string }
type Quick = { label: string; value: string }

// 자주 묻는 질문(FAQ)
const FAQ: { keywords: string[]; label: string; answer: string }[] = [
  {
    keywords: ['영업', '시간', '오픈', '마감', '몇시', '일요일'],
    label: '영업시간',
    answer: `영업시간 안내드려요.\n· 월~토: ${openHours.weekday.open} ~ ${openHours.weekday.close}\n· 일요일: ${openHours.sunday.open} ~ ${openHours.sunday.close}`,
  },
  {
    keywords: ['위치', '주소', '어디', '오시는', '길'],
    label: '위치 / 주소',
    answer: `${cafeInfo.address} 입니다.\n까치커피바에서 기다릴게요!`,
  },
  {
    keywords: ['주차'],
    label: '주차',
    answer: '주차 가능합니다. 매장 앞 공간을 이용해 주세요.',
  },
  {
    keywords: ['구독', '정기', '천원', '1000'],
    label: '정기구독권',
    answer:
      '정기 구독권은 아메리카노 410ML를 매일 1잔 천원 꼴로 즐기는 상품이에요.\n· 10일 10,000원\n· 20일 19,900원\n· 30일 29,700원\n결제일로부터 각 일수 동안 유효합니다.',
  },
  {
    keywords: ['배달', '포장', '테이크아웃', '딜리버리'],
    label: '배달 / 포장',
    answer: '포장과 배달 모두 가능해요! 테이크아웃 시 할인도 적용됩니다.',
  },
  {
    keywords: ['결제', '카드', '지원금', '현금'],
    label: '결제 수단',
    answer: `${cafeInfo.payment}\n신용/체크카드 결제가 가능합니다.`,
  },
  {
    keywords: ['단체', '화장실', '인원'],
    label: '편의시설',
    answer: '단체 이용이 가능하고, 남/녀 화장실이 구분되어 있어요.',
  },
  {
    keywords: ['인스타', '인스타그램', 'sns', '소식'],
    label: '인스타그램',
    answer: `인스타그램 @${cafeInfo.instagram} 에서 신메뉴 소식을 만나보세요!`,
  },
]

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const [quicks, setQuicks] = useState<Quick[]>([])
  const [input, setInput] = useState('')
  const bodyRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  // 최초 열릴 때 인사
  useEffect(() => {
    if (open && messages.length === 0) {
      botSay('안녕하세요, 까치커피바입니다!\n무엇을 도와드릴까요?')
      showMainMenu()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, quicks])

  function botSay(text: string) {
    setMessages((m) => [...m, { from: 'bot', text }])
  }
  function userSay(text: string) {
    setMessages((m) => [...m, { from: 'user', text }])
  }

  function showMainMenu() {
    setQuicks([
      { label: '메뉴 주문하기', value: '__order__' },
      ...FAQ.map((f) => ({ label: f.label, value: '__faq__' + f.label })),
    ])
  }

  function afterAnswer() {
    botSay('더 궁금한 점이 있으신가요?')
    showMainMenu()
  }

  // 메뉴 페이지의 주문서로 안내
  function goOrder() {
    botSay('메뉴 페이지에서 원하시는 메뉴를 눌러 담은 뒤, 하단 주문서를 작성하시면 예약 주문이 완료돼요.\n지금 메뉴 페이지로 이동할게요!')
    setQuicks([{ label: '처음으로', value: '__home__' }])
    setTimeout(() => {
      setOpen(false)
      navigate('/menu', { state: { scrollTo: 'order' } })
    }, 900)
  }

  // 사용자 입력(텍스트 또는 퀵버튼) 처리
  function handle(value: string, displayText?: string) {
    userSay(displayText ?? value)
    setQuicks([])

    if (value === '__order__') return goOrder()
    if (value === '__home__') return showMainMenu()

    if (value.startsWith('__faq__')) {
      const f = FAQ.find((x) => x.label === value.replace('__faq__', ''))
      if (f) {
        botSay(f.answer)
        afterAnswer()
      }
      return
    }

    // 자유 텍스트 → FAQ 키워드 매칭
    const t = value.toLowerCase()
    const matched = FAQ.find((f) => f.keywords.some((k) => t.includes(k.toLowerCase())))
    if (matched) {
      botSay(matched.answer)
    } else if (/(예약|주문|reserve)/i.test(value)) {
      return goOrder()
    } else {
      botSay('죄송해요, 잘 이해하지 못했어요. 아래 버튼에서 골라주시면 빠르게 도와드릴게요.')
    }
    afterAnswer()
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const v = input.trim()
    if (!v) return
    setInput('')
    handle(v)
  }

  return (
    <>
      <button
        className={`chat-fab ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label="챗봇 열기"
      >
        <Icon name={open ? 'close' : 'chat'} size={26} />
      </button>

      {open && (
        <div className="chat">
          <div className="chat__header">
            <div className="chat__avatar">
              <Icon name="bird" size={22} />
            </div>
            <div>
              <div className="chat__title">까치 챗봇</div>
              <div className="chat__status">FAQ · 메뉴 주문 안내</div>
            </div>
          </div>

          <div className="chat__body" ref={bodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={`bubble bubble--${m.from}`}>
                {m.text.split('\n').map((line, j) => (
                  <span key={j}>
                    {line}
                    {j < m.text.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            ))}
            {quicks.length > 0 && (
              <div className="chat__quicks">
                {quicks.map((q) => (
                  <button key={q.value} className="quick" onClick={() => handle(q.value, q.label)}>
                    {q.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chat__input" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="메시지를 입력하세요..."
            />
            <button type="submit" aria-label="전송">
              <Icon name="send" size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
