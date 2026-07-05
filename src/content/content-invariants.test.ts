import { describe, it, expect } from 'vitest'
import { MICRO_DESAFIOS, getMicroDesafio } from './micro-desafios'
import { AREAS } from './areas'
import { PLANO } from './plano'
import { TRILHAS, getTrilha } from './trilhas'
import { AULAS, getAula, aulasPorArea } from './aulas'
import { FAQS } from './faq'
import { BONUS } from './bonus'
import { hrefTrilhaValido } from '@/lib/trilhas'
import { buildEmbedUrl } from '@/lib/video'
import { agruparFaq } from '@/lib/faq'
import { getBonus } from '@/lib/bonus'

// Invariantes do conteúdo estático (§24 do roadmap): previnem link quebrado e
// dados incompletos sem custo de runtime. Puro — só lê `src/content`.

// Rotas que realmente existem no app hoje. Ao adicionar uma tela nova, some-a
// aqui junto com o `href` correspondente em AREAS.
const ROTAS_EXISTENTES = new Set(['/diagnostico', '/biblioteca', '/gerador', '/checklist', '/diario', '/plano', '/trilhas', '/bonus'])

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

describe('trilhas por situação', () => {
  const microSlugs = new Set(MICRO_DESAFIOS.map((m) => m.slug))

  it('tem 5 trilhas', () => {
    expect(TRILHAS).toHaveLength(5)
  })

  it('tem slugs únicos e não-vazios', () => {
    const slugs = TRILHAS.map((t) => t.slug)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('tem campos essenciais preenchidos e ao menos um passo', () => {
    for (const t of TRILHAS) {
      expect(t.situacao.trim()).not.toBe('')
      expect(t.nome.trim()).not.toBe('')
      expect(t.resumo.trim()).not.toBe('')
      expect(t.passos.length).toBeGreaterThan(0)
    }
  })

  it('cada passo tem texto e aponta para uma rota real (sem link morto)', () => {
    for (const t of TRILHAS) {
      for (const p of t.passos) {
        expect(p.titulo.trim()).not.toBe('')
        expect(p.descricao.trim()).not.toBe('')
        expect(
          hrefTrilhaValido(p.href, microSlugs),
          `href inválido na trilha "${t.slug}": ${p.href}`,
        ).toBe(true)
      }
    }
  })

  it('resolve cada slug por getTrilha', () => {
    for (const t of TRILHAS) {
      expect(getTrilha(t.slug)).toBe(t)
    }
  })
})

describe('aulas em vídeo', () => {
  const areasValidas = new Set(['como-usar', 'fundamentos', 'seguranca'])

  it('tem slugs únicos e não-vazios', () => {
    const slugs = AULAS.map((a) => a.slug)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('toda aula tem videoId não-vazio (a máquina nunca fica sem destino)', () => {
    for (const a of AULAS) {
      expect(a.videoId.trim(), `aula "${a.slug}" sem videoId`).not.toBe('')
    }
  })

  it('todo videoId gera uma URL de embed válida', () => {
    for (const a of AULAS) {
      expect(() => buildEmbedUrl(a.provider, a.videoId)).not.toThrow()
    }
  })

  it('tem campos essenciais preenchidos e área conhecida', () => {
    for (const a of AULAS) {
      expect(a.titulo.trim()).not.toBe('')
      expect(a.descricao.trim()).not.toBe('')
      expect(areasValidas.has(a.area), `aula "${a.slug}" com área inválida: ${a.area}`).toBe(true)
    }
  })

  it('cobre as três áreas de aulas (1 Como usar, 2 Fundamentos, 6 Segurança)', () => {
    for (const area of areasValidas) {
      expect(aulasPorArea(area as 'como-usar').length, `área "${area}" sem aulas`).toBeGreaterThan(0)
    }
  })

  it('resolve cada slug por getAula', () => {
    for (const a of AULAS) {
      expect(getAula(a.slug)).toBe(a)
    }
  })

  it('nenhuma aula está gravada ainda — produção mostra "em breve"', () => {
    // Enquanto os vídeos reais não existem, toda aula é placeholder. Ao gravar,
    // vire `gravada: true` na aula correspondente e este teste passa a excluí-la.
    expect(AULAS.every((a) => a.gravada === false)).toBe(true)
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

  it('home de lançamento não tem nenhum card "em-breve" (US-014)', () => {
    // Ao lançar, toda área da home está disponível. Aulas em vídeo só voltam
    // como card quando gravadas (com rota); até lá ficam fora de AREAS.
    const emBreve = AREAS.filter((a) => a.status === 'em-breve').map((a) => a.titulo)
    expect(emBreve, `cards em-breve pendurados: ${emBreve.join(', ')}`).toEqual([])
  })
})

describe('FAQ', () => {
  it('tem ids únicos e no formato slug', () => {
    const ids = FAQS.map((f) => f.id)
    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9-]+$/)
    }
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('tem pergunta e resposta não-vazias em cada item', () => {
    for (const f of FAQS) {
      expect(f.pergunta.trim(), `FAQ "${f.id}" sem pergunta`).not.toBe('')
      expect(f.resposta.trim(), `FAQ "${f.id}" sem resposta`).not.toBe('')
    }
  })

  it('agruparFaq não descarta nenhuma pergunta', () => {
    const total = agruparFaq(FAQS).reduce((n, g) => n + g.itens.length, 0)
    expect(total).toBe(FAQS.length)
  })

  it('cobre o guardrail de marca e a limitação real de senha', () => {
    const ids = new Set(FAQS.map((f) => f.id))
    expect(ids.has('quando-nao-insistir'), 'falta a pergunta do "não insistir"').toBe(true)
    expect(ids.has('esqueci-senha'), 'falta a pergunta da limitação de senha').toBe(true)
  })
})

describe('bônus', () => {
  it('tem slugs únicos e no formato slug', () => {
    const slugs = BONUS.map((b) => b.slug)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('tem título e descrição não-vazios', () => {
    for (const b of BONUS) {
      expect(b.titulo.trim(), `bônus "${b.slug}" sem título`).not.toBe('')
      expect(b.descricao.trim(), `bônus "${b.slug}" sem descrição`).not.toBe('')
    }
  })

  it('todo bônus tem destino válido conforme o tipo (sem material sem conteúdo)', () => {
    for (const b of BONUS) {
      if (b.tipo === 'texto') {
        expect(b.corpo && b.corpo.length > 0, `bônus texto "${b.slug}" sem corpo`).toBe(true)
        for (const paragrafo of b.corpo ?? []) {
          expect(paragrafo.trim(), `bônus "${b.slug}" com parágrafo vazio`).not.toBe('')
        }
      } else {
        expect(b.href, `bônus link "${b.slug}" sem href`).toBeDefined()
        expect(
          ROTAS_EXISTENTES.has(b.href!),
          `bônus link "${b.slug}" aponta para rota inexistente: ${b.href}`,
        ).toBe(true)
      }
    }
  })

  it('resolve cada slug por getBonus', () => {
    for (const b of BONUS) {
      expect(getBonus(BONUS, b.slug)).toBe(b)
    }
  })
})
