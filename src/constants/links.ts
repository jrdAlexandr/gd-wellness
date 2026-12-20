/* Все внешние ссылки и адреса страниц — в одном месте.
   Поменять ссылку на оплату, бота или соцсеть — только здесь. */

export const ROUTES = {
  bread: '/bread',
  club: '/healthy-club',
} as const

export type SitePage = keyof typeof ROUTES

/* Куда ведёт логотип: хлеб открывается по умолчанию на «/» */
export const HOME_LINKS: Record<SitePage, string> = {
  bread: '/',
  club: ROUTES.club,
}

/* Общая кнопка «Поддержка» в навигации обеих страниц */
export const SUPPORT_LINK = 'https://t.me/menedjerks'

/* Соцсети в подвале */
export const SOCIAL_LINKS = [
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/g.d_wellness' },
  { key: 'telegram', label: 'Telegram', href: 'https://t.me/gdwellness' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@GD.wellness' },
] as const

/* Хлеб: оплата подписки через Tribute */
export const BREAD_JOIN_LINK = 'https://t.me/tribute/app?startapp=stBU_pc_TQ60IN'

/* ЗОЖ-клуб: даты набора, стоимость и условия — в боте; там же приходит оповещение об открытии набора */
export const CLUB_BOT = {
  href: 'https://t.me/gd_wellness_bot',
  name: '@gd_wellness_bot',
  qr: '/club-bot-qr.png',
} as const
