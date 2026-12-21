'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarPlus, Check, Instagram, Package, PenLine, Play, Send, Video } from 'lucide-react'
import { CONTENT } from '@/lib/curso/aplicar-content'
import { buildIcs } from '@/lib/curso/ics'
import { trackCustom, trackStandard } from '@/lib/curso/pixel'

// El calendario se carga recién cuando hace falta
const BookingCalendar = dynamic(() => import('./booking-calendar').then((m) => m.BookingCalendar), {
  ssr: false,
  loading: () => <p className="py-10 text-center text-sm text-muted-foreground">Cargando horarios…</p>,
})

type Step = 'intro' | 'q0' | 'q1' | 'q2' | 'info' | 'q3' | 'final'
const STEPS: Step[] = ['intro', 'q0', 'q1', 'q2', 'info', 'q3', 'final']
const STORAGE_KEY = 'aplicar-state-v2'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign']

type Answers = Partial<Record<'a' | 'b' | 'c' | 'd', string>>
type Booking = { id: string; slot: string; day: string; time: string; name: string }

// Paleta luminosa
const CARD = '#fbf9f5'

function useTypewriter(text: string, enabled: boolean, speed = 38) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!enabled || reduce) {
      setN(text.length)
      return
    }
    setN(0)
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id)
          return v
        }
        return v + 1
      })
    }, speed)
    return () => clearInterval(id)
  }, [text, enabled, reduce, speed])
  return text.slice(0, n)
}

function Typewriter({ text, className }: { text: string; className?: string }) {
  const shown = useTypewriter(text, true)
  const done = shown.length >= text.length
  return (
    <h1 className={className} aria-label={text}>
      <span aria-hidden>
        {shown}
        {!done && <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-current align-middle">&nbsp;</span>}
      </span>
    </h1>
  )
}

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  return m ? m[1] : null
}

