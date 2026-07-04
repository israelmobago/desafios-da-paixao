import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { ChecklistQuiz } from '@/components/checklist-quiz'

export const metadata: Metadata = {
  title: 'Checklist antes de enviar — Desafios da Paixão',
  description: 'Sete perguntas rápidas para saber se a mensagem sai por estratégia ou ansiedade.',
}

export default async function ChecklistPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <PageHeading>Checklist antes de enviar</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Antes de mandar aquela mensagem, responda com sinceridade. No fim, você descobre se é hora
          de enviar, reescrever ou esperar.
        </p>
      </div>

      <ChecklistQuiz />
    </div>
  )
}
