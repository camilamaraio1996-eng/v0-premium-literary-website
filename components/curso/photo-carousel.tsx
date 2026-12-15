'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

export type CarouselSlide = {
  type: 'image' | 'video'
  src: string
  alt: string
  /** Proporción de la imagen (ancho / alto), para que no se recorte. */
  width: number
  height: number
  poster?: string
}

/**
 * Galería que se desliza con el dedo (o con las flechas en la compu).
 * Se ve un pedacito de la foto que sigue, hay puntitos y un cartel "Deslizá".
 */
export function PhotoCarousel({ slides }: { slides: CarouselSlide[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [atEnd, setAtEnd] = useState(false)
  const [touched, setTouched] = useState(false)

  const update = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const center = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    Array.from(el.children).forEach((child, i) => {
      const c = child as HTMLElement
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
    if (el.scrollLeft <= 8) best = 0
    else if (end) best = el.children.length - 1
    setActive(best)
    setAtEnd(end)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (i: number) => {
    const el = scroller.current
    if (!el) return
    const target = el.children[Math.max(0, Math.min(slides.length - 1, i))] as HTMLElement
    el.scrollTo({ left: target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <div>
      <div className="relative">
        <div
          ref={scroller}
          onScroll={() => {
            setTouched(true)
            update()
          }}
          className="-mx-5 flex snap-x snap-mandatory items-center gap-3 overflow-x-auto scroll-smooth px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:gap-5 md:px-0"
          aria-label="Fotos del kit y del material del taller"
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              style={{ aspectRatio: `${s.width} / ${s.height}` }}
              className="relative h-[300px] flex-none snap-center overflow-hidden rounded-2xl border border-white/30 bg-black/10 sm:h-[380px] md:h-[500px]"
            >
              {s.type === 'video' ? (
                <video
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={s.poster}
                  aria-label={s.alt}
                >
                  <source src={s.src} />
                </video>
              ) : (
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  quality={90}
                  priority={i === 0}
                  sizes="(min-width: 768px) 520px, 80vw"
                  className="object-cover"
                />
              )}
            </div>
          ))}
        </div>

        {/* Degradé a la derecha: avisa que hay más fotos */}
        {!atEnd && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#5f6350] to-transparent md:hidden"
          />
        )}

        {/* Flechas (solo compu) */}
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Foto anterior"
          className={`absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#f2ede6] text-[#3b4229] shadow-lg transition hover:scale-105 md:flex ${active === 0 ? 'md:hidden' : ''}`}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Foto siguiente"
          className={`absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#f2ede6] text-[#3b4229] shadow-lg transition hover:scale-105 md:flex ${atEnd ? 'md:hidden' : ''}`}
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-center gap-4">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ir a la foto ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-5 bg-[#f2ede6]' : 'w-2 bg-[#f2ede6]/40'}`}
            />
          ))}
        </div>
        {!touched && (
          <p className="flex items-center gap-1 text-xs text-[#f2ede6]/80" aria-hidden>
            Deslizá para ver más
            <ArrowRight className="h-3.5 w-3.5 motion-safe:animate-pulse" />
          </p>
        )}
      </div>
    </div>
  )
}
