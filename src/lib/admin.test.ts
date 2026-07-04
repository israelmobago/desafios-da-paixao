import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { isAdminEmail } from './admin'

describe('isAdminEmail', () => {
  beforeEach(() => {
    vi.stubEnv('ADMIN_EMAIL', 'admin@admin.com')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('returns true for the admin email', () => {
    expect(isAdminEmail('admin@admin.com')).toBe(true)
  })

  it('returns false for a different email', () => {
    expect(isAdminEmail('user@example.com')).toBe(false)
  })

  it('returns false for undefined', () => {
    expect(isAdminEmail(undefined)).toBe(false)
  })

  it('returns false when env var is not set', () => {
    vi.stubEnv('ADMIN_EMAIL', '')
    expect(isAdminEmail('admin@admin.com')).toBe(false)
  })

  it('é case-sensitive — maiúsculas não são consideradas admin', () => {
    expect(isAdminEmail('ADMIN@ADMIN.COM')).toBe(false)
    expect(isAdminEmail('Admin@Admin.com')).toBe(false)
  })

  it('rejeita e-mail com espaço trailing', () => {
    expect(isAdminEmail('admin@admin.com ')).toBe(false)
    expect(isAdminEmail(' admin@admin.com')).toBe(false)
  })
})
