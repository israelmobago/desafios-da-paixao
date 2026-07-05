import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, ArrowUpRight, ArrowRight } from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { BONUS } from '@/content/bonus'

export const metadata: Metadata = {
  title: 'Bônus — Desafios da Paixão',
  description: 'Materiais extras: roteiros, guias rápidos e atalhos para aproveitar mais o app.',
}

export default async function BonusPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <PageHeading>Bônus</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Materiais extras para aproveitar mais o app — leia com calma, no seu tempo.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {BONUS.map((bonus) => {
          const href = bonus.tipo === 'texto' ? `/bonus/${bonus.slug}` : bonus.href!
          const Icon = bonus.tipo === 'texto' ? BookOpen : ArrowUpRight

          return (
            <Link key={bonus.slug} href={href} className="block">
              <div className="card-glass h-full p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <ArrowRight className="h-4 w-4 text-subtle" />
                </div>
                <h2 className="mt-3 font-heading text-[15px] font-semibold text-foreground">
                  {bonus.titulo}
                </h2>
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                  {bonus.descricao}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
