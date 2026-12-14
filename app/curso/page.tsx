import type { Metadata } from 'next'
import type { CSSProperties, ReactNode } from 'react'
import Image from 'next/image'
import { getSiteSettings } from '@/lib/cms'
import { MeetForm } from '@/components/curso/meet-form'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Compass,
  Map,
  MessageCircle,
  Share2,
  Video,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Taller de escritura creativa | Camila Maraio',
  description:
    'Taller online de 3 meses. Hacé de la escritura un hábito, conocete escribiendo y armá tu proyecto literario. Febrero 2027. Cupos limitados.',
  openGraph: {
    title: 'Taller de escritura creativa | Camila Maraio',
    description:
      'Escribí todos los días, conocete escribiendo y salí con tu proyecto literario armado. Online · Febrero 2027 · Cupos limitados.',
    images: [{ url: '/images/kit-taller.jpg', width: 1280, height: 960 }],
  },
}

/* ------------------------------------------------------------------ */
/* Cosas que podés cambiar vos                                         */
/* ------------------------------------------------------------------ */

const WHATSAPP_INFO_URL =
  'https://wa.me/5491162752386?text=Hola%20Cami%2C%20quiero%20info%20del%20taller%20de%20escritura%20creativa'

// Los botones "Reservá tu meet" llevan al formulario que está más abajo en la página.
const meetHref = '#meet'

/* ------------------------------------------------------------------ */
/* Paleta del taller (sale de los cuadernos). Solo afecta a esta página */
/* ------------------------------------------------------------------ */

const palette = {
  '--background': '#f2ede6',
  '--foreground': '#232b38',
  '--card': '#e8e6d9',
  '--card-foreground': '#232b38',
  '--primary': '#5f6740',
  '--primary-foreground': '#f2ede6',
  '--muted-foreground': '#566052',
  '--border': '#d2d0c0',
  '--musgo': '#5f6350',
  '--musgo-claro': '#8a8b73',
  '--crema': '#f2ede6',
} as CSSProperties

/* ------------------------------------------------------------------ */
/* Textos                                                              */
/* ------------------------------------------------------------------ */

const stats = [
  { n: '60', label: 'actividades' },
  { n: '12', label: 'semanas' },
  { n: '+10.000', label: 'palabras en la compu (objetivo)' },
  { n: '1', label: 'meet por semana' },
]

const comesWith = [
  'Ganas de escribir, pero sin una rutina',
  'Ideas sueltas que no sabés cómo ordenar',
  'Dudas sobre cómo se arma una obra',
]

const leavesWith = [
  'El hábito de escribir todos los días',
  'Más conocimiento de vos, escribiendo',
  'Tu obra planificada: ideas, personajes y estructura',
  'Más de 10.000 palabras escritas en la computadora',
]

const pillars = [
  {
    Icon: CalendarCheck,
    title: 'El hábito de escribir',
    text: 'Cinco ejercicios por semana, sesenta en total, hasta que escribir deje de ser un esfuerzo y pase a ser parte de tu rutina.',
  },
  {
    Icon: Compass,
    title: 'Conocerte escribiendo',
    text: 'Ejercicios de personalidad, memoria, observación e imaginación para descubrir cómo ves el mundo y sobre qué querés escribir.',
  },
  {
    Icon: Map,
    title: 'Tu obra, planificada',
    text: 'Idea central, personajes, estructura y un plan con tus horarios y rituales para seguir escribiendo cuando termine el taller.',
  },
]

const months = [
  {
    n: '1',
    title: 'Descubrir',
    weeks: 'Semanas 1 a 4',
    text: 'Un mes para conocerte a través de la escritura. Cada semana trabajás una parte de vos: es la materia prima de todo lo que después vas a escribir.',
    chips: ['Personalidad', 'Observación', 'Memoria', 'Imaginación'],
    bg: 'bg-[#e8e6d9]',
  },
  {
    n: '2',
    title: 'Explorar',
    weeks: 'Semanas 5 a 8',
    text: 'A partir de lo que descubriste, empezás a armar la estructura de tu obra: cómo empieza, cómo termina y quiénes la habitan.',
    chips: ['Idea central', 'Principio y final', 'Personajes y escenario', 'Mapa de tu obra'],
    bg: 'bg-[#d6d7c3]',
  },
  {
    n: '3',
    title: 'Escribir',
    weeks: 'Semanas 9 a 12',
    text: 'Ahora sí, a trabajar en tu obra. Organizás tus horarios y rituales, escribís con constancia y cerrás con una proyección: cuánto escribiste, cuánto falta y cuándo la terminás.',
    chips: ['Horarios y rituales', 'Escribir tu obra', 'Tu proyección'],
    bg: 'bg-[#bfc2a6]',
  },
]

