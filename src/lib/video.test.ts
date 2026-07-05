import { describe, it, expect } from 'vitest'
import { buildEmbedUrl, videoFrameHosts, VIDEO_PROVIDERS } from './video'

// Deriva do bloco 4 da US-013: embed provider-agnóstico e host na CSP.
describe('buildEmbedUrl', () => {
  it('monta a URL de embed do YouTube (host de privacidade, sem sugestões)', () => {
    const url = buildEmbedUrl('youtube', 'abc123XYZ_-')
    expect(url).toBe('https://www.youtube-nocookie.com/embed/abc123XYZ_-?rel=0')
  })

  it('rejeita videoId vazio com mensagem que inclui provider e valor', () => {
    expect(() => buildEmbedUrl('youtube', '')).toThrowError(/youtube/)
    expect(() => buildEmbedUrl('youtube', '   ')).toThrowError(/vazio/i)
  })

  it('gera um host de embed que está entre os hosts liberados na CSP', () => {
    const url = new URL(buildEmbedUrl('youtube', 'abc123XYZ_-'))
    expect(videoFrameHosts()).toContain(url.host)
  })
})

describe('videoFrameHosts', () => {
  it('inclui o host de embed do YouTube (para o frame-src da CSP)', () => {
    expect(videoFrameHosts()).toContain('www.youtube-nocookie.com')
  })

  it('cobre todos os providers suportados (sem host órfão)', () => {
    for (const provider of Object.keys(VIDEO_PROVIDERS) as (keyof typeof VIDEO_PROVIDERS)[]) {
      expect(videoFrameHosts()).toContain(VIDEO_PROVIDERS[provider].frameHost)
    }
  })
})
