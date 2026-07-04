import {
  FRASES,
  ORIENTACOES,
  ALERTAS,
  ALERTA_LIMITE,
} from '@/content/gerador'

// Lógica pura do Gerador de Frases (Regra 1 do CLAUDE.md): recebe a seleção da
// aluna e devolve 3 frases + orientação + alerta. Sem imports de infra.

export interface Selecao {
  situacao: string
  estado: string
  objetivo: string
  tom: string
}

export interface FrasesGeradas {
  frases: string[]
  orientacao: string
  alerta: string
}

const FALLBACK_ORIENTACAO =
  'Mande uma vez, com leveza, e observe a resposta antes de dar o próximo passo.'
const FALLBACK_ALERTA =
  'Evite cobrança e não pareça disponível demais. Preserve o seu valor.'

/** Escolhe o pool do tom se existir; senão cai no default do objetivo. */
function escolherFrases(objetivo: string, tom: string): string[] {
  const pool = FRASES[objetivo]
  if (!pool) return []
  const base = pool[tom] ?? pool.default
  // Garante sempre 3 frases, completando com o default sem repetir.
  const out = [...base]
  for (const f of pool.default) {
    if (out.length >= 3) break
    if (!out.includes(f)) out.push(f)
  }
  return out.slice(0, 3)
}

export function gerarFrases(sel: Selecao): FrasesGeradas {
  const frases = escolherFrases(sel.objetivo, sel.tom)

  const orientacao = ORIENTACOES[sel.estado] ?? FALLBACK_ORIENTACAO

  // Segurança em primeiro lugar: ao impor limite, o alerta anti-ameaça prevalece.
  const alerta =
    sel.objetivo === 'limite'
      ? ALERTA_LIMITE
      : ALERTAS[sel.estado] ?? FALLBACK_ALERTA

  return { frases, orientacao, alerta }
}
