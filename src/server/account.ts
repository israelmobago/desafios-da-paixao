import { requireUser } from '@/lib/auth-actions'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { prisma } from '@/lib/prisma'

// Troca a senha do próprio usuário logado. Invariante: o alvo é SEMPRE a sessão
// (updateUser age sobre o usuário do cookie), nunca um userId de input. O
// requireUser garante que há sessão antes de tentar a troca.
export async function changeOwnPassword(newPassword: string): Promise<void> {
  await requireUser()
  const supabase = await createClient()
  const { error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw new Error(error.message)
}

// Exclusão da própria conta (LGPD). Invariante de autorização: o `userId` vem
// SEMPRE da sessão (requireUser), nunca de input do cliente. Purga os dados do
// usuário numa transação antes de remover o auth user, para não deixar órfãos
// (não há FK cross-schema entre Prisma e `auth.users`).
export async function deleteOwnAccount(): Promise<void> {
  const user = await requireUser()

  await prisma.$transaction([
    prisma.reciprocityEntry.deleteMany({ where: { userId: user.id } }),
    prisma.sevenDayProgress.deleteMany({ where: { userId: user.id } }),
  ])

  const admin = createAdminClient()
  const { error } = await admin.auth.admin.deleteUser(user.id)
  if (error) throw new Error(error.message)
}
