import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { GeradorForm } from '@/components/gerador-form'

export default async function GeradorPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <PageHeading>Gerador de Frases</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Monte a mensagem certa para o momento: escolha as opções e receba 3 frases, com orientação de envio e um alerta do que evitar.
        </p>
      </div>

      <GeradorForm />
    </div>
  )
}
