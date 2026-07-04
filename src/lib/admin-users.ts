import { isValidEmail } from './auth'
import { MIN_PASSWORD_LENGTH } from './validation'

export type CreateUserInput = { email: string; password: string }

// Lógica pura (Regra 1) da gestão de usuários pelo admin. Sem Supabase/Prisma.
export function parseCreateUserInput(formData: FormData): CreateUserInput | null {
  const rawEmail = formData.get('email')
  const password = formData.get('password')

  if (typeof rawEmail !== 'string' || typeof password !== 'string') return null

  const email = rawEmail.trim().toLowerCase()
  if (!isValidEmail(email)) return null
  if (password.length < MIN_PASSWORD_LENGTH) return null

  return { email, password }
}

// Impede o admin de deletar a si mesmo (evita lockout) e ids vazios.
export function canDeleteUser(targetUserId: string, adminUserId: string): boolean {
  if (!targetUserId || !adminUserId) return false
  return targetUserId !== adminUserId
}
