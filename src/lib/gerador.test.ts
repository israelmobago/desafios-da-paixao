import { describe, it, expect } from 'vitest'
import { gerarFrases } from './gerador'
import {
  SITUACOES,
  ESTADOS,
  OBJETIVOS,
  TONS,
  ALERTA_LIMITE,
} from '@/content/gerador'

describe('gerarFrases', () => {
  it('retorna sempre 3 frases + orientação + alerta', () => {
    const r = gerarFrases({
      situacao: 'ex',
      estado: 'sumido',
      objetivo: 'reconquistar',
      tom: 'leve',
    })
    expect(r.frases).toHaveLength(3)
    expect(r.orientacao).toBeTruthy()
    expect(r.alerta).toBeTruthy()
  })

  it('cai no default do objetivo quando o tom não tem pool específico', () => {
    // "reconquistar" não define pool "misterioso" → usa default, ainda com 3 frases
    const r = gerarFrases({
      situacao: 'ex',
      estado: 'frio',
      objetivo: 'reconquistar',
      tom: 'misterioso',
    })
    expect(r.frases).toHaveLength(3)
  })

  it('para objetivo "limite" usa o alerta de segurança anti-ameaça', () => {
    const r = gerarFrases({
      situacao: 'ficante',
      estado: 'frio',
      objetivo: 'limite',
      tom: 'firme',
    })
    expect(r.alerta).toBe(ALERTA_LIMITE)
  })

  it('estado "sumido" orienta a não reenviar', () => {
    const r = gerarFrases({
      situacao: 'ex',
      estado: 'sumido',
      objetivo: 'aproximar',
      tom: 'leve',
    })
    expect(r.orientacao.toLowerCase()).toContain('não')
    expect(r.alerta.toLowerCase()).toContain('reenvie')
  })

  it('nunca repete frases dentro do resultado', () => {
    const r = gerarFrases({
      situacao: 'crush',
      estado: 'interessado',
      objetivo: 'conexao',
      tom: 'leve',
    })
    expect(new Set(r.frases).size).toBe(r.frases.length)
  })

  it('cobre todas as combinações sem quebrar (sempre 3 frases)', () => {
    for (const s of SITUACOES)
      for (const e of ESTADOS)
        for (const o of OBJETIVOS)
          for (const t of TONS) {
            const r = gerarFrases({
              situacao: s.value,
              estado: e.value,
              objetivo: o.value,
              tom: t.value,
            })
            expect(r.frases).toHaveLength(3)
            expect(r.orientacao).toBeTruthy()
            expect(r.alerta).toBeTruthy()
          }
  })
})
