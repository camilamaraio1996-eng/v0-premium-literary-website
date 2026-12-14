'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { useState } from 'react'
import { TallerBanner } from '@/components/home/taller-banner'

interface HeroSectionProps {
  title?: string
  eyebrow?: string
  description?: string
  imageUrl?: string | null
  imageAlt?: string
  ctaPrimaryLabel?: string
  ctaPrimaryHref?: string
  videoUrl?: string | null
  buyUrl?: string | null
  buyLabel?: string
}

function getEmbedUrl(url: string): string | null {
  if (url.includes('youtu.be/')) {
    return `https://www.youtube.com/embed/${url.split('youtu.be/')[1].split('?')[0]}`
  }
  if (url.includes('youtube.com/watch?v=')) {
    return `https://www.youtube.com/embed/${url.split('v=')[1].split('&')[0]}`
  }
  if (url.includes('youtube.com/embed/')) return url
  if (url.includes('vimeo.com/')) {
    const id = url.split('/').pop()?.split('?')[0]
    return id ? `https://player.vimeo.com/video/${id}` : null
  }
  return url // direct video URL
}

function getYoutubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)
  return m ? m[1] : null
}

export function HeroSection({
  title = 'El Libro de los Sueños',
  eyebrow = 'Camila Maraio',
  description = 'Un viaje a través de los territorios más profundos de la memoria, donde los sueños y las emociones se entrelazan en una narrativa que desafía los límites de lo real.',
  imageUrl = null,
  imageAlt = '',
  ctaPrimaryLabel = 'Descubrí "Lo real y lo otro"',
  ctaPrimaryHref = '/libro',
  videoUrl,
  buyUrl,
  buyLabel = 'Comprar el Libro',
}: HeroSectionProps) {
  const [playing, setPlaying] = useState(false)
  const youtubeId = videoUrl ? getYoutubeId(videoUrl) : null
  const embedUrl = videoUrl ? getEmbedUrl(videoUrl) : null
  const isIframe = videoUrl && (videoUrl.includes('youtube') || videoUrl.includes('vimeo'))

  return (
    <section className="relative flex flex-col justify-start overflow-hidden bg-background pt-[88px] pb-4 md:pt-24">
      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 md:px-6">
        {/* Taller: arriba de todo */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <TallerBanner />
        </motion.div>

        {/* Título del libro: entre el banner y el video */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-4 text-center font-serif text-base uppercase leading-tight tracking-[0.04em] text-primary text-balance sm:text-xl md:mt-5 md:text-3xl"
        >
          {title}
        </motion.h1>

        {/* Premium video wrapper - asymmetric positioning */}
        {embedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="relative mx-auto mt-3 md:mt-4 w-full"
            style={{ maxWidth: 'min(100%, calc((100svh - 410px) * 16 / 9))' }}
          >
            {/* Subtle glow background */}
            <div className="absolute -inset-6 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent rounded-2xl blur-3xl opacity-60" />
            
            {/* Video container */}
            <div className="relative rounded-2xl p-1 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent border border-accent/30 shadow-2xl overflow-hidden">
              <div className="relative rounded-xl overflow-hidden bg-background border border-border/50 backdrop-blur-sm">
                <div className="relative w-full aspect-video bg-muted">
                  {youtubeId ? (
                    playing ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0`}
                        title="Lo real y lo otro - Camila Maraio"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label="Reproducir video"
                        className="group absolute inset-0 w-full h-full"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <span className="absolute inset-0 bg-black/20 transition group-hover:bg-black/10" />
                        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg md:h-20 md:w-20">
                          <Play className="ml-1 h-7 w-7 fill-primary text-primary md:h-9 md:w-9" />
                        </span>
                      </button>
                    )
                  ) : isIframe ? (
                    <iframe
                      src={embedUrl}
                      title="Lo real y lo otro - Camila Maraio"
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <video src={embedUrl} className="w-full h-full object-cover" controls controlsList="nodownload" />
                  )}
                </div>
              </div>
            </div>
            {youtubeId && (
              <a
                href={`https://www.youtube.com/watch?v=${youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-2 block text-center text-xs text-muted-foreground underline underline-offset-4 hover:text-primary"
              >
                ¿No se reproduce? Verlo en YouTube
              </a>
            )}
          </motion.div>
        )}
      </div>

    </section>
  )
}
