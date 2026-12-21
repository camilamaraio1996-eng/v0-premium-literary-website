/**
 * CONFIGURACIÓN DE LAS LLAMADAS — todo lo que podés querer cambiar está acá.
 * Los horarios disponibles están en SCHEDULE (más abajo): agregá o sacá días y horas ahí.
 */
export const BOOKING = {
  /** Días en los que atendés: 0 = domingo, 1 = lunes ... 6 = sábado */
  days: [1, 2, 3, 4, 5],
  /** Franja horaria (hora de Argentina) */
  startTime: '10:00',
  endTime: '14:00',
  /** Duración de cada llamada, en minutos */
  durationMin: 20,
  /** Descanso entre llamada y llamada, en minutos */
  bufferMin: 10,
  /** Aviso mínimo: no se puede reservar con menos de estas horas de anticipación */
  minNoticeHours: 3,
  /** Hasta cuántos días hacia adelante se puede reservar */
  maxDaysAhead: 60,
  /** Argentina no tiene horario de verano: siempre GMT-3 */
  tzOffset: '-03:00',
  tzLabel: 'Horario de Argentina (GMT-3)',
}

const T3 = ['17:30', '18:30', '19:30']
const T4 = ['16:30', '17:30', '18:30', '19:30']

function buildSchedule() {
  const s: Record<string, string[]> = {}
  const add = (y: number, m: number, d: number, times: string[]) => {
    s[`${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`] = times
  }
  // Diciembre 2026
  add(2026, 12, 21, T3) // lunes
  add(2026, 12, 22, T3) // martes
  add(2026, 12, 23, ['17:30', '18:30']) // miércoles
  for (const d of [28, 29, 30, 31]) add(2026, 12, d, T4) // lunes a jueves
  // Enero 2027 · primera semana (lunes 4 a viernes 8)
  for (const d of [4, 5, 6, 7, 8]) add(2027, 1, d, T4)
  // Enero 2027 · del lunes 11 al viernes 29: lunes y martes 17:30 a 19:30; miércoles a viernes 16:30 a 19:30
  for (let d = 11; d <= 29; d++) {
    const w = new Date(Date.UTC(2027, 0, d)).getUTCDay()
    if (w === 1 || w === 2) add(2027, 1, d, T3)
    else if (w >= 3 && w <= 5) add(2027, 1, d, T4)
  }
  return s
}

/**
 * HORARIOS DISPONIBLES (hora de Argentina): fecha "AAAA-MM-DD" -> hora de inicio de cada llamada.
 * Los horarios ya reservados se muestran tachados como "Reservado".
 */
export const SCHEDULE: Record<string, string[]> = buildSchedule()

/** Inversión mínima (en pesos) para poder reservar la llamada. */
export const MIN_INVERSION = 300000

export const SITE_URL = 'https://www.camilamaraio.com'
export const WHATSAPP_NUMBER = '5491162752386'
