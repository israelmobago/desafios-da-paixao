import { describe, it, expect } from 'vitest'
import { z } from 'zod'
import {
  parseFormData,
  loginSchema,
  signupSchema,
  reciprocityEntrySchema,
  planoToggleSchema,
  resetUserPasswordSchema,
  changePasswordSchema,
  MIN_PASSWORD_LENGTH,
} from './validation'

function fd(fields: Record<string, string>): FormData {
  const f = new FormData()
  for (const [k, v] of Object.entries(fields)) f.append(k, v)
  return f
}

describe('parseFormData', () => {
  const schema = z.object({ nome: z.string().min(1, 'obrigatório') })

  it('retorna ok com os dados validados', () => {
    expect(parseFormData(schema, fd({ nome: 'Ana' }))).toEqual({
      ok: true,
      data: { nome: 'Ana' },
    })
  })

  it('retorna err com a mensagem da primeira issue', () => {
    expect(parseFormData(schema, fd({ nome: '' }))).toEqual({
      ok: false,
      error: 'obrigatório',
    })
  })
})

describe('loginSchema', () => {
  it('aceita e-mail válido e senha com tamanho mínimo', () => {
    const r = parseFormData(loginSchema, fd({ email: 'admin@admin.com', password: 'segredo123' }))
    expect(r).toEqual({ ok: true, data: { email: 'admin@admin.com', password: 'segredo123' } })
  })

  it('normaliza o e-mail (trim + lowercase)', () => {
    const r = parseFormData(loginSchema, fd({ email: '  ADMIN@Admin.com ', password: 'segredo123' }))
    expect(r.ok && r.data.email).toBe('admin@admin.com')
  })

  it('rejeita e-mail inválido', () => {
    expect(parseFormData(loginSchema, fd({ email: 'invalido', password: 'segredo123' })).ok).toBe(false)
  })

  it('rejeita senha curta demais', () => {
    const short = 'a'.repeat(MIN_PASSWORD_LENGTH - 1)
    expect(parseFormData(loginSchema, fd({ email: 'admin@admin.com', password: short })).ok).toBe(false)
  })

  it('rejeita campos ausentes', () => {
    expect(parseFormData(loginSchema, fd({ email: 'admin@admin.com' })).ok).toBe(false)
    expect(parseFormData(loginSchema, fd({ password: 'segredo123' })).ok).toBe(false)
  })
})

describe('signupSchema', () => {
  const valido = { email: 'nova@user.com', password: 'segredo123', consent: 'on' }

  it('aceita cadastro com consentimento marcado', () => {
    const r = parseFormData(signupSchema, fd(valido))
    expect(r.ok && r.data.email).toBe('nova@user.com')
  })

  it('rejeita quando o consentimento não foi marcado', () => {
    const r = parseFormData(signupSchema, fd({ email: valido.email, password: valido.password }))
    expect(r).toEqual({
      ok: false,
      error: 'É preciso aceitar os termos e a política de privacidade.',
    })
  })

  it('rejeita e-mail inválido e senha curta', () => {
    expect(parseFormData(signupSchema, fd({ ...valido, email: 'x' })).ok).toBe(false)
    expect(parseFormData(signupSchema, fd({ ...valido, password: 'curta' })).ok).toBe(false)
  })
})

describe('reciprocityEntrySchema', () => {
  it('aceita uma entrada válida com nota vazia', () => {
    const r = parseFormData(
      reciprocityEntrySchema,
      fd({ initiator: 'ELE', quality: 'POSITIVA', nota: '' }),
    )
    expect(r.ok).toBe(true)
  })

  it('aceita sem o campo nota', () => {
    expect(parseFormData(reciprocityEntrySchema, fd({ initiator: 'ELA', quality: 'NEGATIVA' })).ok).toBe(true)
  })

  it('rejeita initiator/quality fora do enum', () => {
    expect(parseFormData(reciprocityEntrySchema, fd({ initiator: 'X', quality: 'POSITIVA' })).ok).toBe(false)
    expect(parseFormData(reciprocityEntrySchema, fd({ initiator: 'ELA', quality: 'OTIMA' })).ok).toBe(false)
  })
})

describe('resetUserPasswordSchema', () => {
  it('aceita userId não-vazio e senha com tamanho mínimo', () => {
    const r = parseFormData(resetUserPasswordSchema, fd({ userId: 'uuid-123', password: 'segredo123' }))
    expect(r).toEqual({ ok: true, data: { userId: 'uuid-123', password: 'segredo123' } })
  })

  it('rejeita userId vazio', () => {
    expect(parseFormData(resetUserPasswordSchema, fd({ userId: '', password: 'segredo123' })).ok).toBe(false)
  })

  it('rejeita senha curta demais', () => {
    const short = 'a'.repeat(MIN_PASSWORD_LENGTH - 1)
    expect(parseFormData(resetUserPasswordSchema, fd({ userId: 'uuid-123', password: short })).ok).toBe(false)
  })

  it('rejeita campos ausentes', () => {
    expect(parseFormData(resetUserPasswordSchema, fd({ userId: 'uuid-123' })).ok).toBe(false)
    expect(parseFormData(resetUserPasswordSchema, fd({ password: 'segredo123' })).ok).toBe(false)
  })
})

describe('changePasswordSchema', () => {
  it('aceita senha e confirmação iguais com tamanho mínimo', () => {
    const r = parseFormData(changePasswordSchema, fd({ password: 'segredo123', confirmPassword: 'segredo123' }))
    expect(r).toEqual({ ok: true, data: { password: 'segredo123', confirmPassword: 'segredo123' } })
  })

  it('rejeita quando a confirmação não bate', () => {
    const r = parseFormData(changePasswordSchema, fd({ password: 'segredo123', confirmPassword: 'outra1234' }))
    expect(r).toEqual({ ok: false, error: 'As senhas não coincidem.' })
  })

  it('rejeita senha curta demais', () => {
    const short = 'a'.repeat(MIN_PASSWORD_LENGTH - 1)
    expect(parseFormData(changePasswordSchema, fd({ password: short, confirmPassword: short })).ok).toBe(false)
  })

  it('rejeita campos ausentes', () => {
    expect(parseFormData(changePasswordSchema, fd({ password: 'segredo123' })).ok).toBe(false)
  })
})

describe('planoToggleSchema', () => {
  it('aceita um dia válido e converte completed para booleano', () => {
    const r = parseFormData(planoToggleSchema, fd({ day: '3', completed: 'true' }))
    expect(r).toEqual({ ok: true, data: { day: 3, completed: true } })
  })

  it('converte completed "false" para booleano', () => {
    const r = parseFormData(planoToggleSchema, fd({ day: '1', completed: 'false' }))
    expect(r.ok && r.data.completed).toBe(false)
  })

  it('rejeita dia fora do intervalo 1..7', () => {
    expect(parseFormData(planoToggleSchema, fd({ day: '0', completed: 'true' })).ok).toBe(false)
    expect(parseFormData(planoToggleSchema, fd({ day: '8', completed: 'true' })).ok).toBe(false)
  })

  it('rejeita completed fora de "true"/"false"', () => {
    expect(parseFormData(planoToggleSchema, fd({ day: '2', completed: 'sim' })).ok).toBe(false)
  })
})
