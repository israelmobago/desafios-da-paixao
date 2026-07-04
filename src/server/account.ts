import { requireUser } from '@/lib/auth-actions'
import { createAdminClient } from '@/lib/supabase/admin'
import { prisma } from '@/lib/prisma'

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
