import type { MicroDesafio } from './types'

// Biblioteca dos Micro-Desafios (Área 3). Nomes públicos usam a versão segura;
// o nome comercial fica em `nomeComercial` quando difere.
export const MICRO_DESAFIOS: MicroDesafio[] = [
  {
    slug: 'saudade',
    nome: 'Micro-Desafio da Saudade',
    resumo: 'Reabrir uma conversa com quem se afastou, sem cobrança nem desespero.',
    objetivo:
      'Reabrir uma conversa com alguém que se afastou, sem cobrança, textão ou desespero.',
    quandoUsar: [
      'Ex que ainda responde às vezes.',
      'Ficante que esfriou.',
      'Homem que demonstrava interesse e ficou mais distante.',
      'Relação que terminou sem briga grave.',
    ],
    quandoNaoUsar: [
      'Se ele bloqueou.',
      'Se ele pediu claramente para não ser procurado.',
      'Se houve desrespeito, ameaça ou agressividade.',
      'Se ele está em outro relacionamento.',
    ],
    passoAPasso: [
      'Escolher uma memória leve.',
      'Mandar uma mensagem curta.',
      'Não cobrar resposta.',
      'Observar se ele continua a conversa.',
      'Só avançar se houver reciprocidade.',
    ],
    frases: [
      'Passei por uma coisa hoje que me lembrou você. Foi uma lembrança boa.',
      'Lembrei daquela nossa conversa sobre [tema]. Confesso que me fez sorrir.',
      'Vi [algo específico] e lembrei de você na hora. Espero que sua semana esteja boa.',
      'Hoje me veio uma memória nossa do nada. Foi leve lembrar.',
    ],
    erroComum: {
      errado: 'Você sumiu, né? Achei que você gostasse de mim.',
      melhor: 'Lembrei de você hoje por causa de [situação]. Foi uma lembrança boa.',
    },
  },
  {
    slug: 'cleopatra',
    nome: 'Micro-Desafio da Cleópatra',
    resumo: 'Criar presença emocional: leveza, admiração, mistério e autoconfiança.',
    objetivo:
      'Criar presença emocional, fazendo com que você seja associada a uma sensação marcante: leveza, admiração, mistério e autoconfiança.',
    quandoUsar: [
      'Quando existe conversa ativa.',
      'Quando ele já demonstra algum interesse.',
      'Quando você quer sair do lugar de "só mais uma conversa".',
    ],
    quandoNaoUsar: [
      'Quando não há conversa nenhuma acontecendo.',
      'Quando ele pediu espaço ou sumiu por completo.',
    ],
    passoAPasso: [
      'Mostrar personalidade.',
      'Fazer um elogio específico, sem bajular.',
      'Criar uma pequena provocação leve.',
      'Encerrar sem parecer disponível demais.',
    ],
    frases: [
      'Você tem um jeito interessante de pensar. Ainda estou decidindo se isso é bom ou perigoso.',
      'Gosto quando a conversa não é óbvia. Você às vezes consegue isso.',
      'Você parece confiante, mas quero ver se sustenta isso pessoalmente.',
      'Tem algo em você que chama atenção, mas ainda não decidi se é charme ou problema.',
    ],
    erroComum: {
      errado: 'Responder tudo na hora, se explicar demais e tentar agradar o tempo inteiro.',
      melhor: 'Manter humor e firmeza, sem se justificar e sem responder tudo imediatamente.',
    },
  },
  {
    slug: 'curiosidade',
    nome: 'Micro-Desafio da Curiosidade',
    nomeComercial: 'Micro-Desafio da Obsessão',
    resumo: 'Criar curiosidade e vontade de continuar a conversa.',
    objetivo: 'Criar curiosidade e vontade de continuar conversando.',
    quandoUsar: [
      'Com um homem que está demonstrando interesse inicial.',
      'Em flertes.',
      'Em conversas mornas.',
      'Antes de um convite para sair.',
    ],
    quandoNaoUsar: [
      'Quando não há nenhuma conversa em andamento.',
      'Como forma de manipular ou provocar ansiedade.',
    ],
    passoAPasso: [
      'Fazer uma afirmação incompleta.',
      'Criar curiosidade.',
      'Dar espaço para ele perguntar.',
      'Continuar apenas se ele puxar assunto.',
    ],
    frases: [
      'Você tem uma característica que eu percebi rápido, mas não sei se deveria falar.',
      'Tem uma coisa no seu jeito que entrega muito sobre você.',
      'Acho que você não é tão difícil de ler quanto imagina.',
      'Você parece ser de um tipo específico de homem. Ainda estou confirmando.',
    ],
    respostasSeEle: {
      gatilho: 'Se ele perguntar "o quê?"',
      respostas: [
        'Calma. Ainda estou juntando evidências.',
        'Vou te contar, mas não agora.',
        'Depende. Você aguenta uma opinião sincera?',
      ],
    },
  },
  {
    slug: 'inversao',
    nome: 'Micro-Desafio da Inversão',
    resumo: 'Sair da dinâmica de só dar atenção e puxar a conversa para intenção real.',
    objetivo:
      'Sair de uma dinâmica em que ele só busca atenção, validação ou atração física, e puxar a conversa para intenção, postura e compromisso.',
    quandoUsar: [
      'Quando ele só chama para algo casual.',
      'Quando a conversa está muito superficial.',
      'Quando você quer saber se ele tem intenção real.',
      'Quando ele aparece e desaparece.',
    ],
    quandoNaoUsar: [
      'Como acusação ou textão.',
      'Para pressionar alguém a assumir um compromisso.',
    ],
    passoAPasso: [
      'Não acusar.',
      'Não fazer textão.',
      'Comunicar padrão pessoal.',
      'Fazer uma pergunta direta e calma.',
    ],
    frases: [
      'Eu gosto de leveza, mas também gosto de clareza. O que você está buscando de verdade?',
      'Química é bom, mas eu presto mais atenção em consistência.',
      'Eu funciono melhor com reciprocidade. Quando fica muito solto, eu perco o interesse.',
      'Gosto de conversar com você, mas não sou muito boa com gente que aparece só quando convém.',
    ],
    erroComum: {
      errado: 'Você vai me assumir ou não?',
      melhor:
        'Eu gosto de clareza. Para mim, algo só continua fazendo sentido quando existe intenção dos dois lados.',
    },
  },
  {
    slug: 'vinculo',
    nome: 'Micro-Desafio do Vínculo',
    nomeComercial: 'Disparo de Ocitocina',
    resumo: 'Criar proximidade com reconhecimento, gratidão e vulnerabilidade moderada.',
    objetivo:
      'Criar sensação de proximidade emocional através de reconhecimento, gratidão e vulnerabilidade moderada.',
    quandoUsar: [
      'Em relacionamento.',
      'Em reaproximação.',
      'Depois de um gesto positivo dele.',
      'Quando ele fez algo que merece reforço.',
    ],
    quandoNaoUsar: [
      'Para elogiar o mínimo como se fosse extraordinário.',
      'Como moeda de troca por carinho.',
    ],
    passoAPasso: [
      'Nomear o comportamento positivo.',
      'Dizer como aquilo fez você se sentir.',
      'Reforçar que esse tipo de atitude aproxima.',
      'Não exagerar.',
    ],
    frases: [
      'Gostei do jeito que você lidou com aquilo. Me passou segurança.',
      'Quando você faz isso, eu me sinto mais próxima de você.',
      'Esse seu cuidado hoje fez diferença para mim.',
      'Gosto quando você demonstra sem eu precisar pedir.',
    ],
  },
  {
    slug: 'limite',
    nome: 'Micro-Desafio do Limite',
    nomeComercial: 'Sinal do Abandono',
    resumo: 'Comunicar que você percebeu a falta de reciprocidade — sem drama nem ameaça.',
    objetivo:
      'Comunicar que você percebeu falta de reciprocidade e não pretende continuar investindo sozinha.',
    quandoUsar: [
      'Quando ele some e volta como se nada tivesse acontecido.',
      'Quando ele responde de forma fria.',
      'Quando você está fazendo esforço demais.',
      'Quando existe desequilíbrio claro.',
    ],
    quandoNaoUsar: [
      'Como ameaça.',
      'Para provocar ciúme.',
      'Para punir.',
      'Para testar se ele "corre atrás".',
    ],
    passoAPasso: [
      'Reconhecer a situação sem drama.',
      'Comunicar o impacto.',
      'Dizer o padrão que você deseja.',
      'Dar espaço para ele agir.',
    ],
    frases: [
      'Gosto de conversar com você, mas sumiços frequentes me desanimam.',
      'Para mim, interesse precisa ter um mínimo de constância.',
      'Não tenho problema com rotina corrida, mas tenho com falta de clareza.',
      'Eu prefiro investir energia onde existe reciprocidade.',
    ],
    respostasSeEle: {
      gatilho: 'Se ele disser "você está exagerando"',
      respostas: [
        'Pode ser que a gente veja de formas diferentes. Eu só estou sendo clara sobre o que funciona para mim.',
      ],
    },
  },
  {
    slug: 'intimidade-profunda',
    nome: 'Pergunta da Intimidade Profunda',
    nomeComercial: 'Pergunta da Telepatia Erótica',
    resumo: 'Perguntas que abrem espaço para intimidade emocional, sem pressionar.',
    objetivo:
      'Fazer perguntas que abrem espaço para intimidade emocional, sem invadir, pressionar ou sexualizar a conversa.',
    quandoUsar: [
      'Quando já existe confiança.',
      'Quando a conversa está fluindo.',
      'Em relacionamento.',
      'Em fase de conexão mais profunda.',
    ],
    quandoNaoUsar: [
      'Cedo demais, quando ainda não há confiança.',
      'Para pressionar por definição de futuro.',
    ],
    passoAPasso: [
      'Confirmar que já existe confiança e conversa fluindo.',
      'Escolher uma pergunta aberta, sem cobrança.',
      'Ouvir de verdade a resposta.',
      'Não emendar com pergunta sobre futuro ou compromisso.',
    ],
    frases: [
      'O que faz você se sentir realmente conectado com alguém?',
      'Qual atitude pequena de uma pessoa faz você pensar: "essa pessoa é diferente"?',
      'O que te faz perder o interesse em alguém, mesmo quando existe atração?',
      'Qual tipo de relação te dá vontade de ficar, e não só passar o tempo?',
      'O que você valoriza em uma mulher que quase ninguém percebe?',
    ],
    erroComum: {
      errado: 'Você se imagina casando comigo?',
      melhor: 'O que faz você levar uma relação mais a sério?',
    },
  },
]

export function getMicroDesafio(slug: string): MicroDesafio | undefined {
  return MICRO_DESAFIOS.find((m) => m.slug === slug)
}
