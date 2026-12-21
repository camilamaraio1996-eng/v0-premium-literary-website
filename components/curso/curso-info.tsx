import type { CSSProperties, ReactNode } from 'react'
import { PhotoCarousel, type CarouselSlide } from '@/components/curso/photo-carousel'
import { ScrollToButton } from '@/components/curso/aplicar/scroll-to-button'
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Compass,
  Map,
  MessageCircle,
  Share2,
  Video,
} from 'lucide-react'

/*
 * "Todo sobre el taller": las mismas secciones que /curso, para /curso/aplicar.
 * OJO: es una copia de las secciones de app/curso/page.tsx (esa página no se tocó).
 * Si cambiás un texto en /curso, cambialo también acá (o pasamos /curso a usar este componente).
 */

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

const stats = [
  { n: '60', short: 'actividades', long: 'actividades' },
  { n: '12', short: 'semanas', long: 'semanas' },
  { n: '+10.000', short: 'palabras en compu', long: 'palabras en la compu (objetivo)' },
  { n: '1', short: 'meet semanal', long: 'meet por semana' },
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
  { title: 'Lapicera y utensilios', text: 'Todo lo necesario para empezar.' },
]

const together = [
  { Icon: Video, title: 'Meets', text: 'Un meet por semana para explicarte las actividades.' },
  { Icon: MessageCircle, title: 'Uno a uno', text: 'Tus dudas conmigo, directo por Telegram.' },
  { Icon: BookOpen, title: 'Lecturas', text: 'Leés y comentás los textos de los demás.' },
  { Icon: Share2, title: 'Tus textos, visibles', text: 'Los publico en mis redes, con tu autorización.' },
]

function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`px-5 py-10 sm:py-20 ${className}`}>{children}</section>
}

function Heading({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="text-center">
      <p className={`text-[11px] uppercase tracking-[0.25em] sm:text-xs ${light ? 'text-[var(--crema)]/75' : 'text-[var(--musgo-claro)]'}`}>
        {eyebrow}
      </p>
      <h2 className="mt-2 font-serif text-2xl leading-tight sm:mt-3 sm:text-4xl">{title}</h2>
    </div>
  )
}

/** En el celular las tarjetas se deslizan hacia el costado; en la compu quedan en grilla. */
function Swipe({ children, cols = 'md:grid-cols-3' }: { children: ReactNode; cols?: string }) {
  return (
    <>
      <div
        className={`-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-10 md:grid md:gap-4 md:overflow-visible md:px-0 md:pb-0 ${cols}`}
      >
        {children}
      </div>
      <p className="mt-1 flex items-center justify-center gap-1 text-xs text-muted-foreground md:hidden" aria-hidden>
        Deslizá <ArrowRight className="h-3.5 w-3.5" />
      </p>
    </>
  )
}

