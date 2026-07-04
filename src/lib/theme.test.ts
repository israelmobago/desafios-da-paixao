import { describe, it, expect } from 'vitest'
import { cycleTheme, resolveInitialTheme, THEMES, type Theme } from './theme'

describe('cycleTheme', () => {
  it('alterna light -> dark', () => {
    expect(cycleTheme('light')).toBe('dark')
  })

  it('alterna dark -> light', () => {
    expect(cycleTheme('dark')).toBe('light')
  })
})

describe('resolveInitialTheme', () => {
  it('respeita a preferência salva quando válida', () => {
    expect(resolveInitialTheme('dark')).toBe('dark')
    expect(resolveInitialTheme('light')).toBe('light')
  })

  it('usa light como padrão quando não há preferência salva', () => {
    expect(resolveInitialTheme(null)).toBe('light')
  })

  it('cai para light quando o valor salvo é inválido', () => {
    expect(resolveInitialTheme('banana')).toBe('light')
    expect(resolveInitialTheme('')).toBe('light')
  })
})

describe('THEMES', () => {
  it('contém exatamente light e dark', () => {
    const expected: Theme[] = ['light', 'dark']
    expect([...THEMES].sort()).toEqual(expected.sort())
  })
})
