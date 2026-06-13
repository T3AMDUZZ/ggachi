import { useEffect, useId, useRef, useState } from 'react'

export type Option = { value: string; label: string; sub?: string }

type Props = {
  value: string
  options: Option[]
  onChange: (value: string) => void
  placeholder?: string
  ariaLabel?: string
}

// 테마에 맞춘 완전 커스텀 드롭다운 (네이티브 select 대체)
export default function Select({ value, options, onChange, placeholder = '선택', ariaLabel }: Props) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0) // 키보드 하이라이트 인덱스
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const selected = options.find((o) => o.value === value)
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value))

  // 바깥 클릭 시 닫기
  useEffect(() => {
    if (!open) return
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [open])

  // 열릴 때 현재 선택 항목으로 하이라이트 이동 + 스크롤
  useEffect(() => {
    if (open) {
      setActive(selectedIndex)
      requestAnimationFrame(() => {
        listRef.current?.querySelector<HTMLElement>(`[data-i="${selectedIndex}"]`)?.scrollIntoView({
          block: 'nearest',
        })
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function choose(i: number) {
    const opt = options[i]
    if (!opt) return
    onChange(opt.value)
    setOpen(false)
  }

  function move(delta: number) {
    setActive((a) => {
      const next = Math.min(options.length - 1, Math.max(0, a + delta))
      listRef.current?.querySelector<HTMLElement>(`[data-i="${next}"]`)?.scrollIntoView({
        block: 'nearest',
      })
      return next
    })
  }

  function onKeyDown(e: React.KeyboardEvent) {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!open) setOpen(true)
        else move(1)
        break
      case 'ArrowUp':
        e.preventDefault()
        if (!open) setOpen(true)
        else move(-1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (!open) setOpen(true)
        else choose(active)
        break
      case 'Escape':
        setOpen(false)
        break
      case 'Tab':
        setOpen(false)
        break
    }
  }

  return (
    <div className={`select ${open ? 'is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="select__trigger"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        <span className={selected ? '' : 'select__placeholder'}>
          {selected ? selected.label : placeholder}
        </span>
        <span className="select__arrow" aria-hidden>
          <svg width="26" height="26" viewBox="0 0 28 28">
            <circle cx="14" cy="14" r="11" fill="#e8a93b" stroke="#34241a" strokeWidth="2" />
            <path
              d="M9.5 12.5 14 16.5l4.5-4"
              fill="none"
              stroke="#34241a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {open && (
        <ul className="select__panel" role="listbox" id={listId} ref={listRef}>
          {options.map((o, i) => (
            <li
              key={o.value}
              data-i={i}
              role="option"
              aria-selected={o.value === value}
              className={`select__option ${o.value === value ? 'is-selected' : ''} ${
                i === active ? 'is-active' : ''
              }`}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(i)}
            >
              <span className="select__option-label">{o.label}</span>
              {o.sub && <span className="select__option-sub">{o.sub}</span>}
              {o.value === value && (
                <svg className="select__check" width="16" height="16" viewBox="0 0 24 24">
                  <path
                    d="M5 12.5 10 17 19 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
