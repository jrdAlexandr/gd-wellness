import type { ReactNode } from 'react'

/* Линейные иконки 24×24 для навигации, подвала и карточек обеих страниц */

const svgProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export const icons = {
  instagram: (
    <svg {...svgProps}>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg {...svgProps}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
    </svg>
  ),
  telegram: (
    <svg {...svgProps}>
      <path d="M21 4L11 13" />
      <path d="M21 4L7 9l2 3 2 3 3 1 7-12z" />
      <path d="M13 17.5L9 21v-4" />
    </svg>
  ),
  support: (
    <svg {...svgProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.75 9.75a2.5 2.5 0 1 1 3.5 2.25c-.6.25-1.25.9-1.25 1.5V15" />
      <circle cx="12" cy="17.25" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  bread: (
    <svg {...svgProps}>
      <path d="M5 11a7 5 0 0 1 14 0v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M9 10l1.5 2" />
      <path d="M13 9l1.5 2" />
    </svg>
  ),
  club: (
    <svg {...svgProps}>
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
      <path d="M5 19l7-7" />
    </svg>
  ),
  basket: (
    <svg {...svgProps}>
      <path d="M3 9h18l-1.8 9.4A2 2 0 0 1 17.2 20H6.8a2 2 0 0 1-2-1.6L3 9z" />
      <path d="M8 9l4-6 4 6" />
      <path d="M9.5 13v3.5M14.5 13v3.5" />
    </svg>
  ),
  calendar: (
    <svg {...svgProps}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h3M8 17h6" />
    </svg>
  ),
  bowl: (
    <svg {...svgProps}>
      <path d="M3 11h18a9 9 0 0 1-18 0z" />
      <path d="M8.5 7.5c0-1.4 1-1.8 1-3.2M12.5 7.5c0-1.4 1-1.8 1-3.2" />
    </svg>
  ),
  snowflake: (
    <svg {...svgProps}>
      <path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" />
      <path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2" />
    </svg>
  ),
  video: (
    <svg {...svgProps}>
      <rect x="2.5" y="5" width="19" height="14" rx="3" />
      <path d="M10 9.3v5.4l4.6-2.7z" />
    </svg>
  ),
  flask: (
    <svg {...svgProps}>
      <path d="M9 3h6M10 3v6.2L4.7 18.4A1.8 1.8 0 0 0 6.3 21h11.4a1.8 1.8 0 0 0 1.6-2.6L14 9.2V3" />
      <path d="M7.3 15h9.4" />
    </svg>
  ),
  dumbbell: (
    <svg {...svgProps}>
      <path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11" />
    </svg>
  ),
  utensils: (
    <svg {...svgProps}>
      <path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18" />
      <path d="M18 21V3c-2.2 1.4-3.3 4-3.3 7.5H18" />
    </svg>
  ),
  chat: (
    <svg {...svgProps}>
      <path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.5L3.5 21l1.5-4.4A8.5 8.5 0 1 1 20.5 12z" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
    </svg>
  ),
  search: (
    <svg {...svgProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20.5 20.5l-4.5-4.5" />
    </svg>
  ),
  heart: (
    <svg {...svgProps}>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20z" />
    </svg>
  ),
  phone: (
    <svg {...svgProps}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18h2" />
    </svg>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons
