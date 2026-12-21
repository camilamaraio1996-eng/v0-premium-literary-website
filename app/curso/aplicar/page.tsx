import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { getSiteSettings } from '@/lib/cms'
import { AplicarFlow } from '@/components/curso/aplicar/aplicar-flow'
import { CursoInfo } from '@/components/curso/curso-info'

export const metadata: Metadata = {
  title: 'Taller de escritura creativa | Camila Maraio',
  description: 'Taller online de escritura creativa · Febrero 2027 · Cupos limitados.',
  robots: { index: false, follow: false },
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

export default async function AplicarPage() {
  let settings: Record<string, string> = {}
  try {
    settings = await getSiteSettings()
  } catch {
    settings = {}
  }
  const kitImage = settings['curso_kit_image'] || '/images/taller-1-cuadernos.jpg'
  const kitVideo = settings['curso_kit_video'] || ''
  // Video del inicio: el de Admin → Taller o, si está vacío, el de YouTube
  const vslUrl = settings['curso_vsl_url'] || 'https://youtu.be/jf-MaGSLej4'

  return (
    <main style={palette} className="min-h-screen bg-background text-foreground">
      <AplicarFlow
        vslUrl={vslUrl}
        info={<CursoInfo kitImage={kitImage} kitVideo={kitVideo} showReserve />}
        infoConfirmed={<CursoInfo kitImage={kitImage} kitVideo={kitVideo} showReserve={false} />}
      />
    </main>
  )
}
