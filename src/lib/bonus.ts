import type { Bonus } from '@/content/types'

/**
 * Resolve um material bônus pelo slug. Pura e com a lista injetada (Regra 3):
 * a tela passa o catálogo, o teste passa um fixture. Retorna `undefined` quando
 * o slug não existe — a rota de detalhe usa isso para chamar `notFound()`.
 */
export function getBonus(bonuses: Bonus[], slug: string): Bonus | undefined {
  return bonuses.find((b) => b.slug === slug)
}
