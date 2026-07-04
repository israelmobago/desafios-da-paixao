import { isValidEmail } from './auth'

export const MIN_PASSWORD_LENGTH = 8

export type LoginCredentials = { email: string; password: string }

// Lógica pura (Regra 1): valida e normaliza as credenciais do formulário de
// login. Não toca Supabase/Prisma — só transforma dados.
export function parseLoginCredentials(formData: FormData): LoginCredentials | null {
  const rawEmail = formData.get('email')
  const password = formData.get('password')

  if (typeof rawEmail !== 'string' || typeof password !== 'string') return null

  const email = rawEmail.trim().toLowerCase()
  if (!isValidEmail(email)) return null
  if (password.length < MIN_PASSWORD_LENGTH) return null

  return { email, password }
}
