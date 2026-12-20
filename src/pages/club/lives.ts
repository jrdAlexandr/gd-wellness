/* Деление эфиров по дате: что уже в записи, а что ещё впереди.
   Прошедший эфир из плана сам переходит в «Уже в записи» — на следующий день после даты эфира. */

export type RecordedLive = { title: string; text: string; guest?: string }

export type PlannedLive = {
  date: string // ГГГГ-ММ-ДД
  title: string
  text: string
  guest?: string // для карточки: «Приглашённый гость — …»
  guestWith?: string // для списка записей: «с приглашённым гостем — врачом-…»
}

/* дата из строки ГГГГ-ММ-ДД в полночь по местному времени — без сдвига часового пояса */
export const toDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function splitLives(recorded: RecordedLive[], planned: PlannedLive[], now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const byDate = [...planned].sort((a, b) => a.date.localeCompare(b.date))
  const passed = byDate.filter((l) => toDate(l.date) < today)
  const upcoming = byDate.filter((l) => toDate(l.date) >= today)
  return {
    recorded: [...recorded, ...passed.map((l) => ({ title: l.title, text: l.text, guest: l.guestWith }))],
    upcoming,
  }
}
