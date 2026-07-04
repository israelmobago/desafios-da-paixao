// Dados do Diagnóstico da Situação Amorosa (Área 1 — Aula 2).
// A lógica de classificação pura vive em src/lib/diagnostico.ts.

export type PerguntaId =
  | 'relacao'
  | 'proximidade'
  | 'iniciativa'
  | 'reciprocidade'
  | 'pediuEspaco'
  | 'comprometido'
  | 'desrespeito'
  | 'objetivo'

export interface Opcao {
  value: string
  label: string
}

export interface Pergunta {
  id: PerguntaId
  texto: string
  opcoes: Opcao[]
}

/** Respostas do questionário — uma opção escolhida por pergunta. */
export type Respostas = Record<PerguntaId, string>

export const PERGUNTAS: Pergunta[] = [
  {
    id: 'relacao',
    texto: 'Quem é ele para você hoje?',
    opcoes: [
      { value: 'ex', label: 'Ex' },
      { value: 'ficante', label: 'Ficante' },
      { value: 'namorado', label: 'Namorado' },
      { value: 'marido', label: 'Marido' },
      { value: 'interesse', label: 'Apenas um interesse' },
    ],
  },
  {
    id: 'proximidade',
    texto: 'Como ele está com você ultimamente?',
    opcoes: [
      { value: 'proximo', label: 'Próximo' },
      { value: 'frio', label: 'Frio' },
      { value: 'distante', label: 'Distante' },
      { value: 'sumido', label: 'Sumido' },
    ],
  },
  {
    id: 'iniciativa',
    texto: 'Quem tem puxado mais conversa?',
    opcoes: [
      { value: 'eu', label: 'Quase sempre eu' },
      { value: 'ele', label: 'Quase sempre ele' },
      { value: 'equilibrado', label: 'Os dois, equilibrado' },
    ],
  },
  {
    id: 'reciprocidade',
    texto: 'Existe reciprocidade nas respostas e atitudes dele?',
    opcoes: [
      { value: 'sim', label: 'Sim' },
      { value: 'asvezes', label: 'Às vezes' },
      { value: 'nao', label: 'Não' },
    ],
  },
  {
    id: 'pediuEspaco',
    texto: 'Ele já pediu espaço ou distância?',
    opcoes: [
      { value: 'nao', label: 'Não' },
      { value: 'sim', label: 'Sim' },
    ],
  },
  {
    id: 'comprometido',
    texto: 'Ele está comprometido com outra pessoa?',
    opcoes: [
      { value: 'nao', label: 'Não' },
      { value: 'sim', label: 'Sim' },
    ],
  },
  {
    id: 'desrespeito',
    texto: 'Houve desrespeito, humilhação, ameaça, agressividade ou bloqueio?',
    opcoes: [
      { value: 'nao', label: 'Não' },
      { value: 'sim', label: 'Sim' },
    ],
  },
  {
    id: 'objetivo',
    texto: 'Qual é o seu objetivo agora?',
    opcoes: [
      { value: 'reconquistar', label: 'Reconquistar' },
      { value: 'reaproximar', label: 'Reaproximar' },
      { value: 'aumentar', label: 'Aumentar o interesse' },
      { value: 'definir', label: 'Definir a relação' },
    ],
  },
]
