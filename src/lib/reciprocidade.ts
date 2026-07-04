// Lógica pura do Diário de Reciprocidade (Regra 1/3): recebe as entradas e
// devolve o padrão. Tipos próprios (não importa Prisma) — os valores batem com
// os enums do schema. Guardrail de marca: quando ela puxa quase tudo e as
// respostas são frias, a orientação é recolher a energia, não insistir.

export type Iniciativa = 'ELA' | 'ELE'
export type Qualidade = 'POSITIVA' | 'NEUTRA' | 'NEGATIVA'

export interface EntradaReciprocidade {
  initiator: Iniciativa
  quality: Qualidade
}

export type PadraoVeredito =
  | 'poucos-dados'
  | 'reciproco'
  | 'desequilibrado'
  | 'voce-investe-demais'

export interface PadraoReciprocidade {
  total: number
  /** % das interações puxadas por ela (0–100). */
  iniciativaElaPct: number
  /** Média de qualidade em [-1, 1] (POSITIVA=1, NEUTRA=0, NEGATIVA=-1). */
  qualidadeMedia: number
  veredito: PadraoVeredito
  titulo: string
  mensagem: string
}

const MIN_ENTRADAS = 3
const QUALIDADE_VALOR: Record<Qualidade, number> = { POSITIVA: 1, NEUTRA: 0, NEGATIVA: -1 }

const TEXTO: Record<Exclude<PadraoVeredito, 'poucos-dados'>, { titulo: string; mensagem: string }> = {
  reciproco: {
    titulo: 'Padrão recíproco',
    mensagem:
      'A iniciativa está equilibrada e as respostas dele têm qualidade. Continue leve, no seu tempo — há troca de verdade dos dois lados.',
  },
  desequilibrado: {
    titulo: 'Padrão desequilibrado',
    mensagem:
      'Você tem puxado mais do que ele, ou as respostas andam mornas. Recue um pouco a iniciativa e observe se ele preenche o espaço. Reciprocidade não se implora — se percebe.',
  },
  'voce-investe-demais': {
    titulo: 'Você está investindo demais',
    mensagem:
      'Você puxa quase tudo e recebe frieza em troca. Insistir aqui custa a sua autoestima e não muda o resultado. Recolha a energia e coloque onde há reciprocidade.',
  },
}

export function analisarReciprocidade(entradas: EntradaReciprocidade[]): PadraoReciprocidade {
  const total = entradas.length

  if (total < MIN_ENTRADAS) {
    return {
      total,
      iniciativaElaPct: 0,
      qualidadeMedia: 0,
      veredito: 'poucos-dados',
      titulo: 'Poucos registros ainda',
      mensagem: `Registre ao menos ${MIN_ENTRADAS} interações para o padrão aparecer com clareza.`,
    }
  }

  const ela = entradas.filter((e) => e.initiator === 'ELA').length
  const iniciativaElaPct = Math.round((ela / total) * 100)
  const qualidadeMedia =
    entradas.reduce((soma, e) => soma + QUALIDADE_VALOR[e.quality], 0) / total

  let veredito: Exclude<PadraoVeredito, 'poucos-dados'>
  if (iniciativaElaPct >= 70 && qualidadeMedia < 0) {
    veredito = 'voce-investe-demais'
  } else if (iniciativaElaPct >= 65 || qualidadeMedia < 0) {
    veredito = 'desequilibrado'
  } else {
    veredito = 'reciproco'
  }

  return { total, iniciativaElaPct, qualidadeMedia, veredito, ...TEXTO[veredito] }
}
