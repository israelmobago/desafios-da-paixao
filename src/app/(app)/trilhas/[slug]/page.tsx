import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { StatusPill } from '@/components/ui/status-pill'
import { TRILHAS, getTrilha } from '@/content/trilhas'

export function generateStaticParams() {
  return TRILHAS.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const trilha = getTrilha(slug)
  if (!trilha) return { title: 'Trilha — Desafios da Paixão' }
  return {
    title: `${trilha.nome} — Desafios da Paixão`,
    description: trilha.resumo,
  }
}

export default async function TrilhaPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await requireUser()
  const { slug } = await params
  const trilha = getTrilha(slug)
  if (!trilha) notFound()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/trilhas"
        className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Trilhas
      </Link>

      <div>
        <StatusPill tone="brand">{trilha.situacao}</StatusPill>
        <PageHeading className="mt-2">{trilha.nome}</PageHeading>
        <p className="mt-2 text-[14px] leading-snug text-muted-foreground">{trilha.resumo}</p>
      </div>

      <ol className="space-y-2">
        {trilha.passos.map((passo, i) => (
          <li key={passo.href + i}>
            <Link href={passo.href} className="block">
              <div className="card-glass p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[13px] font-semibold text-brand">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-[15px] font-semibold text-foreground">{passo.titulo}</h2>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                      {passo.descricao}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
