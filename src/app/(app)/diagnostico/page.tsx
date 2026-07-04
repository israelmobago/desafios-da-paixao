import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { DiagnosticoQuiz } from '@/components/diagnostico-quiz'

export default async function DiagnosticoPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <PageHeading>Diagnóstico da Situação</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Responda com sinceridade. No fim, você descobre se é hora de estimular conexão, agir com cautela ou não insistir.
        </p>
      </div>

      <DiagnosticoQuiz />
    </div>
  )
}
