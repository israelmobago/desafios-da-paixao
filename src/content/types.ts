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

/** Provider de vídeo suportado pelo player. Provider-agnóstico por design
 * (a fase paga pode exigir URL assinada de outro host). Ver `src/lib/video.ts`. */
export type VideoProvider = 'youtube'

/** As três áreas de aulas em vídeo do curso (Áreas 1, 2 e 6). */
export type AreaAula = 'como-usar' | 'fundamentos' | 'seguranca'

/** Uma aula em vídeo (Áreas 1/2/6). Dado estático puro — a máquina existe com
 * IDs placeholder até os vídeos reais serem gravados (`gravada: false`). */
export interface Lesson {
  /** slug estável, único no catálogo de aulas. */
  slug: string
  /** área do curso à qual a aula pertence. */
  area: AreaAula
  titulo: string
  /** Uma linha que resume a aula nos cards. */
  descricao: string
  provider: VideoProvider
  /** ID do vídeo no provider. Invariante: nunca vazio (placeholder até gravar). */
  videoId: string
  /** false enquanto é placeholder; vira true quando o vídeo real é gravado.
   * A produção mostra "em breve" para toda aula ainda não gravada. */
  gravada: boolean
}

/** Categorias da FAQ, na ordem em que aparecem na página. */
export type FaqCategoria = 'sobre' | 'acesso' | 'privacidade' | 'seguranca'

/** Uma pergunta frequente. Dado estático puro; a tela é burra (§ Regra 1). */
export interface Faq {
  /** id estável e único (usado como key e âncora). */
  id: string
  categoria: FaqCategoria
  pergunta: string
  resposta: string
}

/** Tipo de material bônus: texto lido no app ou atalho para outra área. */
export type BonusTipo = 'texto' | 'link'

/** Um material bônus (área logada /bonus). Dado estático puro. Invariante:
 * `texto` tem `corpo` não-vazio; `link` tem `href` (rota interna existente). */
export interface Bonus {
  /** slug estável e único no catálogo de bônus. */
  slug: string
  titulo: string
  /** Uma linha que resume o material no card. */
  descricao: string
  tipo: BonusTipo
  /** rota interna do app (quando `tipo === 'link'`). */
  href?: string
  /** parágrafos do material em texto (quando `tipo === 'texto'`). */
  corpo?: string[]
}