const weekDays = [
  { d: '1', text: 'Actividad' },
  { d: '2', text: 'Actividad' },
  { d: '3', text: 'Actividad' },
  { d: '4', text: 'Actividad' },
  { d: '5', text: 'A la compu' },
]

const kitItems = [
  { title: 'Diario', text: 'Donde escribís a mano cada ejercicio.' },
  { title: 'Guía', text: 'Las 60 actividades, con la información para hacerlas.' },
  { title: 'Lapicera y utensilios', text: 'Todo lo necesario para empezar. El kit entero está pensado para el taller.' },
]

const together = [
  {
    Icon: Video,
    title: 'Meets',
    text: 'Cada semana te explico las actividades en un meet: son 4 por mes.',
  },
  {
    Icon: MessageCircle,
    title: 'Uno a uno',
    text: 'Resolvés tus dudas y charlás conmigo directo por Telegram.',
  },
  {
    Icon: BookOpen,
    title: 'Lecturas',
    text: 'Leés y comentás los textos de los demás participantes.',
  },
  {
    Icon: Share2,
    title: 'Tus textos, visibles',
    text: 'Publico tus textos en mis redes, con autorización de cada autor.',
  },
]

const steps = [
  { n: '1', title: 'Dejá tus datos', text: 'Tu nombre y tu WhatsApp, nada más.' },
  { n: '2', title: 'Te escribo yo', text: 'Te confirmo por WhatsApp el día y la hora del meet.' },
  { n: '3', title: 'Charlamos', text: 'Te cuento cómo es el taller y, si te suma, reservás tu cupo.' },
]

/* ------------------------------------------------------------------ */
/* Piezas chicas                                                       */
/* ------------------------------------------------------------------ */

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  )
}

/** Las cuatro esquinas finas que tienen las tapas de los cuadernos. */
function Corners({ className = 'border-white/60', inset = 'left-4 top-4' }: { className?: string; inset?: string }) {
  const size = 'absolute h-7 w-7 sm:h-9 sm:w-9 pointer-events-none'
  return (
    <>
      <span aria-hidden className={`${size} ${className} left-3 top-3 rounded-tl-xl border-l border-t sm:left-4 sm:top-4`} />
      <span aria-hidden className={`${size} ${className} right-3 top-3 rounded-tr-xl border-r border-t sm:right-4 sm:top-4`} />
      <span aria-hidden className={`${size} ${className} bottom-3 left-3 rounded-bl-xl border-b border-l sm:bottom-4 sm:left-4`} />
      <span aria-hidden className={`${size} ${className} bottom-3 right-3 rounded-br-xl border-b border-r sm:bottom-4 sm:right-4`} />
    </>
  )
}

function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`px-5 py-14 sm:py-20 ${className}`}>{children}</section>
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs uppercase tracking-[0.25em] ${light ? 'text-[var(--crema)]/75' : 'text-[var(--musgo-claro)]'}`}>
      {children}
    </p>
  )
}

function MeetButton({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <a
      href={meetHref}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium transition hover:-translate-y-0.5 ${
        onDark ? 'bg-[var(--crema)] text-[#3b4229]' : 'bg-primary text-primary-foreground'
      } ${className}`}
    >
      <CalendarCheck className="h-5 w-5" />
      Reservá tu meet
      <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  )
}

