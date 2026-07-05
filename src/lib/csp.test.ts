import { describe, it, expect } from 'vitest'
import nextConfig from '../../next.config'

// Invariante da US-013: o host de embed do vídeo tem de estar no `frame-src` da
// CSP, senão o iframe quebra em silêncio. Testa a config real (não uma cópia).
describe('CSP frame-src (next.config)', () => {
  it('libera o host de embed do YouTube', async () => {
    const headers = await nextConfig.headers!()
    const csp = headers
      .flatMap((h) => h.headers)
      .find((h) => h.key === 'Content-Security-Policy')?.value

    expect(csp).toBeDefined()
    const frameSrc = csp!.split(';').map((d) => d.trim()).find((d) => d.startsWith('frame-src'))
    expect(frameSrc, 'frame-src ausente na CSP').toBeDefined()
    expect(frameSrc).toContain('www.youtube-nocookie.com')
  })
})