function Vsl({ url }: { url: string }) {
  const [playing, setPlaying] = useState(false)
  const yt = url ? youtubeId(url) : null
  if (!url) return null
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black/5 shadow-lg">
      {yt ? (
        playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${yt}?autoplay=1&playsinline=1&rel=0`}
            title="Taller de escritura creativa"
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              trackCustom('VideoPlay')
              setPlaying(true)
            }}
            aria-label="Reproducir video"
            className="group absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-black/10" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#5f6740] shadow-lg transition group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-[#f2ede6] text-[#f2ede6]" />
            </span>
          </button>
        )
      ) : (
        <video src={url} className="h-full w-full object-cover" controls playsInline preload="metadata" />
      )}
    </div>
  )
}

const btnMain =
  'inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground shadow-sm transition active:scale-[0.97] hover:-translate-y-0.5 sm:w-auto'

const ICONS = { pencil: PenLine, package: Package, video: Video, telegram: Send } as const

function InfoScreen({ onNext }: { onNext: () => void }) {
  const I = CONTENT.info
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.25em] text-[var(--musgo)]">{I.eyebrow}</p>
      <h2 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">{I.title}</h2>
      <p className="mt-3 text-base leading-relaxed text-foreground/85">{I.text}</p>

      <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[var(--musgo)]">{I.routeTitle}</p>
      <p className="mt-1 text-[15px] text-foreground/85">{I.routeNote}</p>
      <div className="mt-3 flex flex-col gap-2">
        {I.weeks.map((w) => (
          <div key={w.name} className="flex gap-3 rounded-2xl border border-border p-4" style={{ background: CARD }}>
            <div className="min-w-[88px]">
              <p className="text-xs text-muted-foreground">{w.when}</p>
              <p className="font-serif text-lg text-primary">{w.name}</p>
            </div>
            <p className="text-[15px] leading-snug text-foreground/90">{w.text}</p>
          </div>
        ))}
        <div className="flex gap-3 rounded-2xl bg-[var(--musgo)] p-4 text-[var(--crema)]">
          <div className="min-w-[88px]">
            <p className="text-xs text-[var(--crema)]/75">{I.extraWeek.when}</p>
            <p className="font-serif text-lg">{I.extraWeek.name}</p>
          </div>
          <p className="text-[15px] leading-snug text-[var(--crema)]/95">{I.extraWeek.text}</p>
        </div>
      </div>

      <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[var(--musgo)]">{I.includesTitle}</p>
      <div className="mt-2">
        {I.includes.map((r) => {
          const Icon = ICONS[r.icon as keyof typeof ICONS] || PenLine
          return (
            <div key={r.title} className="flex gap-3 border-t border-border py-3">
              <Icon className="mt-0.5 h-5 w-5 flex-none text-primary" aria-hidden />
              <div>
                <p className="text-base font-medium">{r.title}</p>
                <p className="mt-0.5 text-[15px] leading-snug text-foreground/80">{r.text}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-[var(--musgo)] p-5 text-[var(--crema)]">
        <h3 className="font-serif text-xl leading-snug">{I.takeawayTitle}</h3>
        <p className="mb-2 text-[var(--crema)]/85">{I.takeawaySub}</p>
        {I.takeaways.map((t) => (
          <div key={t} className="flex items-start gap-2.5 py-1 text-[15px] leading-snug">
            <Check className="mt-0.5 h-[18px] w-[18px] flex-none" aria-hidden />
            <span>{t}</span>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button type="button" className={btnMain} onClick={onNext}>
          {I.button} <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export function AplicarFlow({
  vslUrl,
  info,
  infoConfirmed,
}: {
  vslUrl: string
  info: ReactNode
  infoConfirmed: ReactNode
}) {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [step, setStep] = useState<Step>('intro')
  const [answers, setAnswers] = useState<Answers>({})
  const [booking, setBooking] = useState<Booking | null>(null)
  const [utm, setUtm] = useState<Record<string, string>>({})
  const [picked, setPicked] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const [trap, setTrap] = useState('')
  const viewedInfo = useRef(false)

  // Recuperar lo que había (si recarga) y guardar los UTM de los anuncios
  useEffect(() => {
    let saved: { step?: Step; answers?: Answers; booking?: Booking | null; utm?: Record<string, string> } = {}
    try {
      saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}')
    } catch {}
    const params = new URLSearchParams(window.location.search)
    const fromUrl: Record<string, string> = {}
    UTM_KEYS.forEach((k) => {
      const v = params.get(k)
      if (v) fromUrl[k] = v.slice(0, 60)
    })
    setUtm({ ...(saved.utm || {}), ...fromUrl })
    if (saved.answers) setAnswers(saved.answers)
    if (saved.booking) setBooking(saved.booking)
    if (saved.step && STEPS.includes(saved.step)) setStep(saved.step)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, answers, booking, utm }))
    } catch {}
  }, [ready, step, answers, booking, utm])

  // ViewContent: una sola vez, cuando ve la información del taller
  useEffect(() => {
    if (step === 'info' && !viewedInfo.current) {
      viewedInfo.current = true
      trackStandard('ViewContent')
    }
  }, [step])

  const dChoice = CONTENT.questions[3].options.find((o) => typeof o !== 'string' && o.label === answers.d)
  const qualified = !!dChoice && typeof dChoice !== 'string' && dChoice.qualifies

  const saveQuiz = useCallback(
    (a: Answers) => {
      const sig = JSON.stringify(a)
      try {
        if (sessionStorage.getItem('aplicar-saved') === sig) return
        sessionStorage.setItem('aplicar-saved', sig)
      } catch {}
      fetch('/api/curso/cuestionario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: a, utm, website: trap }),
      }).catch(() => null)
    },
    [utm, trap],
  )

  const go = (s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const answer = (i: number, label: string) => {
    const key = CONTENT.questions[i].key as 'a' | 'b' | 'c' | 'd'
    const next = { ...answers, [key]: label }
    setPicked(label)
    setAnswers(next)
    trackCustom(`QuizStep${i + 1}`)
    setTimeout(() => {
      setPicked(null)
      if (i < 2) go(`q${i + 1}` as Step)
      else if (i === 2) go('info')
      else {
        trackCustom('QuizComplete')
        saveQuiz(next)
        go('final')
      }
    }, reduce ? 0 : 220)
  }

  const back = () => {
    const i = STEPS.indexOf(step)
    if (i > 0) go(STEPS[i - 1])
  }

  const sendNextEdition = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return
    setEmailSent(true)
    fetch('/api/curso/cuestionario', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'proxima', email, answers, utm, website: trap }),
    }).catch(() => null)
  }

  const downloadIcs = () => {
    if (!booking) return
    const blob = new Blob([buildIcs(booking.slot, booking.id)], { type: 'text/calendar' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'llamada-con-camila.ics'
    a.click()
  }

  if (!ready) return <div className="min-h-[100svh] bg-background" />

  const idx = booking ? STEPS.length - 1 : STEPS.indexOf(step)
  const progress = idx / (STEPS.length - 1)
  const showInfo = (step === 'final' && qualified) || !!booking

  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
        transition: { duration: 0.3 },
      }

  const qIndex = step.startsWith('q') ? Number(step[1]) : -1

  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col bg-background text-foreground">
        {/* Barra de progreso */}
        <div className="h-1 w-full bg-primary/15" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-primary transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="flex h-12 items-center px-4">
          {!booking && step !== 'intro' && (
            <button type="button" onClick={back} className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-sm text-muted-foreground transition hover:text-foreground active:scale-95">
              <ArrowLeft className="h-4 w-4" /> {CONTENT.back}
            </button>
          )}
        </div>

        {/* trampa anti-bot, invisible */}
        <input aria-hidden tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />

        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 pb-12">
          <AnimatePresence mode="wait" initial={false}>
            {booking ? (
              <motion.div key="confirmed" {...motionProps} id="reservar" className="scroll-mt-4 rounded-3xl border border-border p-6 text-center shadow-sm sm:p-8" style={{ background: CARD }}>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-7 w-7" />
                </span>
                <h2 className="mt-4 font-serif text-2xl sm:text-3xl">{CONTENT.confirmed.title}</h2>
                <p className="mt-3 text-lg capitalize">{booking.day}</p>
                <p className="font-serif text-3xl text-primary">{booking.time} hs</p>
                <p className="text-xs text-muted-foreground">Horario de Argentina (GMT-3)</p>
                <p className="mt-4 text-sm text-muted-foreground sm:text-base">{CONTENT.confirmed.text}</p>
                <p className="mt-1 text-sm text-muted-foreground">{CONTENT.confirmed.mailNote}</p>
                <button type="button" onClick={downloadIcs} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground transition active:scale-95">
                  <CalendarPlus className="h-5 w-5" /> {CONTENT.confirmed.addToCalendar}
                </button>
              </motion.div>
            ) : step === 'intro' ? (
              <motion.div key="intro" {...motionProps} className="text-center">
                <Image src="/logo-camila.png" alt="Camila Maraio" width={294} height={414} className="mx-auto mb-6 h-auto w-14" priority />
                <Typewriter text={CONTENT.intro.title} className="min-h-[5.5rem] font-serif text-[2rem] leading-[1.15] sm:min-h-[7rem] sm:text-5xl" />
                <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground sm:text-base">{CONTENT.intro.subtitle}</p>
                {vslUrl && (
                  <div className="mt-7">
                    <Vsl url={vslUrl} />
                  </div>
                )}
                <button
                  type="button"
                  className={`${btnMain} mt-8`}
                  onClick={() => {
                    trackCustom('QuizStart')
                    go('q0')
                  }}
                >
                  {CONTENT.intro.button} <ArrowRight className="h-5 w-5" />
                </button>
              </motion.div>
            ) : step === 'info' ? (
              <motion.div key="info" {...motionProps}>
                <InfoScreen onNext={() => go('q3')} />
              </motion.div>
            ) : qIndex >= 0 ? (
              <motion.div key={step} {...motionProps}>
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--musgo)]">Pregunta {qIndex + 1} de 4</p>
                <h2 className="mt-2 font-serif text-2xl leading-tight sm:text-4xl">{CONTENT.questions[qIndex].title}</h2>
                <div className="mt-6 flex flex-col gap-3">
                  {CONTENT.questions[qIndex].options.map((o) => {
                    const label = typeof o === 'string' ? o : o.label
                    const active = picked === label || (!picked && answers[CONTENT.questions[qIndex].key as 'a'] === label)
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => answer(qIndex, label)}
                        className={`rounded-2xl border px-5 py-4 text-left text-base transition active:scale-[0.98] sm:text-lg ${
                          active ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground hover:border-primary/60'
                        }`}
                        style={active ? undefined : { background: CARD }}
                      >
                        {label}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            ) : qualified ? (
              <motion.div key="final-ok" {...motionProps}>
                <h2 className="text-center font-serif text-2xl leading-tight sm:text-4xl">{CONTENT.qualified.title}</h2>
                <p className="mx-auto mt-3 max-w-md text-center text-sm text-foreground/80 sm:text-base">{CONTENT.qualified.text}</p>
                <div id="reservar" className="mt-6 scroll-mt-4 rounded-3xl border border-border bg-background p-4 shadow-sm sm:p-6">
                  <BookingCalendar
                    answers={answers}
                    utm={utm}
                    onViewed={() => trackCustom('ViewCalendar')}
                    onBooked={(b) => {
                      trackStandard('Lead')
                      setBooking(b)
                      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
                    }}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div key="final-no" {...motionProps} className="text-center">
                <h2 className="font-serif text-2xl sm:text-3xl">{CONTENT.notQualified.title}</h2>
                {CONTENT.notQualified.text.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed text-foreground/90 sm:text-xl">
                    {p}
                  </p>
                ))}
                <a href={CONTENT.notQualified.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${btnMain} mt-7`}>
                  <Instagram className="h-5 w-5" /> {CONTENT.notQualified.instagramLabel}
                </a>
                <div className="mt-8 text-left">
                  {emailSent ? (
                    <p className="text-center text-sm text-primary">{CONTENT.notQualified.emailThanks}</p>
                  ) : (
                    <>
                      <label htmlFor="next-email" className="text-sm text-muted-foreground">
                        {CONTENT.notQualified.emailLabel}
                      </label>
                      <div className="mt-2 flex gap-2">
                        <input
                          id="next-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="min-w-0 flex-1 rounded-full border border-border px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                          style={{ background: CARD }}
                          placeholder="tu@mail.com"
                        />
                        <button type="button" onClick={sendNextEdition} className="rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition active:scale-95">
                          {CONTENT.notQualified.emailButton}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Todo sobre el taller: solo para quien llegó al calendario o ya reservó */}
      {showInfo && <div>{booking ? infoConfirmed : info}</div>}
    </>
  )
}
