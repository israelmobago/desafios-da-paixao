import type { MetadataRoute } from 'next'

// Área de membros: nada deve ser indexado por buscadores.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
  }
}
