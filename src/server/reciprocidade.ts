import type { ReciprocityInitiator, ReciprocityQuality } from '@prisma/client'
import { requireUser } from '@/lib/auth-actions'
import { prisma } from '@/lib/prisma'

// Diário de Reciprocidade — dados por usuário. Invariante de autorização: o
// `userId` vem SEMPRE da sessão (requireUser), nunca do cliente; todo `where`
// inclui `userId`. Prisma conecta como superusuário (RLS ignorada), então este
// choke point é o controle real.

export async function listReciprocityEntries() {
  const user = await requireUser()
  return prisma.reciprocityEntry.findMany({
    where: { userId: user.id },
    orderBy: { occurredOn: 'desc' },
  })
}

export async function addReciprocityEntry(input: {
  initiator: ReciprocityInitiator
  quality: ReciprocityQuality
  nota?: string | null
}): Promise<void> {
  const user = await requireUser()
  await prisma.reciprocityEntry.create({
    data: {
      userId: user.id,
      occurredOn: new Date(),
      initiator: input.initiator,
      quality: input.quality,
      nota: input.nota?.trim() || null,
    },
  })
}

export async function deleteReciprocityEntry(id: string): Promise<void> {
  const user = await requireUser()
  // authz por dono: o filtro por userId garante que só o dono apaga.
  await prisma.reciprocityEntry.deleteMany({ where: { id, userId: user.id } })
}
