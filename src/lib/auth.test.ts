import { describe, it, expect } from 'vitest'
import { isValidEmail, getPostAuthRedirect } from './auth'

describe('isValidEmail', () => {
  it('aceita e-mail válido', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
    expect(isValidEmail('maria.silva+tag@empresa.com.br')).toBe(true)
  })

  it('rejeita string sem @', () => {
    expect(isValidEmail('invalido')).toBe(false)
  })

  it('rejeita string vazia', () => {
    expect(isValidEmail('')).toBe(false)
  })

  it('rejeita valores não-string', () => {
    expect(isValidEmail(123)).toBe(false)
    expect(isValidEmail(undefined)).toBe(false)
    expect(isValidEmail(null)).toBe(false)
  })
})

describe('isValidEmail — entradas estranhas', () => {
  it('rejeita e-mail com espaço no meio', () => {
    expect(isValidEmail('user @example.com')).toBe(false)
  })

  it('rejeita e-mail sem parte local (começa com @)', () => {
    expect(isValidEmail('@domain.com')).toBe(false)
  })

  it('rejeita e-mail sem domínio (termina com @)', () => {
    expect(isValidEmail('user@')).toBe(false)
  })

  it('rejeita e-mail sem ponto no domínio', () => {
    expect(isValidEmail('user@domain')).toBe(false)
  })

  it('rejeita e-mail com @ duplo', () => {
    expect(isValidEmail('user@@example.com')).toBe(false)
  })

  it('rejeita string com apenas espaços', () => {
    expect(isValidEmail('   ')).toBe(false)
  })
})

describe('getPostAuthRedirect', () => {
  it('retorna /dashboard quando há usuário autenticado', () => {
    expect(getPostAuthRedirect({ id: 'user-1' })).toBe('/dashboard')
  })

  it('retorna /login como fallback defensivo para null', () => {
    expect(getPostAuthRedirect(null)).toBe('/login')
  })
})
