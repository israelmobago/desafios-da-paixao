import type { Respostas } from '@/content/diagnostico'

// Lógica pura do Diagnóstico (Regra 1 do CLAUDE.md): recebe respostas, retorna
// classificação. Sem imports de Prisma/Supabase/fetch.

export type Cor = 'verde' | 'amarelo' | 'vermelho'

export interface Resultado {
  cor: Cor
  titulo: string
  mensagem: string
  orientacoes: string[]
  /** Micro-desafios sugeridos (slugs) para a situação. */
  sugestoes: string[]
}

// Gatilhos que forçam situação vermelha ("não insistir"), na ordem de prioridade
// da mensagem exibida. Cada um mapeia para o motivo mostrado à aluna.
const GATILHOS_VERMELHOS: { quando: (r: Respostas) => boolean; motivo: string }[] = [
  {
    quando: (r) => r.desrespeito === 'sim',
    motivo: 'Houve desrespeito, humilhação, ameaça ou bloqueio.',
  },
  {
    quando: (r) => r.comprometido === 'sim',
    motivo: 'Ele está comprometido com outra pessoa.',
  },
  {
    quando: (r) => r.pediuEspaco === 'sim',
    motivo: 'Ele pediu espaço ou distância.',
  },
  {
    quando: (r) => r.reciprocidade === 'nao' && r.iniciativa === 'eu',
    motivo: 'Há falta clara de interesse: você puxa tudo e não há reciprocidade.',
  },
]

function pontuar(r: Respostas): number {
  let p = 0
  if (r.reciprocidade === 'sim') p += 2
  else if (r.reciprocidade === 'asvezes') p += 1

  if (r.iniciativa === 'ele' || r.iniciativa === 'equilibrado') p += 2

  if (r.proximidade === 'proximo') p += 2
  else if (r.proximidade === 'frio' || r.proximidade === 'distante') p += 1

  return p
}

export function classificar(r: Respostas): Resultado {
  const gatilho = GATILHOS_VERMELHOS.find((g) => g.quando(r))
  if (gatilho) {
    return {
      cor: 'vermelho',
      titulo: 'Situação vermelha — a orientação é não insistir',
      mensagem: `${gatilho.motivo} Insistir aqui custa sua autoestima e não muda o resultado. Estratégia não é perseguir — é preservar seu valor e recolocar sua energia onde há reciprocidade.`,
      orientacoes: [
        'Não procure, não reenvie mensagens e não cobre.',
        'Se ele bloqueou ou pediu distância, respeite — sem exceção.',
        'Reforce sua rotina, sua rede e o que te faz bem fora dessa relação.',
        'Reavalie em algumas semanas, só se algo mudar de forma concreta e respeitosa.',
      ],
      sugestoes: [],
    }
  }

  const p = pontuar(r)
  if (p >= 4) {
    return {
      cor: 'verde',
      titulo: 'Situação verde — há reciprocidade, vale estimular conexão',
      mensagem:
        'Existe abertura e troca dos dois lados. É um bom momento para aprofundar conexão com leveza, sem forçar o ritmo.',
      orientacoes: [
        'Estimule a conexão com micro-desafios leves.',
        'Mantenha reciprocidade: não seja a única fazendo esforço.',
        'Avance um passo de cada vez e observe a resposta dele.',
      ],
      sugestoes: ['vinculo', 'cleopatra', 'intimidade-profunda'],
    }
  }

  return {
    cor: 'amarelo',
    titulo: 'Situação amarela — interesse instável, aja com cautela',
    mensagem:
      'Há interesse, mas ele é inconstante. Dá para agir, desde que com leveza e observando a reciprocidade antes de investir mais.',
    orientacoes: [
      'Aja com cautela: uma mensagem por vez e observe a resposta.',
      'Priorize testar reciprocidade antes de aprofundar.',
      'Se o padrão for você puxar e ele sumir, comunique seu limite.',
    ],
    sugestoes: ['saudade', 'curiosidade', 'inversao', 'limite'],
  }
}
