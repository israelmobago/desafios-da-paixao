import { describe, it, expect } from 'vitest'
import { MICRO_DESAFIOS, getMicroDesafio } from './micro-desafios'
import { AREAS } from './areas'
import { PLANO } from './plano'

// Invariantes do conteúdo estático (§24 do roadmap): previnem link quebrado e
// dados incompletos sem custo de runtime. Puro — só lê `src/content`.

// Rotas que realmente existem no app hoje. Ao adicionar uma tela nova, some-a
// aqui junto com o `href` correspondente em AREAS.
const ROTAS_EXISTENTES = new Set(['/diagnostico', '/biblioteca', '/gerador', '/checklist', '/diario', '/plano'])

describe('micro-desafios', () => {
  it('tem 7 micro-desafios (Biblioteca da Área 3)', () => {
    expect(MICRO_DESAFIOS).toHaveLength(7)
  })

  it('tem slugs únicos e não-vazios', () => {
    const slugs = MICRO_DESAFIOS.map((m) => m.slug)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('tem campos essenciais preenchidos em cada micro-desafio', () => {
    for (const m of MICRO_DESAFIOS) {
      expect(m.nome.trim()).not.toBe('')
      expect(m.resumo.trim()).not.toBe('')
      expect(m.objetivo.trim()).not.toBe('')
      expect(m.frases.length).toBeGreaterThan(0)
      expect(m.passoAPasso.length).toBeGreaterThan(0)
      expect(m.quandoUsar.length).toBeGreaterThan(0)
      expect(m.quandoNaoUsar.length).toBeGreaterThan(0)
    }
  })

  it('resolve cada slug por getMicroDesafio', () => {
    for (const m of MICRO_DESAFIOS) {
      expect(getMicroDesafio(m.slug)).toBe(m)
    }
  })
})

describe('plano de 7 dias', () => {
  it('tem exatamente 7 dias', () => {
    expect(PLANO).toHaveLength(7)
  })

  it('tem dias 1..7 únicos e sequenciais', () => {
    expect(PLANO.map((d) => d.dia)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('tem campos essenciais preenchidos em cada dia', () => {
    for (const d of PLANO) {
      expect(d.titulo.trim()).not.toBe('')
      expect(d.foco.trim()).not.toBe('')
      expect(d.descricao.trim()).not.toBe('')
      expect(d.tarefa.trim()).not.toBe('')
    }
  })
})

describe('AREAS (navegação da home)', () => {
  it('toda área disponível tem href apontando para rota existente', () => {
    for (const area of AREAS.filter((a) => a.status === 'disponivel')) {
      expect(area.href, `${area.titulo} disponível sem href`).toBeDefined()
      expect(
        ROTAS_EXISTENTES.has(area.href!),
        `href desconhecido em "${area.titulo}": ${area.href}`,
      ).toBe(true)
    }
  })

  it('área "em-breve" não expõe href (evita link morto)', () => {
    for (const area of AREAS.filter((a) => a.status === 'em-breve')) {
      expect(area.href, `${area.titulo} em-breve não deveria ter href`).toBeUndefined()
    }
  })
})
