import type { AreaCard } from './types'

// Navegação da home. No lançamento todas as áreas estão disponíveis. As aulas em
// vídeo (Como usar / Fundamentos / Segurança Emocional) só voltam como cards quando
// os vídeos forem gravados — junto das rotas /aulas/* (ver US-013). Até lá, ficam
// fora daqui para não pendurar "em breve" na home (US-014).
export const AREAS: AreaCard[] = [
  {
    titulo: 'Diagnóstico da Situação',
    descricao: 'Responda 8 perguntas e descubra se é hora de agir, ter cautela ou não insistir.',
    href: '/diagnostico',
    icone: 'Compass',
    status: 'disponivel',
  },
  {
    titulo: 'Biblioteca de Micro-Desafios',
    descricao: 'Os 7 micro-desafios de conversa, com passo a passo e frases prontas.',
    href: '/biblioteca',
    icone: 'BookHeart',
    status: 'disponivel',
  },
  {
    titulo: 'Gerador de Frases',
    descricao: 'Escolha situação, estado, objetivo e tom — receba 3 frases sob medida.',
    href: '/gerador',
    icone: 'MessageCircleHeart',
    status: 'disponivel',
  },
  {
    titulo: 'Diário de Reciprocidade',
    descricao: 'Registre quem puxa conversa e a qualidade das respostas para enxergar o padrão.',
    href: '/diario',
    icone: 'NotebookPen',
    status: 'disponivel',
  },
  {
    titulo: 'Checklist antes de enviar',
    descricao: 'Sete perguntas rápidas para saber se a mensagem sai por estratégia ou ansiedade.',
    href: '/checklist',
    icone: 'ListChecks',
    status: 'disponivel',
  },
  {
    titulo: 'Plano de 7 Dias',
    descricao: 'Uma trilha diária: diagnóstico, ajuste de postura, primeiros micro-desafios e decisão.',
    href: '/plano',
    icone: 'CalendarDays',
    status: 'disponivel',
  },
  {
    titulo: 'Trilhas por Situação',
    descricao: 'Ele sumiu, reconquistar o ex, algo casual, relação fria e despertar interesse.',
    href: '/trilhas',
    icone: 'Route',
    status: 'disponivel',
  },
  {
    titulo: 'Bônus',
    descricao: 'Materiais extras: roteiros, guias rápidos e atalhos para aproveitar mais o app.',
    href: '/bonus',
    icone: 'Gift',
    status: 'disponivel',
  },
]
