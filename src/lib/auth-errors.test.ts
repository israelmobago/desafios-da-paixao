import { describe, it, expect } from 'vitest'
import { authError } from './auth-errors'

describe('authError', () => {
  it('mapeia rate limit para 429 + mensagem neutra (sem vazar inglês)', () => {
    const r = authError('email rate limit exceeded')
    expect(r.status).toBe(429)
    expect(r.message).toMatch(/aguarde/i)
    expect(r.message).not.toMatch(/rate limit/i)
  })

  it('trata "Too many requests" (case-insensitive) como rate limit', () => {
    expect(authError('Too Many Requests').status).toBe(429)
  })

  it('mapeia credenciais inválidas para 401 + mensagem genérica (sem enumeração)', () => {
    const r = authError('Invalid login credentials')
    expect(r.status).toBe(401)
    expect(r.message).toBe('E-mail ou senha incorretos.')
  })

  it('mapeia e-mail já cadastrado para 409 orientando login (sem vazar inglês)', () => {
    const r = authError('A user with this email address has already been registered')
    expect(r.status).toBe(409)
    expect(r.message).toMatch(/faça login/i)
    expect(r.message).not.toMatch(/registered/i)
  })

  it('mapeia erro desconhecido para 500 + mensagem amigável sem detalhes internos', () => {
    const r = authError('some upstream failure xyz')
    expect(r.status).toBe(500)
    expect(r.message).toMatch(/tente novamente/i)
    expect(r.message).not.toContain('upstream')
  })
})
