import { useCallback, useEffect, useState } from 'react'

/* Состояние полноэкранного просмотра фото: какое фото открыто и листание по кругу.
   Пока просмотр открыт — страница не прокручивается, работают Esc и стрелки ← →. */
export function useLightbox(count: number) {
  const [isOpen, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const open = useCallback((i: number) => {
    setIndex(i)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close, next, prev])

  return { isOpen, index, open, close, prev, next }
}

export type LightboxState = ReturnType<typeof useLightbox>
