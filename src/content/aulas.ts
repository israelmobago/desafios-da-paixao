import type { Lesson } from './types'

// Catálogo das aulas em vídeo (Áreas 1, 2 e 6). Dado estático puro (Regra 1).
// A MÁQUINA existe agora com IDs placeholder do YouTube: nenhuma aula foi
// gravada ainda (`gravada: false`), então a produção mostra "em breve" em vez
// do player. Quando um vídeo for gravado, troque o `videoId` pelo ID real e
// vire `gravada: true` — nenhuma outra mudança é necessária.
//
// Guardrail de marca: a Área 6 (Segurança Emocional) reforça estratégia ≠
// manipulação e "quando não insistir".
export const AULAS: Lesson[] = [
  // Área 1 — Como usar o app
  {
    slug: 'como-usar-visao-geral',
    area: 'como-usar',
    titulo: 'Visão geral: por onde começar',
    descricao: 'Um tour de 5 minutos pelas áreas do app e a ordem que faz sentido seguir.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-como-usar-1',
    gravada: false,
  },
  {
    slug: 'como-usar-rotina',
    area: 'como-usar',
    titulo: 'Como encaixar na sua rotina',
    descricao: 'Um micro-desafio de cada vez: como usar sem virar mais uma obrigação.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-como-usar-2',
    gravada: false,
  },

  // Área 2 — Fundamentos
  {
    slug: 'fundamentos-estrategia',
    area: 'fundamentos',
    titulo: 'Estratégia, não sorte',
    descricao: 'O princípio por trás de tudo: comunicar com intenção em vez de reagir por ansiedade.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-fundamentos-1',
    gravada: false,
  },
  {
    slug: 'fundamentos-reciprocidade',
    area: 'fundamentos',
    titulo: 'Ler a reciprocidade',
    descricao: 'Como enxergar o padrão de quem puxa conversa e o que a resposta dele revela.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-fundamentos-2',
    gravada: false,
  },

  // Área 6 — Segurança Emocional (guardrail: estratégia ≠ manipulação)
  {
    slug: 'seguranca-quando-nao-insistir',
    area: 'seguranca',
    titulo: 'Quando não insistir',
    descricao: 'Bloqueio, pedido de espaço, outra pessoa, desrespeito: os sinais de recolher, não forçar.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-seguranca-1',
    gravada: false,
  },
  {
    slug: 'seguranca-estrategia-nao-manipulacao',
    area: 'seguranca',
    titulo: 'A linha entre estratégia e manipulação',
    descricao: 'Estratégia respeita o não do outro e cuida de você; manipulação força um sim. A diferença na prática.',
    provider: 'youtube',
    videoId: 'PLACEHOLDER-seguranca-2',
    gravada: false,
  },
]

/** Resolve uma aula pelo slug, ou `undefined` se não existir. */
export function getAula(slug: string): Lesson | undefined {
  return AULAS.find((a) => a.slug === slug)
}

/** Aulas de uma área específica, na ordem do catálogo. */
export function aulasPorArea(area: Lesson['area']): Lesson[] {
  return AULAS.filter((a) => a.area === area)
}
