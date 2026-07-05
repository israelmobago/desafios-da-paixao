import { describe, it, expect } from 'vitest'
import { hrefTrilhaValido } from './trilhas'

const slugs = new Set(['saudade', 'limite'])

describe('hrefTrilhaValido', () => {
  it('aceita rotas fixas conhecidas', () => {
    expect(hrefTrilhaValido('/diagnostico', slugs)).toBe(true)
    expect(hrefTrilhaValido('/gerador', slugs)).toBe(true)
    expect(hrefTrilhaValido('/plano', slugs)).toBe(true)
  })

  it('aceita /biblioteca/<slug> quando o micro-desafio existe', () => {
    expect(hrefTrilhaValido('/biblioteca/saudade', slugs)).toBe(true)
  })

  it('rejeita /biblioteca/<slug> desconhecido', () => {
    expect(hrefTrilhaValido('/biblioteca/inexistente', slugs)).toBe(false)
  })

  it('rejeita rota arbitrária ou link morto', () => {
    expect(hrefTrilhaValido('/aulas/como-usar', slugs)).toBe(false)
    expect(hrefTrilhaValido('/biblioteca/', slugs)).toBe(false)
    expect(hrefTrilhaValido('https://externo.com', slugs)).toBe(false)
  })
})
