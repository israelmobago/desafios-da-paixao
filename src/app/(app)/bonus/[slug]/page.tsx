import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { BONUS } from '@/content/bonus'
import { getBonus } from '@/lib/bonus'

// Só materiais em texto têm página de detalhe; os do tipo "link" levam direto
// à área destino, sem rota própria.
export function generateStaticParams() {
  return BONUS.filter((b) => b.tipo === 'texto').map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const bonus = getBonus(BONUS, slug)
  if (!bonus) return { title: 'Bônus — Desafios da Paixão' }
  return {
    title: `${bonus.titulo} — Desafios da Paixão`,
    description: bonus.descricao,
  }
}

export default async function BonusDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await requireUser()
  const { slug } = await params
  const bonus = getBonus(BONUS, slug)
  // Slug inexistente OU material do tipo "link" (sem detalhe) → não encontrado.
  if (!bonus || bonus.tipo !== 'texto' || !bonus.corpo) notFound()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/bonus"
        className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Bônus
      </Link>

      <div>
        <PageHeading>{bonus.titulo}</PageHeading>
        <p className="mt-2 text-[14px] leading-snug text-muted-foreground">{bonus.descricao}</p>
      </div>

      <article className="card-glass space-y-4 p-5 text-[15px] leading-relaxed text-muted-foreground">
        {bonus.corpo.map((paragrafo, i) => (
          <p key={i}>{paragrafo}</p>
        ))}
      </article>
    </div>
  )
}
