import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, Ban, X } from 'lucide-react'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { FraseCard } from '@/components/frase-card'
import { MICRO_DESAFIOS, getMicroDesafio } from '@/content/micro-desafios'

export function generateStaticParams() {
  return MICRO_DESAFIOS.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const desafio = getMicroDesafio(slug)
  if (!desafio) return { title: 'Micro-desafio — Desafios da Paixão' }
  return {
    title: `${desafio.nome} — Desafios da Paixão`,
    description: desafio.resumo,
  }
}

export default async function MicroDesafioPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await requireUser()
  const { slug } = await params
  const desafio = getMicroDesafio(slug)
  if (!desafio) notFound()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/biblioteca"
        className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Biblioteca
      </Link>

      <div>
        <PageHeading>{desafio.nome}</PageHeading>
        {desafio.nomeComercial && (
          <p className="mt-1 text-[12px] text-subtle">
            Também conhecido como “{desafio.nomeComercial}”.
          </p>
        )}
        <p className="mt-2 text-[14px] leading-snug text-muted-foreground">
          {desafio.objetivo}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="card-glass p-4">
          <h3 className="font-heading text-[14px] font-semibold text-success">
            Quando usar
          </h3>
          <ul className="mt-2 space-y-1.5">
            {desafio.quandoUsar.map((item) => (
              <li key={item} className="flex gap-2 text-[13px] text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-glass p-4">
          <h3 className="font-heading text-[14px] font-semibold text-danger">
            Quando não usar
          </h3>
          <ul className="mt-2 space-y-1.5">
            {desafio.quandoNaoUsar.map((item) => (
              <li key={item} className="flex gap-2 text-[13px] text-muted-foreground">
                <Ban className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card-glass p-4">
        <h3 className="font-heading text-[14px] font-semibold text-foreground">
          Passo a passo
        </h3>
        <ol className="mt-3 space-y-2.5">
          {desafio.passoAPasso.map((passo, i) => (
            <li key={passo} className="flex gap-3 text-[13px] text-muted-foreground">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[11px] font-semibold text-brand">
                {i + 1}
              </span>
              {passo}
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-2">
        <h3 className="font-heading text-[14px] font-semibold text-foreground">
          Frases prontas
        </h3>
        <p className="text-[12px] text-subtle">
          Adapte os trechos entre colchetes para a sua situação, sem soar artificial.
        </p>
        <div className="space-y-2">
          {desafio.frases.map((frase) => (
            <FraseCard key={frase} frase={frase} />
          ))}
        </div>
      </div>

      {desafio.respostasSeEle && (
        <div className="space-y-2">
          <h3 className="font-heading text-[14px] font-semibold text-foreground">
            {desafio.respostasSeEle.gatilho}
          </h3>
          <div className="space-y-2">
            {desafio.respostasSeEle.respostas.map((r) => (
              <FraseCard key={r} frase={r} />
            ))}
          </div>
        </div>
      )}

      {desafio.erroComum && (
        <div className="card-glass p-4">
          <h3 className="font-heading text-[14px] font-semibold text-foreground">
            Erro comum
          </h3>
          <div className="mt-3 space-y-3">
            <div className="rounded-xl bg-danger/10 px-3.5 py-3">
              <div className="mb-1 flex items-center gap-1.5 text-[12px] font-medium text-danger">
                <X className="h-3.5 w-3.5" />
                Errado
              </div>
              <p className="text-[13px] leading-snug text-foreground">
                {desafio.erroComum.errado}
              </p>
            </div>
            <div className="rounded-xl bg-success/10 px-3.5 py-3">
              <div className="mb-1 flex items-center gap-1.5 text-[12px] font-medium text-success">
                <Check className="h-3.5 w-3.5" />
                Melhor
              </div>
              <p className="text-[13px] leading-snug text-foreground">
                {desafio.erroComum.melhor}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
