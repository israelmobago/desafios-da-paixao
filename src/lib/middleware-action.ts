import type { AuthUser } from './auth'
import { getPostAuthRedirect } from './auth'

export type MiddlewareAction = { type: 'allow' } | { type: 'redirect'; to: string }

// Rotas acessíveis sem sessão. Adicione aqui novas rotas públicas (ex.: um
// webhook de pagamento — servidores externos não têm sessão de usuário).
const PUBLIC_PATHS = ['/', '/login', '/cadastro', '/privacidade', '/termos', '/faq']

// Portas de entrada: quem já está logado não precisa vê-las — vai ao dashboard.
// (Páginas legais ficam de fora: são úteis mesmo autenticado.)
const ENTRY_PATHS = ['/', '/login', '/cadastro']

export function getMiddlewareAction(user: AuthUser, pathname: string): MiddlewareAction {
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + '/'))

  if (isPublic) {
    // Usuário autenticado numa porta de entrada (/, /login, /cadastro) → dashboard.
    if (user && ENTRY_PATHS.includes(pathname)) {
      return { type: 'redirect', to: getPostAuthRedirect(user) }
    }
    return { type: 'allow' }
  }

  if (!user) return { type: 'redirect', to: '/login' }

  return { type: 'allow' }
}
