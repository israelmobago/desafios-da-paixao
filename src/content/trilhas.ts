import type { Trilha } from './types'

// Trilhas por Situação (Área 4): cada trilha é uma sequência guiada que liga
// telas que já existem (diagnóstico, biblioteca, gerador, diário...). Conteúdo
// estático puro — a validação de que cada passo aponta para uma rota real vive
// em `src/lib/trilhas.ts` (hrefTrilhaValido) e é checada nas invariantes.
// Guardrail de marca: quando há risco de insistência (ele sumiu / reconquistar),
// o primeiro passo é o Diagnóstico — que segura "não insistir" em sinal vermelho.
export const TRILHAS: Trilha[] = [
  {
    slug: 'ele-sumiu',
    situacao: 'Ele sumiu',
    nome: 'Ele sumiu',
    resumo: 'Ele parou de responder ou some e volta. Como reabrir sem perder o seu valor — e quando recolher.',
    passos: [
      {
        titulo: 'Comece pelo Diagnóstico',
        descricao: 'Antes de mandar qualquer coisa, confira se é hora de agir ou de recolher. Se houver bloqueio ou pedido de espaço, a trilha para aqui.',
        href: '/diagnostico',
      },
      {
        titulo: 'Reabra com o Micro-Desafio da Saudade',
        descricao: 'Uma mensagem leve, sem cobrança nem textão, que reabre a conversa e devolve a bola pra ele.',
        href: '/biblioteca/saudade',
      },
      {
        titulo: 'Se ele voltar frio, use o Limite',
        descricao: 'Se ele responde morno ou some de novo, comunique que percebeu a falta de reciprocidade — sem drama e sem ameaça.',
        href: '/biblioteca/limite',
      },
      {
        titulo: 'Leia o padrão no Diário',
        descricao: 'Registre quem puxa a conversa e a qualidade das respostas. O padrão te mostra se vale seguir ou redirecionar a energia.',
        href: '/diario',
      },
    ],
  },
  {
    slug: 'reconquistar-ex',
    situacao: 'Reconquistar o ex',
    nome: 'Reconquistar o ex',
    resumo: 'Reaproximação depois de um término sem briga grave: reabrir, reconstruir vínculo e aprofundar — no tempo dele e no seu.',
    passos: [
      {
        titulo: 'Confirme o cenário no Diagnóstico',
        descricao: 'Cheque que não há bloqueio, pedido de distância ou uma nova relação. Reconquista só faz sentido em situação verde ou amarela.',
        href: '/diagnostico',
      },
      {
        titulo: 'Reabra com o Micro-Desafio da Saudade',
        descricao: 'Retome o contato por uma memória boa, sem cobrar o passado nem forçar um "vamos conversar".',
        href: '/biblioteca/saudade',
      },
      {
        titulo: 'Reforce o Vínculo',
        descricao: 'Depois de um gesto positivo dele, nomeie o que gostou e como aquilo te aproximou. Reconstrói conexão sem pressa.',
        href: '/biblioteca/vinculo',
      },
      {
        titulo: 'Aprofunde com a Pergunta da Intimidade',
        descricao: 'Quando a conversa já flui e há confiança, uma pergunta aberta reacende a intimidade emocional — sem cobrar futuro.',
        href: '/biblioteca/intimidade-profunda',
      },
    ],
  },
  {
    slug: 'algo-casual',
    situacao: 'Ele só quer algo casual',
    nome: 'De casual a intenção real',
    resumo: 'Ele chama só pro casual ou aparece quando convém. Como puxar a conversa pra intenção — sem pressionar por rótulo.',
    passos: [
      {
        titulo: 'Vire o jogo com a Inversão',
        descricao: 'Sem acusar nem fazer textão, comunique seu padrão e faça uma pergunta calma sobre o que ele busca de verdade.',
        href: '/biblioteca/inversao',
      },
      {
        titulo: 'Se continuar solto, sinalize o Limite',
        descricao: 'Se a dinâmica não muda, deixe claro que você investe onde há reciprocidade — sem punir e sem testar.',
        href: '/biblioteca/limite',
      },
      {
        titulo: 'Ajuste o tom no Gerador',
        descricao: 'Monte a frase sob medida (situação × estado × objetivo × tom) pra dizer o que precisa sem soar dura nem ansiosa.',
        href: '/gerador',
      },
      {
        titulo: 'Acompanhe no Diário',
        descricao: 'Observe se a nova postura muda a atitude dele. O padrão decide se vale continuar.',
        href: '/diario',
      },
    ],
  },
  {
    slug: 'relacao-fria',
    situacao: 'A relação esfriou',
    nome: 'Reacender a relação',
    resumo: 'Vocês estão juntos, mas a conexão esfriou. Como reacender presença e intimidade sem cobrança.',
    passos: [
      {
        titulo: 'Reacenda com o Vínculo',
        descricao: 'Reconheça uma atitude positiva dele e diga como te fez sentir. Reforço genuíno reaproxima mais que cobrança.',
        href: '/biblioteca/vinculo',
      },
      {
        titulo: 'Recrie presença com a Cleópatra',
        descricao: 'Traga de volta leveza, humor e um toque de mistério — sair do piloto automático da rotina.',
        href: '/biblioteca/cleopatra',
      },
      {
        titulo: 'Reconecte com a Pergunta da Intimidade',
        descricao: 'Uma pergunta aberta reabre a conversa emocional que a rotina foi apagando.',
        href: '/biblioteca/intimidade-profunda',
      },
      {
        titulo: 'Acompanhe a reciprocidade no Diário',
        descricao: 'Registre as trocas pra enxergar se o reacendimento é dos dois lados.',
        href: '/diario',
      },
    ],
  },
  {
    slug: 'despertar-interesse',
    situacao: 'Despertar interesse',
    nome: 'Despertar interesse (início / flerte)',
    resumo: 'Conversa nova ou flerte morno. Como criar curiosidade e presença marcante — por estratégia, não ansiedade.',
    passos: [
      {
        titulo: 'Crie curiosidade',
        descricao: 'Uma afirmação incompleta que deixa ele com vontade de perguntar mais — e continua só se ele puxar.',
        href: '/biblioteca/curiosidade',
      },
      {
        titulo: 'Marque presença com a Cleópatra',
        descricao: 'Personalidade, um elogio específico e uma provocação leve pra sair do lugar de "só mais uma conversa".',
        href: '/biblioteca/cleopatra',
      },
      {
        titulo: 'Cheque no Checklist antes de enviar',
        descricao: 'Sete perguntas rápidas pra garantir que a mensagem sai por estratégia e leveza, não por ansiedade.',
        href: '/checklist',
      },
      {
        titulo: 'Ajuste a frase no Gerador',
        descricao: 'Receba 3 frases sob medida pro seu momento e tom.',
        href: '/gerador',
      },
    ],
  },
]

export function getTrilha(slug: string): Trilha | undefined {
  return TRILHAS.find((t) => t.slug === slug)
}
