// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { StatusPill } from './status-pill'

describe('StatusPill', () => {
  it('renderiza o rótulo', () => {
    render(<StatusPill tone="success">On track</StatusPill>)
    expect(screen.getByText('On track')).toBeInTheDocument()
  })

  it('aplica as classes de tom (texto + fundo)', () => {
    render(<StatusPill tone="danger">Off track</StatusPill>)
    const el = screen.getByText('Off track')
    expect(el.className).toContain('text-danger')
    expect(el.className).toContain('bg-danger/10')
  })

  it('aceita className adicional', () => {
    render(<StatusPill tone="brand" className="mt-2">X</StatusPill>)
    expect(screen.getByText('X').className).toContain('mt-2')
  })
})
