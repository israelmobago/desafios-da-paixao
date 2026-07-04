import { describe, it, expect } from 'vitest'
import { parseLoginCredentials, MIN_PASSWORD_LENGTH } from './login'

function fd(fields: Record<string, string>): FormData {
  const f = new FormData()
  for (const [k, v] of Object.entries(fields)) f.append(k, v)
  return f
}

describe('parseLoginCredentials', () => {
  it('aceita e-mail válido e senha com tamanho mínimo', () => {
    const result = parseLoginCredentials(fd({ email: 'admin@admin.com', password: 'segredo123' }))
    expect(result).toEqual({ email: 'admin@admin.com', password: 'segredo123' })
  })

  it('normaliza o e-mail (trim + lowercase)', () => {
    const result = parseLoginCredentials(fd({ email: '  ADMIN@Admin.com ', password: 'segredo123' }))
    expect(result?.email).toBe('admin@admin.com')
  })

  it('rejeita e-mail inválido', () => {
    expect(parseLoginCredentials(fd({ email: 'invalido', password: 'segredo123' }))).toBeNull()
  })

  it('rejeita senha curta demais', () => {
    const short = 'a'.repeat(MIN_PASSWORD_LENGTH - 1)
    expect(parseLoginCredentials(fd({ email: 'admin@admin.com', password: short }))).toBeNull()
  })

  it('rejeita campos ausentes', () => {
    expect(parseLoginCredentials(fd({ email: 'admin@admin.com' }))).toBeNull()
    expect(parseLoginCredentials(fd({ password: 'segredo123' }))).toBeNull()
  })
})
