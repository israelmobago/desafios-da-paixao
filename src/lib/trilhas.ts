// Lógica pura das Trilhas (Regra 1/3): valida se o destino de um passo aponta
// para uma rota real do app. Sem imports de infra; os slugs de micro-desafio
// entram por parâmetro (injeção), então a lib não acopla ao conteúdo e o teste
// não precisa carregar `src/content`.

// Rotas fixas que um passo de trilha pode apontar hoje. Ao abrir uma tela nova
// que as trilhas referenciem (ex.: /aulas no Slice D), some-a aqui.
export const ROTAS_FIXAS_TRILHA = [
  '/diagnostico',
  '/biblioteca',
  '/gerador',
  '/checklist',
  '/diario',
  '/plano',
] as const

export function hrefTrilhaValido(href: string, microDesafioSlugs: ReadonlySet<string>): boolean {
  if ((ROTAS_FIXAS_TRILHA as readonly string[]).includes(href)) return true
  const m = /^\/biblioteca\/([a-z0-9-]+)$/.exec(href)
  return m ? microDesafioSlugs.has(m[1]) : false
}
