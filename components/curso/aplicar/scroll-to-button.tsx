'use client'

import type { ReactNode } from 'react'

/** Botón que sube/baja suavemente hasta un bloque de la página (el calendario o la confirmación). */
export function ScrollToButton({
  targetId,
  className,
  children,
}: {
  targetId: string
  className?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const el = document.getElementById(targetId)
        if (!el) return
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      }}
    >
      {children}
    </button>
  )
}
