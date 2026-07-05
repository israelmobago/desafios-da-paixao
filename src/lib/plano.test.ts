import { describe, it, expect } from 'vitest'
import { resumoPlano, TOTAL_DIAS } from './plano'

describe('resumoPlano', () => {
  it('começa zerado quando nada foi concluído', () => {
    const r = resumoPlano([])
    expect(r.total).toBe(TOTAL_DIAS)
    expect(r.completos).toBe(0)
    expect(r.pct).toBe(0)
    expect(r.diaAtual).toBe(1)
    expect(r.concluido).toBe(false)
  })

  it('aponta o próximo dia mesmo com buracos na sequência', () => {
    const r = resumoPlano([1, 3])
    expect(r.completos).toBe(2)
    expect(r.diaAtual).toBe(2)
    expect(r.concluido).toBe(false)
  })

  it('calcula a porcentagem arredondada', () => {
    // 2 de 7 ≈ 29%
    expect(resumoPlano([1, 2]).pct).toBe(29)
  })

  it('marca como concluído quando todos os dias estão feitos', () => {
    const r = resumoPlano([1, 2, 3, 4, 5, 6, 7])
    expect(r.completos).toBe(TOTAL_DIAS)
    expect(r.pct).toBe(100)
    expect(r.diaAtual).toBeNull()
    expect(r.concluido).toBe(true)
  })

  it('ignora dias duplicados ou fora do intervalo 1..7', () => {
    const r = resumoPlano([1, 1, 2, 0, 8, 99])
    expect(r.completos).toBe(2)
    expect(r.diaAtual).toBe(3)
  })
})
