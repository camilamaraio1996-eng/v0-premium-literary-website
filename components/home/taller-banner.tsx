import Link from 'next/link'

/** Banner verde que promociona el taller. Va arriba del video de la portada. */
export function TallerBanner() {
  return (
    <Link
      href="/curso"
      className="group relative mx-auto block w-full max-w-xl overflow-hidden rounded-2xl bg-[#5f6350] px-4 py-3.5 text-center text-[#f2ede6] transition hover:-translate-y-0.5 md:max-w-3xl md:py-4"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-2.5 top-2.5 h-5 w-5 rounded-tl-lg border-l border-t border-white/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-2.5 top-2.5 h-5 w-5 rounded-tr-lg border-r border-t border-white/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-5 w-5 rounded-bl-lg border-b border-l border-white/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-5 w-5 rounded-br-lg border-b border-r border-white/40"
      />

      <p className="text-[10px] uppercase tracking-[0.2em] text-[#f2ede6]/75 md:text-xs">
        Taller online · Febrero 2027
      </p>
      <p className="mt-1.5 font-serif text-base leading-tight md:text-xl">
        Escribí todos los días y dale forma a tu proyecto literario
      </p>
      <p className="mt-1 text-xs text-[#f2ede6]/85">60 actividades · Cupos limitados</p>
      <span className="mt-2.5 inline-block rounded-full bg-[#f2ede6] px-5 py-1.5 text-xs font-medium text-[#3b4229] transition group-hover:bg-white md:text-sm">
        Conocé el taller
      </span>
    </Link>
  )
}
