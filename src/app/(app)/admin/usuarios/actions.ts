'use server'

import { revalidatePath } from 'next/cache'
import { createUser, deleteUser, resetUserPassword } from '@/server/admin-users'
import { parseCreateUserInput } from '@/lib/admin-users'
import { parseFormData, resetUserPasswordSchema } from '@/lib/validation'

export type CreateUserState = { status: 'idle' | 'success' | 'error'; message?: string }

export async function createUserAction(
  _prev: CreateUserState,
  formData: FormData,
): Promise<CreateUserState> {
  const parsed = parseCreateUserInput(formData)
  if (!parsed) {
    return { status: 'error', message: 'Informe um e-mail válido e uma senha de ao menos 8 caracteres.' }
  }

  try {
    await createUser(parsed.email, parsed.password)
  } catch (err) {
    const raw = err instanceof Error ? err.message.toLowerCase() : ''
    const message = raw.includes('already') || raw.includes('registered')
      ? 'Já existe um usuário com esse e-mail.'
      : 'Não foi possível criar o usuário. Tente novamente.'
    return { status: 'error', message }
  }

  revalidatePath('/admin/usuarios')
  return { status: 'success', message: `Usuário ${parsed.email} criado.` }
}

export type ResetPasswordState = { status: 'idle' | 'success' | 'error'; message?: string }

export async function resetPasswordAction(
  _prev: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const parsed = parseFormData(resetUserPasswordSchema, formData)
  if (!parsed.ok) {
    return { status: 'error', message: 'A senha deve ter ao menos 8 caracteres.' }
  }

  try {
    await resetUserPassword(parsed.data.userId, parsed.data.password)
  } catch {
    return { status: 'error', message: 'Não foi possível redefinir a senha. Tente novamente.' }
  }

  revalidatePath('/admin/usuarios')
  return { status: 'success', message: 'Senha redefinida.' }
}

export async function deleteUserAction(formData: FormData): Promise<void> {
  const userId = formData.get('userId')
  if (typeof userId !== 'string' || !userId) return
  await deleteUser(userId)
  revalidatePath('/admin/usuarios')
}