function WhatsAppButton({ onDark = false, className = '' }: { onDark?: boolean; className?: string }) {
  return (
    <a
      href={WHATSAPP_INFO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-base transition hover:-translate-y-0.5 ${
        onDark ? 'border-[var(--crema)]/60 text-[var(--crema)]' : 'border-primary/50 text-primary'
      } ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      Escribime por WhatsApp
    </a>
  )
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default async function CursoPage() {
  // La foto y el video del kit se cambian desde el panel de admin (Taller).
  let settings: Record<string, string> = {}
  try {
    settings = await getSiteSettings()
  } catch {
    settings = {}
  }
  const kitImage = settings['curso_kit_image'] || '/images/kit-taller.jpg'
  const kitVideo = settings['curso_kit_video'] || ''

  return (
    <main style={palette} className="min-h-screen bg-background pb-24 text-foreground md:pb-0">
      {/* ---------------- Portada ---------------- */}
      <header className="relative overflow-hidden bg-[var(--musgo)] px-5 pb-16 pt-14 text-center text-[var(--crema)] sm:pb-24 sm:pt-20">
        <Corners className="border-white/40" />
        <div className="mx-auto max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Image
            src="/logo-camila-crema.png"
            alt="Camila Maraio"
            width={294}
            height={414}
            className="mx-auto mb-8 h-auto w-20 sm:w-24"
            priority
          />
          <Eyebrow light>Taller de escritura creativa</Eyebrow>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] sm:text-6xl">
            Escribí todos los días y conocete escribiendo
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--crema)]/85">
            Un taller online de tres meses para hacer de la escritura un hábito, encontrar las temáticas que te
            representan y salir con tu proyecto literario armado.
          </p>
          <p className="mt-6 inline-block rounded-full border border-[var(--crema)]/40 px-5 py-2 text-sm">
            Online · Febrero 2027 · 3 meses · <strong className="font-medium">Cupos limitados</strong>
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MeetButton onDark className="w-full sm:w-auto" />
            <WhatsAppButton onDark className="w-full sm:w-auto" />
          </div>
        </div>
      </header>

      {/* ---------------- Números ---------------- */}
      <div className="border-b border-border bg-card">
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-y-6 px-5 py-8 text-center sm:grid-cols-4">
          {stats.map(({ n, label }) => (
            <div key={label}>
              <dt className="font-serif text-3xl text-primary sm:text-4xl">{n}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---------------- De A a B ---------------- */}
      <Section>
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Eyebrow>El recorrido</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Con qué llegás y con qué te vas</h2>
          </div>

          <div className="mt-10 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--musgo-claro)]">Llegás con</p>
              <ul className="mt-4 flex flex-col gap-3">
                {comesWith.map((t) => (
                  <li key={t} className="flex gap-3 text-muted-foreground">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--musgo-claro)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid place-items-center text-primary" aria-hidden>
              <ArrowRight className="hidden h-8 w-8 md:block" />
              <ArrowDown className="h-8 w-8 md:hidden" />
            </div>

            <div className="relative rounded-2xl bg-[var(--musgo)] p-6 text-[var(--crema)]">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--crema)]/70">Te vas con</p>
              <ul className="mt-4 flex flex-col gap-3">
                {leavesWith.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--crema)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------- Tres pilares ---------------- */}
      <Section className="bg-card">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>Lo que vas a trabajar</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Tres cosas que cambian cómo escribís</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {pillars.map(({ Icon, title, text }, i) => (
              <div key={title} className="rounded-2xl border border-border bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--musgo)] text-[var(--crema)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-3xl text-[var(--musgo-claro)]/60">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl">{title}</h3>
                <p lang="es" className="mt-2 text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------- Camino de 3 meses ---------------- */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>Cómo son los 3 meses</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Un paso por mes</h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-5">
            {months.map(({ n, title, weeks, text, chips, bg }) => (
              <li key={n} className={`relative rounded-2xl border border-border ${bg} p-6 pt-9`}>
                <span className="absolute -top-5 left-6 grid h-10 w-10 place-items-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
                  {n}
                </span>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{weeks}</p>
                <h3 className="mt-1 font-serif text-2xl">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li key={c} className="rounded-full border border-primary/30 bg-background/60 px-3 py-1 text-sm">
                      {c}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-xl text-center italic text-muted-foreground">
            No se trata de terminar una obra en tres meses. Se trata de escribir todos los días, encontrar sobre qué
            querés escribir y salir con el camino armado.
          </p>
        </div>
      </Section>

      {/* ---------------- Cómo es cada semana ---------------- */}
      <Section className="bg-card">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Eyebrow>Cómo es cada semana</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Un ritmo simple para sostener el hábito</h2>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-background p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-[var(--musgo)] text-[var(--crema)]">
                <Video className="h-5 w-5" />
              </span>
              <p className="text-muted-foreground">
                <strong className="font-medium text-foreground">Un meet semanal</strong> para explicarte las actividades de la semana.
              </p>
            </div>

            <ol className="mt-6 grid grid-cols-5 gap-2 sm:gap-3">
              {weekDays.map(({ d, text }) => (
                <li
                  key={d}
                  className={`rounded-xl border p-3 text-center ${
                    d === '5'
                      ? 'border-transparent bg-[var(--musgo)] text-[var(--crema)]'
                      : 'border-border bg-card'
                  }`}
                >
                  <p className="text-xs uppercase tracking-wider opacity-70">Día</p>
                  <p className="font-serif text-2xl">{d}</p>
                  <p className="mt-1 text-xs sm:text-sm">{text}</p>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-center text-muted-foreground">
              Cinco actividades por semana, sesenta en total. Las hacés a mano en tu Diario y el día cinco pasás lo
              trabajado a la computadora.{' '}
              <strong className="font-medium text-foreground">
                Desde la primera semana ya escribís tus textos en la compu
              </strong>
              : así vas juntando material para tu obra desde el principio y llegás a más de 10.000 palabras.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------- El kit ---------------- */}
      <Section className="bg-[var(--musgo)] text-[var(--crema)]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow light>Te llega a tu casa</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Un kit hecho para el taller</h2>
          </div>

          <div className={`mt-10 grid gap-4 ${kitVideo ? 'md:grid-cols-2' : 'mx-auto max-w-3xl'}`}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={kitImage}
                alt="El kit del taller: Diario, Guía y lapicera"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {!!kitVideo && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black/20">
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={kitImage}
                  aria-label="Camila abriendo el kit del taller"
                >
                  <source src={kitVideo} />
                </video>
              </div>
            )}
          </div>

          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {kitItems.map(({ title, text }) => (
              <li key={title} className="relative rounded-2xl border border-[var(--crema)]/25 p-6">
                <h3 className="font-serif text-xl">{title}</h3>
                <p className="mt-2 text-[var(--crema)]/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------- Acompañamiento ---------------- */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <Eyebrow>Un taller personalizado</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">No escribís solo</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {together.map(({ Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-lg bg-background text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-medium">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------- Cómo anotarte ---------------- */}
      <Section className="bg-card">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <Eyebrow>Cómo anotarte</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Empezás con un meet</h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(({ n, title, text }) => (
              <li key={n} className="rounded-2xl border border-border bg-background p-6 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
                  {n}
                </span>
                <h3 className="mt-4 font-serif text-xl">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>

          <div id="meet" className="mx-auto mt-14 max-w-xl scroll-mt-8">
            <div className="text-center">
              <h3 className="font-serif text-2xl sm:text-3xl">Reservá tu meet</h3>
              <p className="mt-2 text-muted-foreground">
                Dejame tu nombre y tu WhatsApp, y yo te confirmo por ahí el día y la hora.
              </p>
            </div>
            <div className="mt-6">
              <MeetForm />
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------- Cierre ---------------- */}
      <section className="relative overflow-hidden bg-[var(--musgo)] px-5 py-16 text-center text-[var(--crema)] sm:py-24">
        <Corners className="border-white/40" />
        <div className="mx-auto max-w-xl">
          <h2 className="font-serif text-3xl sm:text-4xl">Los cupos son limitados</h2>
          <p className="mt-4 text-lg text-[var(--crema)]/85">
            Reservá un meet conmigo y te cuento todo el taller.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MeetButton onDark className="w-full sm:w-auto" />
            <WhatsAppButton onDark className="w-full sm:w-auto" />
          </div>
          <a href="/links" className="mt-10 inline-block text-sm text-[var(--crema)]/70 hover:text-[var(--crema)]">
            ← Volver a los links
          </a>
        </div>
      </section>

      {/* ---------------- Botón fijo en el celular ---------------- */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--crema)]/20 bg-[var(--musgo)]/95 px-5 py-3 backdrop-blur md:hidden">
        <MeetButton onDark className="w-full py-3" />
      </div>
    </main>
  )
}
