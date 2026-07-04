import type { MetadataRoute } from 'next'

// Superfície pública (landing, cadastro, login, legais) é indexável; a área de
// membros permanece fora dos buscadores. Regras mais específicas (disallow das
// rotas internas) têm precedência sobre o allow da raiz.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dashboard', '/diagnostico', '/biblioteca', '/gerador', '/admin'],
    },
  }
}
