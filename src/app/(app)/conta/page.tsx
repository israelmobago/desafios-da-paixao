import type { Metadata } from 'next'
import { requireUser } from '@/lib/auth-actions'
import { PageHeading } from '@/components/ui/page-heading'
import { DeleteAccountForm } from './DeleteAccountForm'
import { ChangePasswordForm } from './ChangePasswordForm'

export const metadata: Metadata = {
  title: 'Minha conta — Desafios da Paixão',
  description: 'Gerencie seus dados e seu acesso.',
}

export default async function ContaPage() {
  const user = await requireUser()

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <PageHeading>Minha conta</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">Gerencie seus dados e seu acesso.</p>
      </div>

      <section className="card-glass p-4">
        <h2 className="font-heading text-[15px] font-semibold text-foreground">E-mail</h2>
        <p className="mt-1 text-[14px] text-muted-foreground">{user.email}</p>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="font-heading text-[15px] font-semibold text-foreground">Trocar senha</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Defina uma nova senha de acesso. Você continua logada após a troca.
          </p>
        </div>
        <ChangePasswordForm />
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="font-heading text-[15px] font-semibold text-foreground">Excluir conta</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Remove permanentemente sua conta e todos os seus registros (LGPD).
          </p>
        </div>
        <DeleteAccountForm />
      </section>
    </div>
  )
}
