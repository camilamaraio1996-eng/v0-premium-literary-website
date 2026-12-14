'use client'

import { useState } from 'react'
import { CalendarCheck, Check, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const SLOTS = ['Mañana', 'Tarde', 'Noche']

const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

export function MeetForm() {
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [slot, setSlot] = useState('')
  const [note, setNote] = useState('')
  const [trap, setTrap] = useState('') // campo oculto anti-spam
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (trap) return // un bot lo completó

    const digits = whatsapp.replace(/\D/g, '')
    if (digits.length < 8) {
      setStatus('error')
      setError('Revisá tu WhatsApp: escribilo con el código de área, por ejemplo 11 2345 6789.')
      return
    }

    setStatus('loading')
    setError('')

    const supabase = createClient()
    const { error: dbError } = await supabase.from('contact_messages').insert({
      name: name.trim(),
      // Esta tabla pide un "email": acá guardamos el WhatsApp para que lo veas en Mensajes.
      email: whatsapp.trim(),
      subject: 'Reserva de meet · Taller de escritura',
      message: [
        `WhatsApp: ${whatsapp.trim()}`,
        `Horario que le queda mejor: ${slot || 'Sin preferencia'}`,
        note.trim() ? `Comentario: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    })

    if (dbError) {
      setStatus('error')
      setError('No pude enviar tus datos. Probá de nuevo o escribime por WhatsApp.')
      return
    }

    // Avisa a Meta (pixel) que alguien dejó sus datos: sirve para medir la publicidad.
    try {
      ;(window as any).fbq?.('track', 'Lead')
    } catch {}

    setStatus('success')
  }

  if (status === 'success') {
    const firstName = name.trim().split(' ')[0]
    const waText = encodeURIComponent(
      `Hola Cami, soy ${name.trim()}. Dejé mis datos en la página para reservar un meet del taller de escritura.`
    )
    return (
      <div className="rounded-2xl border border-border bg-background p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-serif text-2xl">¡Listo, {firstName}!</h3>
        <p className="mt-2 text-muted-foreground">
          Te escribo por WhatsApp para confirmar el día y la hora del meet.
        </p>
        <a
          href={`https://wa.me/5491162752386?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-sm text-primary underline underline-offset-4"
        >
          Si querés, avisame también por WhatsApp
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-background p-6 sm:p-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="meet-name" className="mb-1.5 block text-sm font-medium">
            Tu nombre
          </label>
          <input
            id="meet-name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Cómo te llamás"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="meet-wa" className="mb-1.5 block text-sm font-medium">
            Tu WhatsApp
          </label>
          <input
            id="meet-wa"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="Con código de área: 11 2345 6789"
            className={inputClass}
          />
          <p className="mt-1.5 text-xs text-muted-foreground">Por ahí te confirmo el día y la hora del meet.</p>
        </div>

        <fieldset>
          <legend className="mb-1.5 block text-sm font-medium">
            ¿En qué momento del día te queda mejor? <span className="font-normal text-muted-foreground">(opcional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {SLOTS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSlot(slot === s ? '' : s)}
                aria-pressed={slot === s}
                className={`rounded-full border px-5 py-2 text-sm transition ${
                  slot === s
                    ? 'border-transparent bg-primary text-primary-foreground'
                    : 'border-border bg-card hover:border-primary'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="meet-note" className="mb-1.5 block text-sm font-medium">
            ¿Algo que quieras contarme? <span className="font-normal text-muted-foreground">(opcional)</span>
          </label>
          <textarea
            id="meet-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Por ejemplo, qué te gustaría escribir"
            className={inputClass}
          />
        </div>

        {/* Campo trampa para bots: las personas no lo ven. */}
        <div className="hidden" aria-hidden="true">
          <label>
            No completar
            <input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>

        {status === 'error' && (
          <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground transition hover:-translate-y-0.5 disabled:opacity-70"
        >
          {status === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <CalendarCheck className="h-5 w-5" />}
          {status === 'loading' ? 'Enviando...' : 'Quiero reservar mi meet'}
        </button>
      </div>
    </form>
  )
}
