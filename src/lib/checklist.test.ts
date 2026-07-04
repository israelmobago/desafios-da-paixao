import { describe, it, expect } from 'vitest'
import { avaliarChecklist } from './checklist'
import type { ChecklistRespostas } from '@/content/checklist'

// Respostas "saudáveis": nenhum guardrail, nenhum sinal de ansiedade.
const saudavel: ChecklistRespostas = {
  espaco: 'nao',
  comprometido: 'nao',
  reenvio: 'nao',
  cobranca: 'nao',
  medo: 'sim', // mandaria mesmo sem medo
  leve: 'sim', // mensagem leve
  tranquila: 'sim', // fica bem se não responder
}

describe('avaliarChecklist', () => {
  it('libera o envio quando não há guardrail nem ansiedade', () => {
    expect(avaliarChecklist(saudavel).veredito).toBe('enviar')
  })

  it('força esperar quando um guardrail acende, mesmo com o resto saudável', () => {
    expect(avaliarChecklist({ ...saudavel, espaco: 'sim' }).veredito).toBe('esperar')
    expect(avaliarChecklist({ ...saudavel, comprometido: 'sim' }).veredito).toBe('esperar')
  })

  it('sugere reescrever com ansiedade moderada (2–3 sinais)', () => {
    const r = avaliarChecklist({ ...saudavel, reenvio: 'sim', cobranca: 'sim' })
    expect(r.veredito).toBe('reescrever')
  })

  it('manda esperar com ansiedade alta (4+ sinais)', () => {
    const r = avaliarChecklist({
      ...saudavel,
      reenvio: 'sim',
      cobranca: 'sim',
      leve: 'nao',
      tranquila: 'nao',
    })
    expect(r.veredito).toBe('esperar')
  })

  it('sempre retorna título, mensagem e ao menos uma dica', () => {
    const r = avaliarChecklist(saudavel)
    expect(r.titulo.trim()).not.toBe('')
    expect(r.mensagem.trim()).not.toBe('')
    expect(r.dicas.length).toBeGreaterThan(0)
  })
})
