'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { BOOKING } from '@/lib/curso/booking-config'
import { CONTENT } from '@/lib/curso/aplicar-content'
import { formatDay, type DayAvailability } from '@/lib/curso/slots'

type Booking = { id: string; slot: string; day: string; time: string; name: string }

const COUNTRIES = [
  { code: '54', label: 'Argentina (+54)' },
  { code: '598', label: 'Uruguay (+598)' },
  { code: '56', label: 'Chile (+56)' },
  { code: '595', label: 'Paraguay (+595)' },
  { code: '591', label: 'Bolivia (+591)' },
  { code: '55', label: 'Brasil (+55)' },
  { code: '52', label: 'México (+52)' },
  { code: '57', label: 'Colombia (+57)' },
  { code: '51', label: 'Perú (+51)' },
  { code: '34', label: 'España (+34)' },
  { code: '1', label: 'EE.UU. (+1)' },
]
const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

// Colores del calendario (todo en verdes)
const VERDE = '#5f6740'
const VERDE_OSCURO = '#3e4429'

export function BookingCalendar({
  answers,
  utm,
  onViewed,
  onBooked,
}: {
  answers: Record<string, string | undefined>
  utm: Record<string, string>
  onViewed: () => void
  onBooked: (b: Booking) => void
}) {
  const reduce = useReducedMotion()
  const [days, setDays] = useState<DayAvailability[] | null>(null)
  const [error, setError] = useState(false)
  const [monthKey, setMonthKey] = useState<string | null>(null)
  const [pick, setPick] = useState<string | null>(null)
  const [slot, setSlot] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('54')
  const [phone, setPhone] = useState('')
  const [trap, setTrap] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const viewed = useRef(false)

  const load = () =>
    fetch('/api/curso/horarios', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        setDays(d.days || [])
        setError(!!d.error)
      })
      .catch(() => {
        setDays([])
        setError(true)
      })

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    if (days && !viewed.current) {
      viewed.current = true
      onViewed()
    }
  }, [days, onViewed])

  const months = useMemo(() => {
    const out: string[] = []
    ;(days || []).forEach((d) => {
      const k = d.date.slice(0, 7)
      if (!out.includes(k)) out.push(k)
    })
    return out
  }, [days])

  const activeMonth = monthKey && months.includes(monthKey) ? monthKey : months[0]
  const motionProps = reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.25 } }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!slot || busy) return
    setMsg('')
    let digits = phone.replace(/[^\d]/g, '').replace(/^0+/, '')
    if (country === '54' && !digits.startsWith('9')) digits = '9' + digits
    const whatsapp = country + digits
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || digits.length < 8) {
      setMsg('Revisá que el nombre, el mail y el WhatsApp estén completos.')
      return
    }
    setBusy(true)
    try {
      const res = await fetch('/api/curso/reservar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, whatsapp, slot, answers, utm, website: trap }),
      })
      if (res.status === 409) {
        setMsg(CONTENT.calendar.taken)
        setSlot(null)
        setPick(null)
        await load()
      } else if (!res.ok) {
        setMsg(CONTENT.calendar.error)
      } else {
        const d = await res.json()
        onBooked({ id: d.id, slot, day: d.day, time: d.time, name })
      }
    } catch {
      setMsg(CONTENT.calendar.error)
    } finally {
      setBusy(false)
    }
  }

  if (!days) {
    return (
      <p className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Cargando horarios…
      </p>
    )
  }

  const input =
    'w-full rounded-xl border border-border bg-white px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none'

  return (
    <div>
      <p className="mb-3 text-center text-xs text-muted-foreground">{BOOKING.tzLabel}</p>
      <AnimatePresence mode="wait" initial={false}>
        {!slot ? (
          <motion.div key="list" {...motionProps}>
            {days.length === 0 ? (
              <p className="mt-2 text-center text-sm text-muted-foreground">{CONTENT.calendar.noSlots}</p>
            ) : (
              <>
                {months.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {months.map((k) => {
                      const on = k === activeMonth
                      return (
                        <button
                          key={k}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setMonthKey(k)}
                          className="rounded-full border px-5 py-2 text-sm font-medium transition active:scale-95"
                          style={on ? { background: VERDE_OSCURO, borderColor: VERDE_OSCURO, color: '#fff' } : { background: '#fbf9f5', borderColor: VERDE, color: VERDE_OSCURO }}
                        >
                          {MONTHS[Number(k.slice(5, 7)) - 1]}
                        </button>
                      )
                    })}
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  {days
                    .filter((d) => d.date.startsWith(activeMonth || ''))
                    .map((d) => (
                      <div key={d.date} className="rounded-xl border border-border bg-[#fbf9f5] px-3 py-3">
                        <p className="mb-2 text-[15px] font-medium capitalize text-foreground">{formatDay(d.date)}</p>
                        <div className="flex flex-wrap gap-2">
                          {d.slots.map((s) => {
                            if (s.taken) {
                              return (
                                <span
                                  key={s.iso}
                                  aria-disabled
                                  className="cursor-not-allowed rounded-full border border-[#c9c6b8] bg-[#e2ddd2] px-4 py-2 text-[15px] text-[#7d7a6f] line-through"
                                >
                                  {s.label} · {CONTENT.calendar.reserved}
                                </span>
                              )
                            }
                            const on = pick === s.iso
                            return (
                              <button
                                key={s.iso}
                                type="button"
                                aria-pressed={on}
                                onClick={() => {
                                  setPick(s.iso)
                                  setMsg('')
                                }}
                                className="rounded-full border px-4 py-2 text-[15px] font-medium text-white transition active:scale-95"
                                style={
                                  on
                                    ? { background: VERDE_OSCURO, borderColor: VERDE_OSCURO, outline: '3px solid #b5bb94', outlineOffset: 2 }
                                    : { background: VERDE, borderColor: VERDE }
                                }
                              >
                                {s.label}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                </div>
                <div className="mt-4 flex flex-col items-center gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      if (!pick) {
                        setMsg(CONTENT.calendar.pickFirst)
                        return
                      }
                      setSlot(pick)
                    }}
                    className="w-full rounded-full px-6 py-3.5 text-base font-medium text-white transition active:scale-[0.98] sm:w-auto"
                    style={{ background: VERDE_OSCURO }}
                  >
                    {CONTENT.calendar.reserve}
                  </button>
                  <span aria-live="polite" className="text-sm" style={{ color: VERDE_OSCURO }}>
                    {pick && !msg ? `${formatDay(pick.slice(0, 10))} · ${pick.slice(11, 16)} hs` : msg}
                  </span>
                </div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.form key="form" {...motionProps} onSubmit={submit}>
            <button type="button" onClick={() => setSlot(null)} className="inline-flex items-center gap-1 text-sm text-muted-foreground">
              <ArrowLeft className="h-4 w-4" /> {CONTENT.back}
            </button>
            <h3 className="mt-1 text-center font-serif text-xl">{CONTENT.calendar.formTitle}</h3>
            <p className="mb-4 text-center text-sm capitalize text-muted-foreground">
              {formatDay(slot.slice(0, 10))} · {slot.slice(11, 16)} hs
            </p>
            <div className="flex flex-col gap-3">
              <input className={input} placeholder={CONTENT.calendar.name} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              <input className={input} type="email" inputMode="email" placeholder={CONTENT.calendar.email} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
              <div className="flex gap-2">
                <select className={`${input} !w-[42%] flex-none px-2`} value={country} onChange={(e) => setCountry(e.target.value)} aria-label="País">
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input className={input} type="tel" inputMode="tel" placeholder={CONTENT.calendar.whatsapp} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel-national" required />
              </div>
              <input aria-hidden tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />
              {msg && <p className="text-sm text-red-700">{msg}</p>}
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-medium text-white transition active:scale-[0.98] disabled:opacity-60"
                style={{ background: VERDE_OSCURO }}
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />} {CONTENT.calendar.submit}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
      {error && <p className="mt-3 text-center text-sm text-red-700">{CONTENT.calendar.error}</p>}
    </div>
  )
}
