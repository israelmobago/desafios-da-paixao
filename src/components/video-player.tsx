'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import { buildEmbedUrl } from '@/lib/video'
import type { VideoProvider } from '@/content/types'

interface VideoPlayerProps {
  provider: VideoProvider
  videoId: string
  titulo: string
}

// Facade lazy (Core Web Vitals, §10 da US-013): antes do clique só existe a
// capa leve; o iframe pesado do provider só é montado quando a usuária dá play.
// A URL de embed vem de `buildEmbedUrl` (Regra 1: sem lógica de URL aqui).
export function VideoPlayer({ provider, videoId, titulo }: VideoPlayerProps) {
  const [tocando, setTocando] = useState(false)

  if (tocando) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe
          src={buildEmbedUrl(provider, videoId)}
          title={titulo}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setTocando(true)}
      aria-label={`Assistir: ${titulo}`}
      className="group relative flex aspect-video w-full min-h-[44px] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand/20 to-brand/5 transition-colors hover:from-brand/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-105">
        <Play className="ml-0.5 h-6 w-6 text-brand" fill="currentColor" />
      </span>
      <span className="absolute bottom-3 left-4 right-4 text-left font-heading text-sm font-semibold text-foreground">
        {titulo}
      </span>
    </button>
  )
}
