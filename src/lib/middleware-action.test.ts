import { describe, it, expect } from 'vitest'
import { getMiddlewareAction } from './middleware-action'

const noUser = null
const user = { id: 'user-1' }

describe('getMiddlewareAction', () => {
  it('permite /login sem sessão', () => {
    expect(getMiddlewareAction(noUser, '/login')).toEqual({ type: 'allow' })
  })

  it('permite /auth/callback sem sessão', () => {
    expect(getMiddlewareAction(noUser, '/auth/callback')).toEqual({ type: 'allow' })
  })

  it('permite /api/auth/send-link sem sessão', () => {
    expect(getMiddlewareAction(noUser, '/api/auth/send-link')).toEqual({ type: 'allow' })
  })

  it('redireciona rota protegida sem sessão para /login', () => {
    expect(getMiddlewareAction(noUser, '/dashboard')).toEqual({ type: 'redirect', to: '/login' })
  })

  it('permite rota protegida quando autenticado', () => {
    expect(getMiddlewareAction(user, '/dashboard')).toEqual({ type: 'allow' })
  })

  it('redireciona /login para /dashboard quando autenticado', () => {
    expect(getMiddlewareAction(user, '/login')).toEqual({
      type: 'redirect',
      to: '/dashboard',
    })
  })

  it('permite path aninhado /auth/callback/extra (startsWith) sem sessão — é path público', () => {
    expect(getMiddlewareAction(noUser, '/auth/callback/extra')).toEqual({ type: 'allow' })
  })
})
