import { CHECKLIST, type ChecklistRespostas } from '@/content/checklist'

// Lógica pura do Checklist (Regra 1): recebe as respostas, devolve o veredito.
// Sem imports de infra. Regra dura de marca: qualquer guardrail aceso →
// "esperar" (não enviar), independentemente do resto.

export type Veredito = 'enviar' | 'reescrever' | 'esperar'

export interface ResultadoChecklist {
  veredito: Veredito
  titulo: string
  mensagem: string
  dicas: string[]
}

const ESPERAR_GUARDRAIL: Omit<ResultadoChecklist, 'veredito'> = {
  titulo: 'Não é hora de enviar',
  mensagem:
    'Há um sinal claro de que insistir agora custa o seu valor: bloqueio, pedido de espaço ou ele comprometido com outra pessoa. Estratégia não é perseguir — é recolher a energia e esperar um movimento dele.',
  dicas: [
    'Não reenvie, não cobre e não procure.',
    'Se ele pediu distância ou bloqueou, respeite — sem exceção.',
    'Volte a atenção para você; quem some perde o direito à sua urgência.',
  ],
}

const ESPERAR_ANSIEDADE: Omit<ResultadoChecklist, 'veredito'> = {
  titulo: 'Respire antes de enviar',
  mensagem:
    'A mensagem está saindo mais do medo de perdê-lo do que de estratégia. Enviada assim, ela entrega ansiedade e diminui o seu valor. Espere baixar a urgência antes de mandar.',
  dicas: [
    'Deixe o rascunho de lado por algumas horas.',
    'Se a vontade é de aliviar a sua ansiedade, ainda não é a hora.',
    'Reescreva só quando conseguir enviar sem esperar resposta imediata.',
  ],
}

const REESCREVER: Omit<ResultadoChecklist, 'veredito'> = {
  titulo: 'Quase — reescreva antes',
  mensagem:
    'A intenção é boa, mas a mensagem ainda carrega cobrança, peso ou pressa. Um ajuste deixa ela leve e no controle.',
  dicas: [
    'Tire cobranças e indiretas; encurte o textão.',
    'Deixe um gancho leve e espaço para ele responder.',
    'Fale de você e do momento, não do que ele deixou de fazer.',
  ],
}

const ENVIAR: Omit<ResultadoChecklist, 'veredito'> = {
  titulo: 'Pode enviar',
  mensagem:
    'Essa mensagem sai de estratégia, não de ansiedade: leve, no seu tempo e sem depender da resposta. Mande uma vez e siga a sua vida.',
  dicas: [
    'Envie uma vez só e não fique no aguardo.',
    'Observe se há reciprocidade antes do próximo passo.',
  ],
}

export function avaliarChecklist(respostas: ChecklistRespostas): ResultadoChecklist {
  const guardrailAceso = CHECKLIST.some(
    (p) => p.guardrail && respostas[p.id] === p.alerta,
  )
  if (guardrailAceso) {
    return { veredito: 'esperar', ...ESPERAR_GUARDRAIL }
  }

  const ansiedade = CHECKLIST.filter(
    (p) => !p.guardrail && respostas[p.id] === p.alerta,
  ).length

  if (ansiedade >= 4) return { veredito: 'esperar', ...ESPERAR_ANSIEDADE }
  if (ansiedade >= 2) return { veredito: 'reescrever', ...REESCREVER }
  return { veredito: 'enviar', ...ENVIAR }
}