export function CursoInfo({
  kitImage,
  kitVideo,
  showReserve = true,
}: {
  kitImage: string
  kitVideo: string
  /** Si es false (ya reservó) no se muestra el botón para volver al calendario. */
  showReserve?: boolean
}) {
  // Fotos que se deslizan: 1) los cuadernos (se cambia desde el panel Taller), 2) el cuaderno abierto, 3) el índice, 4) el video (si lo cargás).
  const slides: CarouselSlide[] = [
    { type: 'image', src: kitImage, alt: 'La Guía y el Diario del taller', width: 1, height: 1 },
    {
      type: 'image',
      src: '/images/taller-2-cuaderno-abierto.jpg',
      alt: 'La Guía abierta en la página de bienvenida',
      width: 1,
      height: 1,
    },
    {
      type: 'image',
      src: '/images/taller-3-indice.jpg',
      alt: 'El índice de la Guía: las 12 semanas del taller y los cuadros',
      width: 1050,
      height: 1500,
    },
    ...(kitVideo
      ? [
          {
            type: 'video',
            src: kitVideo,
            alt: 'Camila mostrando el kit del taller',
            width: 4,
            height: 5,
            poster: kitImage,
          } as CarouselSlide,
        ]
      : []),
  ]

  return (
    <div style={palette} className="bg-background text-foreground">
      <div className="px-5 pt-10 text-center sm:pt-16">
        <p className="mx-auto max-w-md font-serif text-xl text-primary sm:text-2xl">
          Si querés, mirá todo con calma antes de nuestra llamada.
        </p>
        <ArrowDown className="mx-auto mt-3 h-5 w-5 text-[var(--musgo-claro)]" aria-hidden />
      </div>

      {/* ---------------- Números ---------------- */}
      <div className="border-b border-border bg-card">
        <dl className="mx-auto grid max-w-4xl grid-cols-4 gap-2 px-3 py-4 text-center sm:px-5 sm:py-8">
          {stats.map(({ n, short, long }) => (
            <div key={short}>
              <dt className="font-serif text-xl text-primary sm:text-4xl">{n}</dt>
              <dd className="mt-0.5 text-[11px] leading-tight text-muted-foreground sm:mt-1 sm:text-sm">
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{long}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---------------- De A a B ---------------- */}
      <Section>
        <div className="mx-auto max-w-4xl">
          <Heading eyebrow="El recorrido" title="Con qué llegás y con qué te vas" />

          <div className="mt-6 grid items-stretch gap-2 sm:mt-10 sm:gap-4 md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--musgo-claro)]">Llegás con</p>
              <ul className="mt-2 flex flex-col gap-1.5 text-sm sm:mt-4 sm:gap-3 sm:text-base">
                {comesWith.map((t) => (
                  <li key={t} className="flex gap-2.5 text-muted-foreground">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--musgo-claro)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid place-items-center text-primary" aria-hidden>
              <ArrowRight className="hidden h-8 w-8 md:block" />
              <ArrowDown className="h-6 w-6 md:hidden" />
            </div>

            <div className="rounded-2xl bg-[var(--musgo)] p-4 text-[var(--crema)] sm:p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--crema)]/70">Te vas con</p>
              <ul className="mt-2 flex flex-col gap-1.5 text-sm sm:mt-4 sm:gap-3 sm:text-base">
                {leavesWith.map((t) => (
                  <li key={t} className="flex gap-2.5">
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
          <Heading eyebrow="Lo que vas a trabajar" title="Tres cosas que cambian cómo escribís" />
          <Swipe>
            {pillars.map(({ Icon, title, text }, i) => (
              <div
                key={title}
                className="w-[78%] flex-none snap-center rounded-2xl border border-border bg-background p-5 md:w-auto md:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--musgo)] text-[var(--crema)] sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-2xl text-[var(--musgo-claro)]/60 sm:text-3xl">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-serif text-lg sm:text-xl">{title}</h3>
                <p lang="es" className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </Swipe>
        </div>
      </Section>

      {/* ---------------- Camino de 3 meses ---------------- */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <Heading eyebrow="Cómo son los 3 meses" title="Un paso por mes" />
          <Swipe>
            {months.map(({ n, title, weeks, text, chips, bg }) => (
              <div
                key={n}
                className={`w-[85%] flex-none snap-center rounded-2xl border border-border ${bg} p-5 md:w-auto md:p-6`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-primary font-serif text-base text-primary-foreground">
                    {n}
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{weeks}</p>
                    <h3 className="font-serif text-xl leading-tight sm:text-2xl">{title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground sm:text-base">{text}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {chips.map((c) => (
                    <li key={c} className="rounded-full border border-primary/30 bg-background/60 px-2.5 py-0.5 text-xs sm:px-3 sm:py-1 sm:text-sm">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Swipe>
          <p className="mx-auto mt-5 max-w-xl text-center text-sm italic text-muted-foreground sm:mt-10 sm:text-base">
            No se trata de terminar una obra en tres meses. Se trata de escribir todos los días, encontrar sobre qué
            querés escribir y salir con el camino armado.
          </p>
        </div>
      </Section>

      {/* ---------------- Cómo es cada semana ---------------- */}
      <Section className="bg-card">
        <div className="mx-auto max-w-4xl">
          <Heading eyebrow="Cómo es cada semana" title="Un ritmo simple para sostener el hábito" />

          <div className="mt-6 rounded-2xl border border-border bg-background p-4 sm:mt-10 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[var(--musgo)] text-[var(--crema)] sm:h-10 sm:w-10">
                <Video className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <p className="text-sm text-muted-foreground sm:text-base">
                <strong className="font-medium text-foreground">Un meet semanal</strong> para explicarte las
                actividades de la semana.
              </p>
            </div>

            <ol className="mt-4 grid grid-cols-5 gap-1.5 sm:mt-6 sm:gap-3">
              {weekDays.map(({ d, text }) => (
                <li
                  key={d}
                  className={`rounded-xl border p-2 text-center sm:p-3 ${
                    d === '5' ? 'border-transparent bg-[var(--musgo)] text-[var(--crema)]' : 'border-border bg-card'
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-wider opacity-70 sm:text-xs">Día</p>
                  <p className="font-serif text-xl sm:text-2xl">{d}</p>
                  <p className="mt-0.5 text-[11px] leading-tight sm:text-sm">{text}</p>
                </li>
              ))}
            </ol>

            <p className="mt-4 text-center text-sm text-muted-foreground sm:mt-6 sm:text-base">
              Las hacés a mano en tu Diario y el día cinco pasás lo trabajado a la computadora.{' '}
              <strong className="font-medium text-foreground">
                Desde la primera semana ya escribís tus textos en la compu
              </strong>
              : así vas juntando material para tu obra y llegás a más de 10.000 palabras.
            </p>
          </div>
        </div>
      </Section>

      {/* ---------------- El kit ---------------- */}
      <Section className="bg-[var(--musgo)] text-[var(--crema)]">
        <div className="mx-auto max-w-5xl">
          <Heading light eyebrow="Te llega a tu casa" title="Un kit hecho para el taller" />

          <div className="mt-6 sm:mt-10">
            <PhotoCarousel slides={slides} />
          </div>

          <ul className="mt-4 grid gap-2 sm:mt-8 sm:gap-4 md:grid-cols-3">
            {kitItems.map(({ title, text }) => (
              <li key={title} className="rounded-2xl border border-[var(--crema)]/25 px-4 py-3 sm:p-6">
                <h3 className="font-serif text-lg sm:text-xl">{title}</h3>
                <p className="mt-0.5 text-sm text-[var(--crema)]/80 sm:mt-2 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------- Acompañamiento ---------------- */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <Heading eyebrow="Un taller personalizado" title="No escribís solo" />
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 md:grid-cols-4">
            {together.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-background text-primary sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-medium sm:text-base">{title}</h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {showReserve && (
        <div className="px-5 pb-14 text-center sm:pb-20">
          <ScrollToButton targetId="reservar" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-medium text-primary-foreground transition hover:-translate-y-0.5">
            <CalendarCheck className="h-5 w-5" />
            Reservar mi llamada
          </ScrollToButton>
        </div>
      )}
    </div>
  )
}
