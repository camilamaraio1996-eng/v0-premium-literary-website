import { BOOKING, SCHEDULE } from './booking-config'

export type Slot = { iso: string; label: string; taken?: boolean }
export type DayAvailability = { date: string; slots: Slot[] }
export type Block = { date: string; start_time: string | null; end_time: string | null }

const pad = (n: number) => String(n).padStart(2, '0')
const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Hoy en Argentina como YYYY-MM-DD. */
function argentinaToday(now: Date): { y: number; m: number; d: number } {
  const ar = new Date(now.getTime() - 3 * 3600 * 1000)
  return { y: ar.getUTCFullYear(), m: ar.getUTCMonth() + 1, d: ar.getUTCDate() }
}

function isBlocked(date: string, label: string, blocks: Block[]) {
  return blocks.some((b) => {
    if (b.date !== date) return false
    if (!b.start_time || !b.end_time) return true
    const t = toMin(label)
    return t >= toMin(b.start_time.slice(0, 5)) && t < toMin(b.end_time.slice(0, 5))
  })
}

/** Días y horarios de SCHEDULE desde ahora. Los ya reservados vienen con taken: true (se muestran tachados). */
export function getAvailability(now: Date, takenIso: string[], blocks: Block[]): DayAvailability[] {
  const taken = new Set(takenIso.map((s) => new Date(s).getTime()))
  const minStart = now.getTime() + BOOKING.minNoticeHours * 3600 * 1000
  const { y, m, d } = argentinaToday(now)
  const today = `${y}-${pad(m)}-${pad(d)}`
  const days: DayAvailability[] = []
  for (const date of Object.keys(SCHEDULE).sort()) {
    if (date < today) continue
    const slots: Slot[] = SCHEDULE[date]
      .map((label) => {
        const iso = `${date}T${label}:00${BOOKING.tzOffset}`
        return { iso, label, taken: taken.has(new Date(iso).getTime()) }
      })
      .filter((s) => new Date(s.iso).getTime() >= minStart && !isBlocked(date, s.label, blocks))
    if (slots.length) days.push({ date, slots })
  }
  return days
}

/** "martes 12 de enero" */
export function formatDay(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  return new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d, 12)),
  )
}
