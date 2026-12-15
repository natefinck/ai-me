import type { ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 5.2a3 3 0 0 1 0 5.6M17 14.2a4 4 0 0 1 4 4V20" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  tick: <path d="m5 12 4.5 4.5L19 7" />,
  shop: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M10 20v-5h4v5" /></>,
  workflow: <><rect x="3" y="3" width="6" height="6" rx="1.2" /><rect x="15" y="15" width="6" height="6" rx="1.2" /><path d="M9 6h5a4 4 0 0 1 4 4v5M6 9v5a4 4 0 0 0 4 4h5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  app: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18m-11 3-2 2 2 2m4-4 2 2-2 2" /></>,
  chart: <><path d="M4 4v16h16M8 15l4-4 4 2 4-6" /><path d="M17 7h3v3" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></>,
}

export function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
}
