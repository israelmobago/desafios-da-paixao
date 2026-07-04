import type { AuthUser } from './auth'
import { getPostAuthRedirect } from './auth'

export type MiddlewareAction = { type: 'allow' } | { type: 'redirect'; to: string }

// Rotas acessíveis sem sessão. Adicione aqui novas rotas públicas (ex.: um
// webhook de pagamento — servidores externos não têm sessão de usuário).
const PUBLIC_PATHS = ['/login', '/auth/callback', '/api/auth/send-link']

export function getMiddlewareAction(user: AuthUser, pathname: string): MiddlewareAction {
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))

  if (isPublic) {
    // Usuário já autenticado não deve ver /login — manda para o dashboard.
    if (pathname === '/login' && user) {
      return { type: 'redirect', to: getPostAuthRedirect(user) }
    }
    return { type: 'allow' }
  }

  if (!user) return { type: 'redirect', to: '/login' }

  return { type: 'allow' }
}
