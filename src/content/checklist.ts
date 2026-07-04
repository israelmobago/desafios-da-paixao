// Dados do "Checklist antes de enviar" (Área 5). Sete perguntas sim/não que
// separam o que sai de ESTRATÉGIA do que sai de ANSIEDADE. A lógica pura de
// avaliação vive em src/lib/checklist.ts. Guardrail de marca: perguntas marcadas
// como `guardrail` são sinais vermelhos — se acesas, a orientação é NÃO enviar.

export type ChecklistId =
  | 'espaco'
  | 'comprometido'
  | 'reenvio'
  | 'cobranca'
  | 'medo'
  | 'leve'
  | 'tranquila'

export interface ChecklistPergunta {
  id: ChecklistId
  texto: string
  /** Qual resposta acende o alerta (sinal de ansiedade ou situação vermelha). */
  alerta: 'sim' | 'nao'
  /** true = sinal vermelho forte (bloqueio/espaço/comprometido) → não enviar. */
  guardrail?: boolean
}

/** Uma resposta ('sim'/'nao') por pergunta. */
export type ChecklistRespostas = Record<ChecklistId, 'sim' | 'nao'>

export const CHECKLIST: ChecklistPergunta[] = [
  {
    id: 'espaco',
    texto: 'Ele pediu espaço, sumiu de propósito ou bloqueou você?',
    alerta: 'sim',
    guardrail: true,
  },
  {
    id: 'comprometido',
    texto: 'Ele está comprometido com outra pessoa?',
    alerta: 'sim',
    guardrail: true,
  },
  {
    id: 'reenvio',
    texto: 'Você já reenviou mensagem ou está checando o celular a cada minuto esperando resposta?',
    alerta: 'sim',
  },
  {
    id: 'cobranca',
    texto: 'A mensagem tem cobrança, indireta ou um textão explicando o que você sente?',
    alerta: 'sim',
  },
  {
    id: 'medo',
    texto: 'Você mandaria essa mensagem mesmo se não estivesse com medo de perdê-lo?',
    alerta: 'nao',
  },
  {
    id: 'leve',
    texto: 'A mensagem é curta e leve, deixando espaço para ele responder?',
    alerta: 'nao',
  },
  {
    id: 'tranquila',
    texto: 'Você fica bem se ele demorar ou simplesmente não responder agora?',
    alerta: 'nao',
  },
]
