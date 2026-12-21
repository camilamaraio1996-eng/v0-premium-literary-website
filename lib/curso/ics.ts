import { BOOKING } from './booking-config'

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

function range(slotIso: string) {
  const start = new Date(slotIso)
  return { start, end: new Date(start.getTime() + BOOKING.durationMin * 60000) }
}

export function buildIcs(slotIso: string, uid: string) {
  const { start, end } = range(slotIso)
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Camila Maraio//Taller//ES',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@camilamaraio.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    'SUMMARY:Videollamada con Camila Maraio (taller de escritura)',
    'DESCRIPTION:Camila te escribe por WhatsApp para confirmarte la videollamada.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function googleCalendarUrl(slotIso: string) {
  const { start, end } = range(slotIso)
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Videollamada con Camila Maraio (taller de escritura)',
    dates: `${fmt(start)}/${fmt(end)}`,
    details: 'Camila te escribe por WhatsApp para confirmarte la videollamada.',
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}
