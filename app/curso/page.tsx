import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight, Laptop, Mail, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Taller de escritura creativa | Camila Maraio',
  description:
    'Taller online de 3 meses. Hacé de la escritura un hábito, aprendé a observar y encontrá las temáticas que te representan para armar tu proyecto literario. Febrero 2027. Cupos limitados.',
}

const WHATSAPP_URL =
  'https://wa.me/5491162752386?text=Hola%20Cami%2C%20quiero%20info%20del%20taller%20de%20escritura%20creativa'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  )
}

const months = [
  {
    title: 'Mes 1 · Descubrir',
    text: 'Personalidad, memoria, observación e imaginación.',
  },
  {
    title: 'Mes 2 · Explorar',
    text: 'Estructuras narrativas, personajes, ideas y el esqueleto de tu libro.',
  },
  {
    title: 'Mes 3 · Planificar',
    text: 'Te metés de lleno en tu proyecto y armás el plan para llevarlo a cabo.',
  },
]

const highlights = [
  {
    Icon: Mail,
    title: 'Te llega a tu casa',
    text: 'Una libreta que combina 60 actividades para adentrarnos en tu forma de ver el mundo, con información complementaria para llevarlas a cabo. También un cuaderno, lapicera y demás utensilios para comenzar. Todo el kit fue pensado y diseñado para el taller.',
  },
  {
    Icon: Laptop,
    title: 'Cuaderno + computadora',
    text: 'Usamos la escritura manual como herramienta para la escritura en computadora. En tres meses vas a tener 60 actividades hechas, más de 10.000 palabras escritas en computadora y una planificación armada de tu proyecto literario.',
  },
  {
    Icon: Users,
    title: 'Taller personalizado',
    text: 'Cada semana, antes de arrancar con las actividades, nos juntamos por meet para explicarlas: son 4 meets por mes. Además, resolvés tus dudas y charlás uno a uno conmigo por Telegram. Hay lecturas con los demás participantes y publicación de los textos en mis redes sociales (con autorización de sus autores).',
  },
]

export default function CursoPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex justify-center px-5 pt-14 pb-10">
      <div className="w-full max-w-md">
        <div className="mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full border border-border bg-card">
          <Image
            src="/logo-cm.png"
            alt="Camila Maraio"
            width={600}
            height={384}
            className="h-auto w-14"
            priority
          />
        </div>

        <header className="text-center">
          <h1 className="font-serif text-3xl leading-tight">Taller de escritura creativa</h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Hacé de la escritura un hábito, aprendé a observar y a encontrar las temáticas que te representan, para poder armar tu proyecto literario.
          </p>
          <p className="mt-4 inline-block rounded-full border border-border bg-card px-4 py-1.5 text-sm">
            Online · Febrero 2027 · 3 meses · <strong className="font-medium">Cupos limitados</strong>
          </p>
        </header>

        <section className="mt-8 flex flex-col gap-3">
          {highlights.map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-border bg-card p-4 text-left">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-lg bg-background text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-medium">{title}</h2>
                <p lang="es" className="mt-1 text-justify text-sm text-muted-foreground hyphens-auto">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="text-center font-serif text-xl">Cómo son los 3 meses</h2>
          <ol className="mt-4 flex flex-col gap-3">
            {months.map(({ title, text }) => (
              <li key={title} className="rounded-xl border border-border bg-card p-4 text-left">
                <h3 className="text-base font-medium text-primary">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-8 text-center italic text-muted-foreground">
          No es para escribir un libro en 3 meses. Es para escribir todos los días, encontrar sobre qué
          querés escribir y salir con el camino armado.
        </p>

        <div className="mt-8 text-center">
          <p className="mb-3 text-sm">Los cupos son limitados. Escribime y coordinamos un meet para contarte todo.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 rounded-xl bg-primary px-4 py-4 text-base font-medium text-primary-foreground transition hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Escribime por WhatsApp
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>

        <div className="mt-10 text-center">
          <a href="/links" className="text-sm text-muted-foreground hover:text-primary">
            ← Volver a los links
          </a>
        </div>
      </div>
    </main>
  )
}
