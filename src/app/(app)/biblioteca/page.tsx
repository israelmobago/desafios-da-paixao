import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { MicroDesafioCard } from '@/components/micro-desafio-card'
import { MICRO_DESAFIOS } from '@/content/micro-desafios'

export const metadata: Metadata = {
  title: 'Biblioteca de Micro-Desafios — Desafios da Paixão',
  description: 'Os 7 micro-desafios de conversa, com passo a passo e frases prontas.',
}

export default async function BibliotecaPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <PageHeading>Biblioteca de Micro-Desafios</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Pequenas ações de comunicação que criam curiosidade, conexão e reciprocidade — sem cobrança.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {MICRO_DESAFIOS.map((desafio) => (
          <MicroDesafioCard key={desafio.slug} desafio={desafio} />
        ))}
      </div>
    </div>
  )
}
