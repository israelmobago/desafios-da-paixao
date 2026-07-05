import { describe, it, expect } from 'vitest'
import type { Bonus } from '@/content/types'
import { getBonus } from './bonus'

const fixture: Bonus[] = [
  { slug: 'guia', titulo: 'Guia', descricao: 'd', tipo: 'texto', corpo: ['p1'] },
  { slug: 'atalho', titulo: 'Atalho', descricao: 'd', tipo: 'link', href: '/biblioteca' },
]

describe('getBonus', () => {
  it('retorna o material quando o slug existe', () => {
    expect(getBonus(fixture, 'guia')?.titulo).toBe('Guia')
  })

  it('retorna undefined quando o slug não existe', () => {
    expect(getBonus(fixture, 'nao-existe')).toBeUndefined()
  })

  it('não confunde slugs parecidos', () => {
    expect(getBonus(fixture, 'gui')).toBeUndefined()
  })
})
