import { fonts } from '../constants/fonts'

/* Логотип GD Wellness: круг, «GD» с засечками и подпись WELLNESS.
   Цвета задаются палитрой страницы. */

export function Logo({
  size = 44,
  bg = '#3f6e58',
  fg = '#f4efe4',
}: {
  size?: number
  bg?: string
  fg?: string
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="GD Wellness">
      <circle cx="50" cy="50" r="50" fill={bg} />
      <circle cx="50" cy="50" r="41" fill="none" stroke={fg} strokeOpacity="0.35" strokeWidth="0.8" />
      <text x="50" y="57" textAnchor="middle" fontFamily={fonts.cormorant} fontSize="34" fill={fg}>
        GD
      </text>
      <text x="50" y="71" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="6.4" letterSpacing="2.6" fill={fg}>
        WELLNESS
      </text>
    </svg>
  )
}
