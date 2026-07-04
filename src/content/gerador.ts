// Dados do Gerador de Frases (Área 5 — Ferramenta 1).
// A seleção pura (gerarFrases) vive em src/lib/gerador.ts.

export interface Opcao {
  value: string
  label: string
}

export const SITUACOES: Opcao[] = [
  { value: 'ex', label: 'Ex' },
  { value: 'ficante', label: 'Ficante' },
  { value: 'namorado', label: 'Namorado' },
  { value: 'marido', label: 'Marido' },
  { value: 'crush', label: 'Crush' },
]

export const ESTADOS: Opcao[] = [
  { value: 'frio', label: 'Frio' },
  { value: 'distante', label: 'Distante' },
  { value: 'interessado', label: 'Interessado' },
  { value: 'confuso', label: 'Confuso' },
  { value: 'sumido', label: 'Sumido' },
]

export const OBJETIVOS: Opcao[] = [
  { value: 'reconquistar', label: 'Reconquistar' },
  { value: 'aproximar', label: 'Me aproximar' },
  { value: 'definir', label: 'Definir a intenção' },
  { value: 'limite', label: 'Impor um limite' },
  { value: 'conexao', label: 'Aumentar a conexão' },
]

export const TONS: Opcao[] = [
  { value: 'leve', label: 'Leve' },
  { value: 'direto', label: 'Direto' },
  { value: 'carinhoso', label: 'Carinhoso' },
  { value: 'misterioso', label: 'Misterioso' },
  { value: 'firme', label: 'Firme' },
]

/** Pool com um conjunto `default` obrigatório e variações opcionais por tom. */
type Pool = { default: string[] } & Partial<Record<string, string[]>>

