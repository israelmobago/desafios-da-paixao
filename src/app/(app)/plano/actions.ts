'use server'

import { revalidatePath } from 'next/cache'
import { parseFormData, planoToggleSchema } from '@/lib/validation'
import { setDayCompleted } from '@/server/plano'

// Toggle de um dia via form simples (day + estado alvo ocultos). O servidor
// deriva o dono da sessão; o upsert é idempotente. Sem erro de UI a exibir →
// não usa useActionState (padrão do delete do Diário).
export async function toggleDayAction(formData: FormData): Promise<void> {
  const parsed = parseFormData(planoToggleSchema, formData)
  if (!parsed.ok) return

  await setDayCompleted(parsed.data.day, parsed.data.completed)
  revalidatePath('/plano')
}
