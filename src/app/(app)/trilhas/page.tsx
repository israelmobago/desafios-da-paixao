import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { StatusPill } from '@/components/ui/status-pill'
import { TRILHAS } from '@/content/trilhas'

export const metadata: Metadata = {
  title: 'Trilhas por Situação — Desafios da Paixão',
  description: 'Sequências guiadas para cada situação: ele sumiu, reconquistar o ex, algo casual, relação fria e despertar interesse.',
}

export default async function TrilhasPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <PageHeading>Trilhas por Situação</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Cada trilha é um passo a passo que junta diagnóstico, micro-desafios e ferramentas para a sua
          situação — no seu tempo, sempre por estratégia e nunca por insistência.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {TRILHAS.map((trilha) => (
          <Link key={trilha.slug} href={`/trilhas/${trilha.slug}`} className="block">
            <div className="card-glass h-full p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-start justify-between gap-2">
                <StatusPill tone="brand">{trilha.situacao}</StatusPill>
                <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
              </div>
              <h2 className="mt-2 font-heading text-[15px] font-semibold text-foreground">
                {trilha.nome}
              </h2>
              <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">{trilha.resumo}</p>
              <p className="mt-2 text-[12px] text-subtle">{trilha.passos.length} passos</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
