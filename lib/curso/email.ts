import { BOOKING, SITE_URL, WHATSAPP_NUMBER } from './booking-config'
import { buildIcs, googleCalendarUrl } from './ics'
import { formatDay } from './slots'

/**
 * Envío de mails con Resend (https://resend.com). Variables de entorno (Vercel y .env.local):
 *   RESEND_API_KEY        -> la clave de Resend
 *   RESEND_FROM           -> ej. "Camila Maraio <hola@camilamaraio.com>" (dominio verificado en Resend)
 *   BOOKING_NOTIFY_EMAIL  -> el mail donde te llega el aviso de cada reserva
 * Si falta alguna, no se rompe nada: la reserva se guarda igual y en Admin aparece "sin enviar".
 */
export type BookingForEmail = {
  id: string
  slot_start: string
  name: string
  email: string
  whatsapp: string
  answers?: Record<string, string> | null
}

export type EmailStatus = 'sent' | 'failed' | 'not_configured'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

async function send(payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return res.ok
}

export function whenText(slotIso: string) {
  const day = formatDay(slotIso.slice(0, 10))
  const time = new Date(slotIso).toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Argentina/Buenos_Aires',
    hour12: false,
  })
  return { day, time }
}

export async function sendBookingEmails(b: BookingForEmail): Promise<EmailStatus> {
  const { RESEND_API_KEY, RESEND_FROM, BOOKING_NOTIFY_EMAIL } = process.env
  if (!RESEND_API_KEY || !RESEND_FROM) return 'not_configured'
  const { day, time } = whenText(b.slot_start)
  const firstName = b.name.split(' ')[0]
  const waChange = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola Cami, necesito cambiar el horario de mi llamada')}`

  // Al mail de la persona: NO lleva las respuestas del cuestionario.
  const toPerson = await send({
    from: RESEND_FROM,
    to: b.email,
    subject: `Tu llamada con Camila · ${day} ${time} hs`,
    html: `<div style="font-family:Georgia,serif;color:#232b38;max-width:480px;margin:auto;padding:24px;background:#f2ede6">
      <h2 style="color:#5f6740;margin:0 0 12px">Hola ${esc(firstName)}, ¡tu llamada está reservada!</h2>
      <p style="font-size:17px;line-height:1.5"><b>${esc(day)}</b><br>a las <b>${time} hs</b> (${BOOKING.tzLabel})</p>
      <p style="line-height:1.5">Dura unos ${BOOKING.durationMin} minutos. Antes de la llamada te escribo por WhatsApp para confirmarte la videollamada.</p>
      <p><a href="${googleCalendarUrl(b.slot_start)}" style="display:inline-block;background:#5f6740;color:#f2ede6;padding:12px 22px;border-radius:999px;text-decoration:none">Agregar a mi calendario</a></p>
      <p style="font-size:14px;color:#566052;line-height:1.5">También te dejo el evento adjunto (.ics). Si necesitás cambiar el horario, escribime por <a href="${waChange}">WhatsApp</a>.</p>
      <p style="font-size:14px;color:#566052">Camila Maraio · <a href="${SITE_URL}">camilamaraio.com</a></p></div>`,
    attachments: [
      { filename: 'llamada-con-camila.ics', content: Buffer.from(buildIcs(b.slot_start, b.id)).toString('base64') },
    ],
  }).catch(() => false)

  // Aviso para vos (acá sí van las respuestas).
  let toMe = true
  if (BOOKING_NOTIFY_EMAIL) {
    const a = b.answers || {}
    toMe = await send({
      from: RESEND_FROM,
      to: BOOKING_NOTIFY_EMAIL,
      subject: `Nueva reserva: ${b.name} · ${day} ${time} hs`,
      html: `<p><b>${esc(b.name)}</b> reservó para el <b>${esc(day)} a las ${time} hs</b>.</p>
        <p>WhatsApp: ${esc(b.whatsapp)}<br>Mail: ${esc(b.email)}</p>
        <p>Respuestas: ${Object.entries(a).map(([k, v]) => `${esc(k)}: ${esc(String(v))}`).join(' · ') || '—'}</p>`,
    }).catch(() => false)
  }
  return toPerson && toMe ? 'sent' : 'failed'
}
