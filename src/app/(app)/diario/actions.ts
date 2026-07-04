'use server'

import { revalidatePath } from 'next/cache'
import { parseFormData, reciprocityEntrySchema } from '@/lib/validation'
import { ok, type ActionResult } from '@/lib/action-result'
import {
  addReciprocityEntry,
  deleteReciprocityEntry,
} from '@/server/reciprocidade'

export type DiarioState = ActionResult

export async function addEntryAction(
  _prev: DiarioState,
  formData: FormData,
): Promise<DiarioState> {
  const parsed = parseFormData(reciprocityEntrySchema, formData)
  if (!parsed.ok) return parsed

  await addReciprocityEntry({
    initiator: parsed.data.initiator,
    quality: parsed.data.quality,
    nota: parsed.data.nota ?? null,
  })
  revalidatePath('/diario')
  return ok()
}

// Exclusão via form simples (id oculto). O servidor deriva o dono da sessão.
export async function deleteEntryAction(formData: FormData): Promise<void> {
  const id = formData.get('id')
  if (typeof id === 'string' && id) {
    await deleteReciprocityEntry(id)
    revalidatePath('/diario')
  }
}
