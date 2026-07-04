import { describe, it, expect } from 'vitest'
import { classificar } from './diagnostico'
import type { Respostas } from '@/content/diagnostico'

// Base "saudável" (situação verde): reciprocidade, iniciativa dele, próximo.
const base: Respostas = {
  relacao: 'ficante',
  proximidade: 'proximo',
  iniciativa: 'ele',
  reciprocidade: 'sim',
  pediuEspaco: 'nao',
  comprometido: 'nao',
  desrespeito: 'nao',
  objetivo: 'aproximar',
}

describe('classificar', () => {
  it('classifica como verde quando há reciprocidade, proximidade e iniciativa dele', () => {
    const r = classificar(base)
    expect(r.cor).toBe('verde')
    expect(r.sugestoes.length).toBeGreaterThan(0)
  })

  it('classifica como amarelo quando o interesse é instável', () => {
    const r = classificar({
      ...base,
      proximidade: 'distante',
      iniciativa: 'eu',
      reciprocidade: 'asvezes',
    })
    expect(r.cor).toBe('amarelo')
  })

  it('força vermelho quando houve desrespeito/bloqueio', () => {
    expect(classificar({ ...base, desrespeito: 'sim' }).cor).toBe('vermelho')
  })

  it('força vermelho quando ele está comprometido com outra pessoa', () => {
    expect(classificar({ ...base, comprometido: 'sim' }).cor).toBe('vermelho')
  })

  it('força vermelho quando ele pediu espaço', () => {
    expect(classificar({ ...base, pediuEspaco: 'sim' }).cor).toBe('vermelho')
  })

  it('força vermelho por falta clara de interesse (ela puxa tudo, sem reciprocidade)', () => {
    expect(
      classificar({ ...base, iniciativa: 'eu', reciprocidade: 'nao' }).cor,
    ).toBe('vermelho')
  })

  it('override vermelho tem prioridade mesmo com sinais positivos', () => {
    // proximidade próximo + reciprocidade sim dariam verde, mas o desrespeito manda
    const r = classificar({ ...base, desrespeito: 'sim' })
    expect(r.cor).toBe('vermelho')
    expect(r.sugestoes).toHaveLength(0)
    expect(r.titulo.toLowerCase()).toContain('não insistir')
  })

  it('resultado sempre traz título, mensagem e orientações', () => {
    for (const cor of ['verde', 'amarelo', 'vermelho'] as const) {
      const respostas: Respostas =
        cor === 'vermelho'
          ? { ...base, pediuEspaco: 'sim' }
          : cor === 'amarelo'
            ? { ...base, proximidade: 'frio', iniciativa: 'eu', reciprocidade: 'asvezes' }
            : base
      const r = classificar(respostas)
      expect(r.cor).toBe(cor)
      expect(r.titulo).toBeTruthy()
      expect(r.mensagem).toBeTruthy()
      expect(r.orientacoes.length).toBeGreaterThan(0)
    }
  })
})