// Frases indexadas por objetivo (chave principal) e tom (variação). Sempre há um
// `default`; combinações sem tom específico caem no default.
export const FRASES: Record<string, Pool> = {
  reconquistar: {
    default: [
      'Tenho pensado com mais calma sobre algumas coisas. Não te mando isso para pressionar, só para reconhecer.',
      'Acho que hoje eu consigo olhar para tudo com mais maturidade.',
      'Lembrei de nós dois por causa de [situação]. Foi uma lembrança boa.',
    ],
    leve: [
      'Passei por uma coisa hoje que me lembrou você. Foi uma lembrança boa.',
      'Vi [algo específico] e lembrei de você na hora. Espero que esteja bem.',
      'Hoje me veio uma memória nossa do nada. Foi leve lembrar.',
    ],
    direto: [
      'Tenho pensado sobre a gente com mais calma. Queria só reconhecer isso, sem pressão.',
      'Não quero voltar para a mesma dinâmica de antes. Se algum dia houver conversa, precisa ser diferente.',
      'Acho que hoje consigo olhar para o que houve com mais maturidade.',
    ],
    carinhoso: [
      'Lembrei de você hoje e foi uma lembrança boa. Espero que esteja bem de verdade.',
      'Tem coisas nossas que eu ainda guardo com carinho, sem cobrança nenhuma.',
      'Passei por [situação] e pensei em você. Só queria que soubesse.',
    ],
    firme: [
      'Penso na gente com mais clareza hoje. Mas só faz sentido se for diferente do que era.',
      'Reconheço o que foi bom entre nós. E também reconheço o que eu não quero repetir.',
      'Se um dia a gente conversar de novo, vai precisar ser com mais respeito dos dois lados.',
    ],
  },
  aproximar: {
    default: [
      'Senti que nossa conversa esfriou. Tudo certo por aí?',
      'Lembrei de você hoje por causa de [situação]. Espero que esteja bem.',
      'Gosto de leveza, mas também gosto de reciprocidade.',
    ],
    leve: [
      'Lembrei daquela nossa conversa sobre [tema]. Me fez sorrir.',
      'Vi [algo específico] e pensei em você na hora.',
      'Apareci só para dizer oi e desejar uma boa semana.',
    ],
    carinhoso: [
      'Sinto falta das nossas conversas. Espero que você esteja bem.',
      'Você passou pela minha cabeça hoje e resolvi mandar um oi.',
      'Gosto de quando a gente conversa. Queria que fosse mais vezes.',
    ],
    misterioso: [
      'Aconteceu uma coisa hoje que tem tudo a ver com você. Depois te conto.',
      'Lembrei de você por um motivo específico. Ainda estou decidindo se falo.',
      'Tem uma história que eu preciso te contar. Mas não agora.',
    ],
    direto: [
      'Senti que a gente esfriou e queria retomar. Tudo bem por aí?',
      'Gosto de conversar com você e queria fazer isso mais vezes.',
      'Bora marcar algo qualquer dia desses? Sem grandes planos, só pra trocar ideia.',
    ],
  },
  definir: {
    default: [
      'Eu gosto de leveza, mas também gosto de clareza. O que você está buscando de verdade?',
      'Química é bom, mas eu presto mais atenção em consistência.',
      'Eu funciono melhor com reciprocidade. Quando fica muito solto, eu perco o interesse.',
    ],
    direto: [
      'Eu gosto de clareza. O que você está buscando com isso tudo?',
      'Para mim, atração sozinha não sustenta interesse. Eu presto atenção em intenção.',
      'Gosto de você, mas quero entender se a gente busca a mesma coisa.',
    ],
    firme: [
      'Para mim, algo só continua fazendo sentido quando existe intenção dos dois lados.',
      'Eu não sou muito boa com gente que aparece só quando convém.',
      'Eu presto atenção em atitude, não só em papo bonito.',
    ],
    leve: [
      'Gosto da nossa química, mas não me interesso por algo sem intenção nenhuma.',
      'Sou de leveza, mas também gosto de saber onde estou pisando.',
      'Curto o papo. Só não curto quando fica tudo muito no ar.',
    ],
  },
  limite: {
    default: [
      'Gosto de conversar com você, mas sumiços frequentes me desanimam.',
      'Para mim, interesse precisa ter um mínimo de constância.',
      'Eu prefiro investir energia onde existe reciprocidade.',
    ],
    firme: [
      'Não tenho problema com rotina corrida, mas tenho com falta de clareza.',
      'Eu prefiro investir energia onde existe reciprocidade.',
      'Gosto de você, mas não vou continuar sendo a única puxando isso.',
    ],
    direto: [
      'Sumiços frequentes me desanimam. Eu preferia mais constância.',
      'Interesse, para mim, precisa ter um mínimo de reciprocidade.',
      'Quando fica só do meu lado, eu naturalmente perco a vontade.',
    ],
    carinhoso: [
      'Gosto de você, e é justamente por isso que preciso ser sincera: assim tão solto me desanima.',
      'Não é cobrança, é clareza: eu funciono melhor quando há reciprocidade.',
      'Quero continuar, mas de um jeito em que os dois apareçam.',
    ],
  },
  conexao: {
    default: [
      'Quando você faz isso, eu me sinto mais próxima de você.',
      'Gostei do jeito que você lidou com aquilo. Me passou segurança.',
      'Gosto quando você demonstra sem eu precisar pedir.',
    ],
    carinhoso: [
      'Esse seu cuidado hoje fez diferença para mim.',
      'Quando você se faz presente, eu me sinto muito mais conectada.',
      'Gosto de perceber que você presta atenção nas pequenas coisas.',
    ],
    leve: [
      'Sinto falta de momentos mais presentes entre a gente.',
      'Adoro quando a gente para tudo e só conversa.',
      'Queria mais desses momentos leves com você.',
    ],
    misterioso: [
      'O que faz você se sentir realmente conectado com alguém?',
      'Qual atitude pequena faz você pensar: "essa pessoa é diferente"?',
      'Qual tipo de relação te dá vontade de ficar, e não só passar o tempo?',
    ],
  },
}

// Orientação de envio conforme o estado dele.
export const ORIENTACOES: Record<string, string> = {
  frio: 'Mande uma vez e não fique reenviando. Dê espaço para ele responder no tempo dele.',
  distante:
    'Uma mensagem só. Observe se ele puxa assunto de volta antes de mandar qualquer outra.',
  interessado:
    'Há abertura. Pode ser um pouco mais calorosa, mas mantenha a leveza e não entregue tudo.',
  confuso:
    'Seja clara e curta. Evite textão e deixe a mensagem fácil de responder.',
  sumido:
    'Mande uma única vez e pare. Se ele não responder, não reenvie nem cobre.',
}

// Alerta do "que não fazer" conforme estado (com override de segurança para limite).
export const ALERTAS: Record<string, string> = {
  frio: 'Evite cobrança do tipo "você sumiu, né?". Uma mensagem leve já basta.',
  distante: 'Não faça textão nem mande várias mensagens seguidas esperando resposta.',
  interessado: 'Não pareça disponível demais nem responda tudo na hora. Mantenha o seu valor.',
  confuso: 'Não tente resolver tudo numa mensagem. Clareza curta funciona melhor que explicação longa.',
  sumido: 'Não reenvie se ele não responder e não mande mensagem de cobrança.',
}

export const ALERTA_LIMITE =
  'Comunique o limite sem ameaça e sem drama. Não use isso como teste para ver se ele "corre atrás".'
