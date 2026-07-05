import { describe, it, expect } from 'vitest'
import { NAV, PRIMARY_NAV_COUNT, splitNav } from './nav'

// A navegação logada não pode esconder rota alguma no mobile. Estes testes
// codificam o bug corrigido no Slice F: o antigo `NAV.slice(0, 5)` deixava
// Diário/Plano/Trilhas inacessíveis no celular.

describe('NAV (dados de navegação)', () => {
  it('tem hrefs únicos e não-vazios', () => {
    const hrefs = NAV.map((n) => n.href)
    for (const href of hrefs) {
      expect(href.trim()).not.toBe('')
      expect(href.startsWith('/')).toBe(true)
    }
    expect(new Set(hrefs).size).toBe(hrefs.length)
  })

  it('tem labels não-vazios', () => {
    for (const n of NAV) {
      expect(n.label.trim()).not.toBe('')
    }
  })
})

describe('splitNav', () => {
  it('nenhuma rota fica fora do menu: primary ∪ overflow === todos os itens', () => {
    const { primary, overflow } = splitNav(NAV, PRIMARY_NAV_COUNT)
    const cobertos = [...primary, ...overflow].map((n) => n.href)
    expect(new Set(cobertos)).toEqual(new Set(NAV.map((n) => n.href)))
    expect(cobertos.length).toBe(NAV.length)
  })

  it('não duplica itens entre primary e overflow', () => {
    const { primary, overflow } = splitNav(NAV, PRIMARY_NAV_COUNT)
    const primaryHrefs = new Set(primary.map((n) => n.href))
    for (const item of overflow) {
      expect(primaryHrefs.has(item.href)).toBe(false)
    }
  })

  it('fixa exatamente primaryCount itens quando há overflow', () => {
    const { primary, overflow } = splitNav(NAV, PRIMARY_NAV_COUNT)
    expect(primary).toHaveLength(PRIMARY_NAV_COUNT)
    expect(overflow.length).toBeGreaterThan(0)
  })

  it('não gera overflow quando tudo cabe (itens <= primaryCount + 1)', () => {
    const poucos = NAV.slice(0, PRIMARY_NAV_COUNT + 1)
    const { primary, overflow } = splitNav(poucos, PRIMARY_NAV_COUNT)
    expect(overflow).toHaveLength(0)
    expect(primary).toEqual(poucos)
  })

  it('rejeita primaryCount negativo com a mensagem do valor ofensor', () => {
    expect(() => splitNav(NAV, -1)).toThrow('-1')
  })
})
