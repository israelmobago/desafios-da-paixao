import { describe, it, expect } from 'vitest'
import { parseCreateUserInput, canDeleteUser } from './admin-users'

function fd(fields: Record<string, string>): FormData {
  const f = new FormData()
  for (const [k, v] of Object.entries(fields)) f.append(k, v)
  return f
}

describe('parseCreateUserInput', () => {
  it('aceita e-mail válido + senha forte e normaliza o e-mail', () => {
    const r = parseCreateUserInput(fd({ email: '  Cliente@Email.com ', password: 'senha1234' }))
    expect(r).toEqual({ email: 'cliente@email.com', password: 'senha1234' })
  })

  it('rejeita e-mail inválido', () => {
    expect(parseCreateUserInput(fd({ email: 'x', password: 'senha1234' }))).toBeNull()
  })

  it('rejeita senha curta', () => {
    expect(parseCreateUserInput(fd({ email: 'c@email.com', password: 'curta' }))).toBeNull()
  })
})

describe('canDeleteUser', () => {
  it('permite deletar outro usuário', () => {
    expect(canDeleteUser('user-2', 'admin-1')).toBe(true)
  })

  it('proíbe o admin de se autodeletar (evita lockout)', () => {
    expect(canDeleteUser('admin-1', 'admin-1')).toBe(false)
  })

  it('rejeita ids vazios', () => {
    expect(canDeleteUser('', 'admin-1')).toBe(false)
    expect(canDeleteUser('user-2', '')).toBe(false)
  })
})
