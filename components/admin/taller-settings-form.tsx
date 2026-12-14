'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { FileUploadField } from '@/components/admin/file-upload-field'
import { updateSiteSettings } from '@/app/admin/actions'

export function TallerSettingsForm({ settings }: { settings: Record<string, string> }) {
  const [image, setImage] = useState(settings['curso_kit_image'] || '')
  const [video, setVideo] = useState(settings['curso_kit_video'] || '')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')
    try {
      const result = await updateSiteSettings({
        curso_kit_image: image,
        curso_kit_video: video,
      })
      setMessage(result.success ? 'Guardado. Ya se ve en la página del taller.' : `Error: ${result.message}`)
    } catch (err: any) {
      setMessage(`Error: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-card p-6 rounded-lg border border-border">
      <FileUploadField
        label="Foto del kit"
        value={image}
        onChange={setImage}
        bucketName="book-images"
        helpText="Se muestra en la sección «Te llega a tu casa». Formato JPG, PNG o WEBP, hasta 5 MB. Si la dejás vacía se usa la foto que está por defecto."
      />

      <FileUploadField
        label="Video corto del kit (opcional)"
        value={video}
        onChange={setVideo}
        bucketName="book-videos"
        accept="video/mp4,video/quicktime,video/webm"
        helpText="De 5 a 10 segundos, hasta 50 MB (mejor si pesa menos de 10 MB). Aparece al lado de la foto, en loop y sin sonido. Si lo dejás vacío no se muestra."
      />

      {message && (
        <div
          className={`p-3 rounded-lg text-sm ${
            message.startsWith('Error') ? 'bg-red-500/10 text-red-700' : 'bg-green-500/10 text-green-700'
          }`}
        >
          {message}
        </div>
      )}

      <Button type="submit" disabled={isLoading} size="lg" className="w-full">
        {isLoading ? 'Guardando...' : 'Guardar'}
      </Button>
    </form>
  )
}
