import { describe, it, expect } from 'vitest'
import { analisarReciprocidade, type EntradaReciprocidade } from './reciprocidade'

function make(n: number, initiator: 'ELA' | 'ELE', quality: EntradaReciprocidade['quality']) {
  return Array.from({ length: n }, () => ({ initiator, quality }))
}

describe('analisarReciprocidade', () => {
  it('pede mais dados com menos de 3 entradas', () => {
    expect(analisarReciprocidade([]).veredito).toBe('poucos-dados')
    expect(analisarReciprocidade(make(2, 'ELE', 'POSITIVA')).veredito).toBe('poucos-dados')
  })

  it('classifica como recíproco quando iniciativa é equilibrada e qualidade boa', () => {
    const entradas = [
      ...make(3, 'ELA', 'POSITIVA'),
      ...make(3, 'ELE', 'POSITIVA'),
    ]
    const r = analisarReciprocidade(entradas)
    expect(r.veredito).toBe('reciproco')
    expect(r.iniciativaElaPct).toBe(50)
    expect(r.qualidadeMedia).toBeGreaterThan(0)
  })

  it('classifica como desequilibrado quando ela puxa a maioria', () => {
    const entradas = [
      ...make(7, 'ELA', 'NEUTRA'),
      ...make(3, 'ELE', 'POSITIVA'),
    ]
    expect(analisarReciprocidade(entradas).veredito).toBe('desequilibrado')
  })

  it('acende "investe demais" quando ela puxa quase tudo e a qualidade é ruim', () => {
    const entradas = [
      ...make(8, 'ELA', 'NEGATIVA'),
      ...make(2, 'ELE', 'NEUTRA'),
    ]
    const r = analisarReciprocidade(entradas)
    expect(r.veredito).toBe('voce-investe-demais')
    expect(r.iniciativaElaPct).toBeGreaterThanOrEqual(70)
    expect(r.qualidadeMedia).toBeLessThan(0)
  })
})
