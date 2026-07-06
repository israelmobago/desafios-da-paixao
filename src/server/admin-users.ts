import { createAdminClient } from '@/lib/supabase/admin'
import { requireAdmin } from '@/lib/auth-actions'
import { canDeleteUser } from '@/lib/admin-users'

// Operações privilegiadas de gestão de usuários. TODAS reforçam requireAdmin no
// servidor (a UI nunca é a fronteira). Server-only via dependência de
// supabase/admin (que tem o guard) — nunca importar em componente client.
export type AdminUserRow = {
  id: string
  email: string
  createdAt: string
  lastSignInAt: string | null
}

export async function listUsers(): Promise<AdminUserRow[]> {
  await requireAdmin()
  const admin = createAdminClient()
  const { data, error } = await admin.auth.admin.listUsers()
  if (error) throw new Error(error.message)
  return data.users.map((u) => ({
    id: u.id,
    email: u.email ?? '',
    createdAt: u.created_at,
    lastSignInAt: u.last_sign_in_at ?? null,
  }))
}

export async function createUser(email: string, password: string): Promise<void> {
  await requireAdmin()
  const admin = createAdminClient()
  // email_confirm: true → usuário já confirmado, entra por senha sem receber e-mail.
  const { error } = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  if (error) throw new Error(error.message)
}

// Redefine a senha de um usuário existente (recuperação sem e-mail). O admin
// entrega a senha nova por fora (WhatsApp/DM). Reforça requireAdmin no servidor.
export async function resetUserPassword(targetUserId: string, newPassword: string): Promise<void> {
  await requireAdmin()
  const admin = createAdminClient()
  const { error } = await admin.auth.admin.updateUserById(targetUserId, { password: newPassword })
  if (error) throw new Error(error.message)
}

export async function deleteUser(targetUserId: string): Promise<void> {
  const adminUser = await requireAdmin()
  if (!canDeleteUser(targetUserId, adminUser.id)) {
    throw new Error('Não é possível deletar este usuário.')
  }
  // Se seus models Prisma tiverem dados por usuário, purgue-os aqui antes do
  // auth user (evita órfãos) — ex.: `await prisma.$transaction([...])`.
  const admin = createAdminClient()
  const { error } = await admin.auth.admin.deleteUser(targetUserId)
  if (error) throw new Error(error.message)
}
