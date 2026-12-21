import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { createClient } from '@/lib/supabase/server'
import { loadAvailability } from '@/lib/curso/availability-server'
import { sendBookingEmails, whenText } from '@/lib/curso/email'

export const dynamic = 'force-dynamic'

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const flat = (o: unknown): Record<string, string> => {
  const out: Record<string, string> = {}
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) out[clean(k, 40)] = clean(v, 120)
  return out
}

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }
  if (clean(body.website)) return NextResponse.json({ ok: true }) // trampa anti-bot

  const name = clean(body.name, 100)
  const email = clean(body.email, 150).toLowerCase()
  const whatsapp = clean(body.whatsapp, 25).replace(/[^\d]/g, '')
  const slot = clean(body.slot, 40)

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || whatsapp.length < 8 || whatsapp.length > 16) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 })
  }

  // El horario tiene que seguir estando disponible (validación en el servidor)
  const days = await loadAvailability()
  if (!days.some((d) => d.slots.some((s) => s.iso === slot && !s.taken))) {
    return NextResponse.json({ error: 'taken' }, { status: 409 })
  }

  const supabase = await createClient()
  const id = randomUUID()
  const answers = flat(body.answers)
  const utm = flat(body.utm)
  const { error } = await supabase.from('meet_bookings').insert({
    id,
    slot_start: new Date(slot).toISOString(),
    name,
    email,
    whatsapp,
    answers,
    utm,
  })
  if (error) {
    // 23505 = el horario ya lo tomó otra persona en el mismo instante
    return NextResponse.json({ error: error.code === '23505' ? 'taken' : 'server' }, { status: error.code === '23505' ? 409 : 500 })
  }

  const { day, time } = whenText(slot)

  // Que aparezca también en Admin > Mensajes
  await supabase
    .from('contact_messages')
    .insert({
      name,
      email,
      subject: 'Reserva de llamada · Taller de escritura',
      message: `Llamada: ${day} ${time} hs (Argentina)\nWhatsApp: +${whatsapp}\nCuestionario: ${Object.entries(answers)
        .map(([k, v]) => `${k}=${v}`)
        .join(' · ')}`,
    })
    .then(() => null, () => null)

  const status = await sendBookingEmails({ id, slot_start: new Date(slot).toISOString(), name, email, whatsapp, answers }).catch(
    () => 'failed' as const,
  )
  await supabase.rpc('meet_mark_email', { p_id: id, p_status: status }).then(() => null, () => null)

  return NextResponse.json({ ok: true, id, day, time })
}
