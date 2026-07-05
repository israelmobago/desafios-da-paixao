import { describe, it, expect } from 'vitest'
import { getMiddlewareAction } from './middleware-action'

const noUser = null
const user = { id: 'user-1' }

describe('getMiddlewareAction', () => {
  it('permite /login sem sessão', () => {
    expect(getMiddlewareAction(noUser, '/login')).toEqual({ type: 'allow' })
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

  it('redireciona rota protegida aninhada sem sessão para /login', () => {
    expect(getMiddlewareAction(noUser, '/biblioteca/saudade')).toEqual({
      type: 'redirect',
      to: '/login',
    })
  })

  it.each(['/', '/cadastro', '/privacidade', '/termos', '/faq'])(
    'permite a rota pública %s sem sessão',
    (path) => {
      expect(getMiddlewareAction(noUser, path)).toEqual({ type: 'allow' })
    },
  )

  it.each(['/', '/cadastro'])(
    'redireciona a rota de entrada %s para /dashboard quando autenticado',
    (path) => {
      expect(getMiddlewareAction(user, path)).toEqual({ type: 'redirect', to: '/dashboard' })
    },
  )

  it.each(['/privacidade', '/termos', '/faq'])(
    'permite a rota pública não-entrada %s mesmo autenticado',
    (path) => {
      expect(getMiddlewareAction(user, path)).toEqual({ type: 'allow' })
    },
  )
})
