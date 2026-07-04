import { describe, it, expect } from 'vitest'
import { ok, err, type ActionResult } from './action-result'

describe('ActionResult', () => {
  it('ok() sem dados retorna sucesso com data undefined', () => {
    expect(ok()).toEqual({ ok: true, data: undefined })
  })

  it('ok(data) carrega o dado tipado', () => {
    const r = ok({ id: '1' })
    expect(r).toEqual({ ok: true, data: { id: '1' } })
  })

  it('err(mensagem) retorna falha com a mensagem', () => {
    expect(err('deu ruim')).toEqual({ ok: false, error: 'deu ruim' })
  })

  it('discrimina pelo campo ok', () => {
    const r: ActionResult<number> = err('x')
    if (r.ok) {
      // ramo de sucesso: r.data é number
      expect(r.data).toBeTypeOf('number')
    } else {
      expect(r.error).toBe('x')
    }
  })
})
