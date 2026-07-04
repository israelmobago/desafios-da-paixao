import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'

export default async function DashboardPage() {
  const user = await requireUser()

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div>
        <PageHeading>Painel</PageHeading>
        <p className="mt-0.5 text-[13px] text-subtle">
          Logado como {user.email}
        </p>
      </div>

      <div className="card-glass p-5">
        <p className="text-[13px] text-muted-foreground">
          Este é um placeholder — construa a home do seu app aqui.
        </p>
      </div>
    </div>
  )
}
