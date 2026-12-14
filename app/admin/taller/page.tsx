import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminNav } from '@/components/admin/admin-nav'
import { TallerSettingsForm } from '@/components/admin/taller-settings-form'
import { getSiteSettings } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export default async function AdminTallerPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/admin/login')
  }

  const settings = await getSiteSettings()

  return (
    <div className="min-h-screen bg-background">
      <AdminNav user={user} />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <h1 className="font-serif text-2xl sm:text-3xl text-primary mb-4">Taller de escritura</h1>
        <p className="text-muted-foreground mb-8">
          Cambiá la foto y el video del kit que se muestran en la página{' '}
          <a href="/curso" target="_blank" rel="noopener noreferrer" className="underline">
            camilamaraio.com/curso
          </a>
          . Las reservas de meet te llegan a la sección Mensajes.
        </p>
        <TallerSettingsForm settings={settings} />
      </main>
    </div>
  )
}
