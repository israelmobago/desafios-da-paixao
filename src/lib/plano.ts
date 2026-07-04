// Lógica pura do Plano de 7 Dias (Regra 1/3): recebe os dias já concluídos e
// devolve o progresso. Sem imports de infra — os dados vêm de `src/server`.

export const TOTAL_DIAS = 7

export interface ProgressoPlano {
  /** Total de dias da trilha. */
  total: number
  /** Quantos dias distintos (dentro de 1..total) foram concluídos. */
  completos: number
  /** Percentual concluído, arredondado (0–100). */
  pct: number
  /** Menor dia ainda não concluído (o próximo passo); null quando tudo feito. */
  diaAtual: number | null
  concluido: boolean
}

export function resumoPlano(
  diasCompletos: number[],
  totalDias: number = TOTAL_DIAS,
): ProgressoPlano {
  const feitos = new Set(diasCompletos.filter((d) => d >= 1 && d <= totalDias))
  const completos = feitos.size
  const pct = Math.round((completos / totalDias) * 100)

  let diaAtual: number | null = null
  for (let dia = 1; dia <= totalDias; dia++) {
    if (!feitos.has(dia)) {
      diaAtual = dia
      break
    }
  }

  return {
    total: totalDias,
    completos,
    pct,
    diaAtual,
    concluido: completos === totalDias,
  }
}
