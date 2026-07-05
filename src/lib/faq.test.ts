import { describe, it, expect } from 'vitest'
import type { Faq } from '@/content/types'
import { agruparFaq, FAQ_CATEGORIAS } from './faq'

const fixture: Faq[] = [
  { id: 'a', categoria: 'seguranca', pergunta: 'p1', resposta: 'r1' },
  { id: 'b', categoria: 'sobre', pergunta: 'p2', resposta: 'r2' },
  { id: 'c', categoria: 'sobre', pergunta: 'p3', resposta: 'r3' },
  { id: 'd', categoria: 'privacidade', pergunta: 'p4', resposta: 'r4' },
]

describe('agruparFaq', () => {
  it('não descarta nenhuma pergunta (soma dos grupos === entrada)', () => {
    const total = agruparFaq(fixture).reduce((n, g) => n + g.itens.length, 0)
    expect(total).toBe(fixture.length)
  })

  it('coloca cada pergunta na sua categoria', () => {
    for (const grupo of agruparFaq(fixture)) {
      for (const item of grupo.itens) {
        expect(item.categoria).toBe(grupo.categoria)
      }
    }
  })

  it('mantém a ordem canônica das categorias', () => {
    const ordem = agruparFaq(fixture).map((g) => g.categoria)
    expect(ordem).toEqual(['sobre', 'privacidade', 'seguranca'])
  })

  it('preserva a ordem de entrada dentro de um grupo', () => {
    const sobre = agruparFaq(fixture).find((g) => g.categoria === 'sobre')
    expect(sobre?.itens.map((i) => i.id)).toEqual(['b', 'c'])
  })

  it('omite categorias sem itens', () => {
    const categorias = agruparFaq(fixture).map((g) => g.categoria)
    expect(categorias).not.toContain('acesso')
  })

  it('devolve lista vazia para entrada vazia', () => {
    expect(agruparFaq([])).toEqual([])
  })

  it('todo grupo carrega o rótulo definido em FAQ_CATEGORIAS', () => {
    const label = new Map(FAQ_CATEGORIAS.map((c) => [c.categoria, c.titulo]))
    for (const grupo of agruparFaq(fixture)) {
      expect(grupo.titulo).toBe(label.get(grupo.categoria))
    }
  })
})
