/**
 * Eventos del Meta Pixel. Regla: NUNCA mandar respuestas del cuestionario, mail ni WhatsApp.
 * Todos los eventos viajan sin datos personales ni de dinero, y son iguales para todas las personas.
 */
declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

const fired = new Set<string>()

export function trackCustom(name: string, once = true) {
  if (typeof window === 'undefined' || !window.fbq) return
  if (once && fired.has(name)) return
  fired.add(name)
  window.fbq('trackCustom', name)
}

export function trackStandard(name: 'Lead' | 'ViewContent') {
  if (typeof window === 'undefined' || !window.fbq) return
  window.fbq('track', name)
}
