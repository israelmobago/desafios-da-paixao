import { requireAdmin } from '@/lib/auth-actions'
import { listUsers } from '@/server/admin-users'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeading } from '@/components/ui/page-heading'
import { CreateUserForm } from './CreateUserForm'
import { DeleteUserButton } from './DeleteUserButton'
import { ResetPasswordButton } from './ResetPasswordButton'

export default async function AdminUsuariosPage() {
  const admin = await requireAdmin()
  const users = await listUsers()

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeading>Usuários</PageHeading>

      <Card>
        <CardHeader>
          <CardTitle className="text-base text-muted-foreground">Criar usuário</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateUserForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base text-muted-foreground">
            Usuários cadastrados ({users.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-border">
            {users.map((u) => {
              const isSelf = u.id === admin.id
              return (
                <li key={u.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {u.email}
                      {isSelf && <span className="ml-2 text-xs text-subtle">(você)</span>}
                    </p>
                    <p className="text-xs text-subtle">
                      Criado em {new Date(u.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <ResetPasswordButton userId={u.id} email={u.email} />
                    {!isSelf && <DeleteUserButton userId={u.id} email={u.email} />}
                  </div>
                </li>
              )
            })}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
