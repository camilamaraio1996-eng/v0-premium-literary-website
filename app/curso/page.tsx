import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { getSiteSettings } from '@/lib/cms'
import { AplicarFlow } from '@/components/curso/aplicar/aplicar-flow'

export const metadata: Metadata = {
  title: 'Taller de escritura creativa | Camila Maraio',
  description: 'Taller online de escritura creativa · Febrero 2027 · Cupos limitados.',
  openGraph: {
    title: 'Taller de escritura creativa | Camila Maraio',
    description: 'Taller online de escritura creativa · Febrero 2027 · Cupos limitados.',
    images: [{ url: '/images/taller-1-cuadernos.jpg', width: 2576, height: 2576 }],
  },
}

export const dynamic = 'force-dynamic'

const palette = {
  '--background': '#f2ede6',
  '--foreground': '#232b38',
  '--card': '#e8e6d9',
  '--primary': '#5f6740',
  '--primary-foreground': '#f2ede6',
  '--muted-foreground': '#566052',
  '--border': '#d2d0c0',
  '--musgo': '#5f6350',
  '--musgo-claro': '#8a8b73',
  '--crema': '#f2ede6',
} as CSSProperties

export default async function CursoPage() {
  let settings: Record<string, string> = {}
  try {
    settings = await getSiteSettings()
  } catch {
    settings = {}
  }
  // Video del inicio: el de Admin → Taller o, si está vacío, el de YouTube
  const vslUrl = settings['curso_vsl_url'] || 'https://youtu.be/jf-MaGSLej4'

  return (
    <main style={palette} className="min-h-screen bg-background text-foreground">
      <AplicarFlow
        vslUrl={vslUrl}
      />
    </main>
  )
}
