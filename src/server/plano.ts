import { requireUser } from '@/lib/auth-actions'
import { prisma } from '@/lib/prisma'

// Progresso do Plano de 7 Dias — dados por usuário. Invariante de autorização: o
// `userId` vem SEMPRE da sessão (requireUser), nunca do cliente; todo `where`
// inclui `userId`. Prisma conecta como superusuário (RLS ignorada), então este
// choke point é o controle real (ver [[decisoes-arquitetura]]).

// Retorna os números dos dias já concluídos (para `resumoPlano` montar o progresso).
export async function getDiasCompletos(): Promise<number[]> {
  const user = await requireUser()
  const rows = await prisma.sevenDayProgress.findMany({
    where: { userId: user.id, completed: true },
    select: { day: true },
    orderBy: { day: 'asc' },
  })
  return rows.map((r) => r.day)
}

// Upsert idempotente pelo unique composto (@@unique([userId, day])): chamar duas
// vezes com o mesmo dia não duplica linha. `userId` sempre da sessão.
export async function setDayCompleted(day: number, completed: boolean): Promise<void> {
  const user = await requireUser()
  const completedAt = completed ? new Date() : null
  await prisma.sevenDayProgress.upsert({
    where: { userId_day: { userId: user.id, day } },
    create: { userId: user.id, day, completed, completedAt },
    update: { completed, completedAt },
  })
}
