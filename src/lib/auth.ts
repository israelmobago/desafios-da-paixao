export type AuthUser = { id: string } | null

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: unknown): value is string {
  return typeof value === 'string' && EMAIL_RE.test(value)
}

export function getPostAuthRedirect(user: AuthUser): '/dashboard' | '/login' {
  return user ? '/dashboard' : '/login'
}
