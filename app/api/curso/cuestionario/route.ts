import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

const clean = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/** Guarda las respuestas del cuestionario (todas las personas) y, si dejan mail, el de "próxima edición". */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'bad_request' }, { status: 400 })
  }
  if (clean(body.website)) return NextResponse.json({ ok: true })

  const supabase = await createClient()
  const a = (body.answers && typeof body.answers === 'object' ? body.answers : {}) as Record<string, unknown>
  const u = (body.utm && typeof body.utm === 'object' ? body.utm : {}) as Record<string, unknown>
  const answers = ['a', 'b', 'c', 'd'].map((k) => `${k}: ${clean(a[k], 80) || '-'}`).join('\n')
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => `${k}=${clean(u[k], 60)}`).join(' · ')

  if (body.kind === 'proxima') {
    const email = clean(body.email, 150).toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: 'invalid' }, { status: 400 })
    await supabase.from('contact_messages').insert({
      name: 'Próxima edición',
      email,
      subject: 'Avisar próxima edición · Taller de escritura',
      message: `Quiere que le avisen cuando abra una nueva edición.\n${answers}\n${utm}`,
    })
    return NextResponse.json({ ok: true })
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: 'Cuestionario',
    email: 'sin dato',
    subject: 'Cuestionario · Taller de escritura',
    message: `${answers}\n${utm}\nFecha: ${new Date().toISOString()}`,
  })
  return NextResponse.json({ ok: !error })
}
