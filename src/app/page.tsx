import Link from 'next/link'
import {
  Compass,
  BookHeart,
  MessageCircleHeart,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { Wordmark } from '@/components/ui/wordmark'
import { ThemeToggle } from '@/components/theme-toggle'

// Landing pública: porta de entrada de quem ainda não tem conta. Estática (sem
// dados por usuário). Middleware redireciona quem já está logado ao dashboard.

const DESTAQUES: { titulo: string; descricao: string; icone: LucideIcon }[] = [
  {
    titulo: 'Diagnóstico da situação',
    descricao: 'Descubra em minutos se é hora de agir, ter cautela ou não insistir.',
    icone: Compass,
  },
  {
    titulo: 'Biblioteca de micro-desafios',
    descricao: 'Passo a passo e frases prontas para cada momento da conversa.',
    icone: BookHeart,
  },
  {
    titulo: 'Gerador de frases',
    descricao: 'Escolha situação, estado e objetivo — receba frases sob medida.',
    icone: MessageCircleHeart,
  },
]

export default function LandingPage() {
  return (
    <main className="mesh-bg relative flex-1">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-10 px-5 py-16">
        <header className="text-center">
          <Wordmark className="text-4xl" />
          <h1 className="mt-6 font-heading text-2xl font-bold leading-tight text-foreground sm:text-3xl">
            Converse com mais segurança, leveza e estratégia
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Micro-desafios de conversa para situações amorosas — do primeiro contato ao momento
            de saber quando não insistir. Um passo de cada vez.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/cadastro"
              className={cn(buttonVariants({ size: 'lg' }), 'h-12 w-full text-base')}
            >
              Criar conta grátis
            </Link>
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-12 w-full text-base',
              )}
            >
              Já tenho conta
            </Link>
          </div>
        </header>

        <section aria-label="O que você encontra" className="grid gap-3">
          {DESTAQUES.map(({ titulo, descricao, icone: Icon }) => (
            <div key={titulo} className="card-glass flex gap-3 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h2 className="font-heading text-[15px] font-semibold text-foreground">{titulo}</h2>
                <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{descricao}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="card-glass flex gap-3 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
            <ShieldCheck className="h-[18px] w-[18px]" />
          </span>
          <p className="text-[13px] leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">Estratégia, não manipulação.</span>{' '}
            O app orienta a recuar quando há bloqueio, pedido de espaço ou desrespeito — seu
            bem-estar vem primeiro.
          </p>
        </section>

        <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-subtle">
          <Link href="/faq" className="inline-flex items-center gap-1 hover:text-foreground">
            Perguntas frequentes <ArrowRight className="h-3 w-3" />
          </Link>
          <Link href="/privacidade" className="inline-flex items-center gap-1 hover:text-foreground">
            Privacidade <ArrowRight className="h-3 w-3" />
          </Link>
          <Link href="/termos" className="inline-flex items-center gap-1 hover:text-foreground">
            Termos <ArrowRight className="h-3 w-3" />
          </Link>
        </footer>
      </div>
    </main>
  )
}
