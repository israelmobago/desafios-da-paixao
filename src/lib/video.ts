import type { VideoProvider } from '@/content/types'

// Lógica pura de vídeo (Regra 1/3): recebe provider + id, devolve dados. Não
// importa React, Next nem lê `process.env`. É a única fonte de verdade tanto do
// player (facade) quanto do `frame-src` da CSP em `next.config.ts` — assim o
// host liberado e o host embutido nunca divergem.

interface ProviderConfig {
  /** Base do embed, pronta para concatenar o videoId. */
  embedBase: string
  /** Host a liberar no `frame-src` da CSP. Deriva de `embedBase`. */
  frameHost: string
  /** Query fixa de privacidade/UX (ex.: sem vídeos sugeridos ao fim). */
  embedParams: string
}

// youtube-nocookie: modo privacidade do YouTube (não grava cookie até o play).
// rel=0: não mostra vídeos de outros canais ao terminar.
export const VIDEO_PROVIDERS: Record<VideoProvider, ProviderConfig> = {
  youtube: {
    embedBase: 'https://www.youtube-nocookie.com/embed/',
    frameHost: 'www.youtube-nocookie.com',
    embedParams: 'rel=0',
  },
}

/** URL de embed do vídeo. Lança se o videoId for vazio (invariante da US-013). */
export function buildEmbedUrl(provider: VideoProvider, videoId: string): string {
  const id = videoId.trim()
  if (id === '') {
    throw new Error(
      `videoId vazio para o provider "${provider}": esperado um ID não-vazio, recebido ${JSON.stringify(videoId)}.`,
    )
  }
  const { embedBase, embedParams } = VIDEO_PROVIDERS[provider]
  return `${embedBase}${id}?${embedParams}`
}

/** Hosts a incluir no `frame-src` da CSP — um por provider suportado. */
export function videoFrameHosts(): string[] {
  return Object.values(VIDEO_PROVIDERS).map((p) => p.frameHost)
}
