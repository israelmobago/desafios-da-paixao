import type { Faq, FaqCategoria } from '@/content/types'

/** Rótulo e ordem de exibição de cada categoria da FAQ (fonte única da ordem). */
export const FAQ_CATEGORIAS: { categoria: FaqCategoria; titulo: string }[] = [
  { categoria: 'sobre', titulo: 'Sobre o app' },
  { categoria: 'acesso', titulo: 'Acesso & conta' },
  { categoria: 'privacidade', titulo: 'Privacidade' },
  { categoria: 'seguranca', titulo: 'Segurança emocional' },
]

export interface GrupoFaq {
  categoria: FaqCategoria
  titulo: string
  itens: Faq[]
}

/**
 * Agrupa as perguntas por categoria, na ordem canônica de FAQ_CATEGORIAS,
 * preservando a ordem de entrada dentro de cada grupo. Pura: recebe a lista,
 * devolve os grupos. Categorias sem itens são omitidas e **nenhuma pergunta é
 * descartada** — a soma dos itens dos grupos é igual ao tamanho da entrada.
 */
export function agruparFaq(faqs: Faq[]): GrupoFaq[] {
  return FAQ_CATEGORIAS.map(({ categoria, titulo }) => ({
    categoria,
    titulo,
    itens: faqs.filter((f) => f.categoria === categoria),
  })).filter((grupo) => grupo.itens.length > 0)
}
