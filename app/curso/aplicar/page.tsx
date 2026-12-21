import type { Metadata } from 'next'
import CursoPage from '../page'

// /curso/aplicar sigue funcionando (por los links viejos), con el mismo contenido que /curso.
export const metadata: Metadata = {
  title: 'Taller de escritura creativa | Camila Maraio',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

export default CursoPage
