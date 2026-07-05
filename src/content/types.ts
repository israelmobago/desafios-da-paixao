// Contratos de dados do conteúdo do app. Tudo aqui é dado estático puro —
// sem imports de Prisma, Supabase ou Next. Ver Regra 1/3 do CLAUDE.md.

/** Um micro-desafio da biblioteca (Área 3). */
export interface MicroDesafio {
  /** slug estável usado na URL /biblioteca/[slug] */
  slug: string
  /** Título público (nome seguro). */
  nome: string
  /** Nome comercial/interno, quando difere do público. */
  nomeComercial?: string
  /** Uma linha que resume o desafio nos cards. */
  resumo: string
  objetivo: string
  quandoUsar: string[]
  quandoNaoUsar: string[]
  passoAPasso: string[]
  frases: string[]
  /** Contraste "errado x melhor" para ensinar o tom certo. */
  erroComum?: { errado: string; melhor: string }
  /** Respostas prontas caso ele reaja (ex.: "o quê?", "você está exagerando"). */
  respostasSeEle?: { gatilho: string; respostas: string[] }
}

/** Um dia da trilha do Plano de 7 Dias (Área 5). Dado estático puro. */
export interface DiaPlano {
  /** Número do dia, de 1 a 7. */
  dia: number
  titulo: string
  /** Uma linha com o foco do dia (aparece no card). */
  foco: string
  descricao: string
  /** A ação concreta que fecha o dia. */
  tarefa: string
}

/** Um passo de uma trilha (Área 4): leva a uma tela que já existe no app. */
export interface PassoTrilha {
  titulo: string
  descricao: string
  /** rota destino: rota fixa (ex.: /diagnostico) ou /biblioteca/<slug>. */
  href: string
}

/** Uma trilha por situação (Área 4): sequência guiada de passos. */
export interface Trilha {
  /** slug estável usado na URL /trilhas/[slug]. */
  slug: string
  /** rótulo curto da situação (ex.: "Ele sumiu"). */
  situacao: string
  nome: string
  resumo: string
  passos: PassoTrilha[]
}

/** Card de navegação da home (Áreas do app). */
export interface AreaCard {
  titulo: string
  descricao: string
  /** rota destino; ausente quando o item ainda não está disponível. */
  href?: string
  /** nome do ícone lucide-react (resolvido na UI). */
  icone: string
  status: 'disponivel' | 'em-breve'
}
