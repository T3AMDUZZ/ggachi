import type { ReactElement, SVGProps } from 'react'

export type IconName =
  | 'ticket'
  | 'cup-ice'
  | 'mug'
  | 'glass'
  | 'drip'
  | 'bird'
  | 'bottle'
  | 'smoothie'
  | 'sorbet'
  | 'shell'
  | 'brownie'
  | 'choco'
  | 'mocha'
  | 'bag'
  | 'scooter'
  | 'people'
  | 'wc'
  | 'parking'
  | 'card'
  | 'pin'
  | 'phone'
  | 'instagram'
  | 'chat'
  | 'send'
  | 'close'
  | 'cookie'
  | 'key'
  | 'clock'
  | 'megaphone'

// 24x24 stroke 픽토그램 모음
const paths: Record<IconName, ReactElement> = {
  ticket: (
    <>
      <path d="M3 9.5V8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v1.5a2.5 2.5 0 0 0 0 5V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-1.5a2.5 2.5 0 0 0 0-5z" />
      <path d="M15 7v10" strokeDasharray="2 2.6" />
    </>
  ),
  'cup-ice': (
    <>
      <path d="M7 5h10l-1.4 16H8.4L7 5z" />
      <path d="M14.8 2.2 13.2 8" />
      <rect x="9.6" y="10.6" width="2.6" height="2.6" rx="0.6" />
      <rect x="12.4" y="14.4" width="2.6" height="2.6" rx="0.6" />
    </>
  ),
  mug: (
    <>
      <path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9z" />
      <path d="M17 10h1.5a3 3 0 0 1 0 6H17" />
      <path d="M9 3.5c-.8 1 .8 1.7 0 2.7M13 3.5c-.8 1 .8 1.7 0 2.7" />
    </>
  ),
  glass: (
    <>
      <path d="M8 3h8l-1.2 18H9.2L8 3z" />
      <path d="M8.5 10.5h7" />
    </>
  ),
  drip: (
    <>
      <path d="M5.5 4.5h13L14.5 11h-5l-4-6.5z" />
      <path d="M12 11.5v2.5" />
      <path d="M7.5 17h9v1.5a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3V17z" />
    </>
  ),
  bird: (
    <>
      <path d="M4 19.5c7.5 0 11.5-3.8 11.5-10V9A3.5 3.5 0 0 1 22 7.8l-1.6 1.4c-.4 7-5.4 10.3-12 10.3H6l1.6-1.8" />
      <path d="M4.5 8.5 10 10.5" />
      <circle cx="18.4" cy="7.6" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 2.5h4V6l2 2.8V19a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 8 19V8.8L10 6V2.5z" />
      <path d="M8 13.5h8" />
    </>
  ),
  smoothie: (
    <>
      <path d="M7.5 10h9L15.2 21H8.8L7.5 10z" />
      <path d="M7.8 10a4.2 4.2 0 0 1 8.4 0" />
      <path d="M14 2.5 12.5 8" />
    </>
  ),
  sorbet: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M4.5 13.5h15l-1.9 5.3a3 3 0 0 1-2.8 2H9.2a3 3 0 0 1-2.8-2l-1.9-5.3z" />
    </>
  ),
  shell: (
    <>
      <path d="M12 4.5c5.3 0 8.5 4 8.5 8.6 0 1.4-1 2.4-2.4 2.4H5.9c-1.4 0-2.4-1-2.4-2.4 0-4.6 3.2-8.6 8.5-8.6z" />
      <path d="M12 5v10.3M7.8 6 9.4 15.2M16.2 6l-1.6 9.2" />
    </>
  ),
  brownie: (
    <>
      <rect x="4" y="6" width="16" height="13" rx="2" />
      <path d="M4 11h16" />
      <circle cx="9" cy="15" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="14" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="16.8" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  choco: (
    <>
      <path d="M5 9h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9z" />
      <path d="M17 10h1.5a3 3 0 0 1 0 6H17" />
      <path d="M6.8 12.5 9 14.2l2.2-1.7 2.2 1.7 2-1.7" />
    </>
  ),
  mocha: (
    <>
      <path d="M5 9.5h12V15a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V9.5z" />
      <path d="M17 10.5h1.5a3 3 0 0 1 0 6H17" />
      <rect x="7.5" y="5.5" width="3" height="3" rx="0.7" />
      <rect x="11.8" y="4.5" width="3" height="3" rx="0.7" />
    </>
  ),
  bag: (
    <>
      <path d="M6.5 8h11l-1 13h-9l-1-13z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  scooter: (
    <>
      <circle cx="5.8" cy="17.2" r="2.4" />
      <circle cx="18.2" cy="17.2" r="2.4" />
      <path d="M8.2 17.2h7.6" />
      <path d="M15.8 17.2 14 8h-2.5" />
      <path d="M14.6 11H18l1.7 4" />
      <path d="M3.5 13.8 5 9.5h3.5" />
    </>
  ),
  people: (
    <>
      <circle cx="8.5" cy="7.5" r="3" />
      <path d="M3 20c0-3.2 2.4-5.3 5.5-5.3S14 16.8 14 20" />
      <circle cx="16.8" cy="8.8" r="2.4" />
      <path d="M15.8 14.9c2.9.3 5.2 2.3 5.2 5.1" />
    </>
  ),
  wc: (
    <>
      <circle cx="7" cy="4.8" r="1.9" />
      <path d="M7 7v6.5M4.7 8.7h4.6M7 13.5 5.3 20M7 13.5 8.7 20" />
      <path d="M12 4v16" strokeDasharray="2 2.6" />
      <circle cx="17" cy="4.8" r="1.9" />
      <path d="M17 7.2l-2.3 7h4.6l-2.3-7zM16 14.5 15.4 20M18 14.5l.6 5.5" />
    </>
  ),
  parking: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <path d="M9.5 17V7h3.2a3 3 0 0 1 0 6H9.5" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M7 15h4.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5S5 15.5 5 10a7 7 0 0 1 14 0c0 5.5-7 11.5-7 11.5z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <>
      <path d="M5.5 4h3.6l1.4 4.2-2.1 1.6a12.5 12.5 0 0 0 5.8 5.8l1.6-2.1L20 14.9v3.6a1.9 1.9 0 0 1-2 1.9A15.6 15.6 0 0 1 3.6 6a1.9 1.9 0 0 1 1.9-2z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  chat: (
    <>
      <path d="M12 4c5 0 9 3.2 9 7.4S17 18.8 12 18.8c-.8 0-1.5-.1-2.2-.2L5 21l1.1-3.3C4.3 16.3 3 14 3 11.4 3 7.2 7 4 12 4z" />
      <circle cx="8.7" cy="11.4" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="11.4" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="15.3" cy="11.4" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  send: (
    <>
      <path d="M3.5 11.3 20.5 4l-4.2 16.3-4-5.8-6.5-2 5-3.5" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6 6 18" />
    </>
  ),
  cookie: (
    <>
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.7 3.2 3.2 0 0 1-4.4-3 3.4 3.4 0 0 1-4.1-3.3c0-.9.3-1.7 0-2.4z" />
      <circle cx="9" cy="10" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="11" cy="15" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  key: (
    <>
      <circle cx="8.5" cy="8.5" r="4.5" />
      <path d="M11.8 11.8 20 20M16.2 16.2l2.3-2.3M18.2 18.2l2-2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2l1.5 4.5a1 1 0 0 0 1 .7h.6a1 1 0 0 0 1-1.2L11 15h1l8 4V5l-8 4H5a1 1 0 0 0-1 1z" />
      <path d="M16 9.5a4 4 0 0 1 0 5" />
    </>
  ),
}

type IconProps = { name: IconName; size?: number } & SVGProps<SVGSVGElement>

export default function Icon({ name, size = 24, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
