import { describe, it, expect } from 'vitest'
import { checkRateLimit, type RateLimitStore } from './rate-limit'

describe('checkRateLimit', () => {
  const LIMIT = 3
  const WINDOW = 60_000

  it('permite requests dentro do limite', () => {
    const store: RateLimitStore = new Map()
    expect(checkRateLimit(store, 'a', 1000, LIMIT, WINDOW).allowed).toBe(true)
    expect(checkRateLimit(store, 'a', 1100, LIMIT, WINDOW).allowed).toBe(true)
    expect(checkRateLimit(store, 'a', 1200, LIMIT, WINDOW).allowed).toBe(true)
  })

  it('bloqueia ao exceder o limite na janela', () => {
    const store: RateLimitStore = new Map()
    checkRateLimit(store, 'a', 1000, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1100, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1200, LIMIT, WINDOW)
    const blocked = checkRateLimit(store, 'a', 1300, LIMIT, WINDOW)
    expect(blocked.allowed).toBe(false)
    expect(blocked.remaining).toBe(0)
    expect(blocked.retryAfterMs).toBeGreaterThan(0)
  })

  it('libera de novo após a janela expirar', () => {
    const store: RateLimitStore = new Map()
    checkRateLimit(store, 'a', 1000, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1100, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1200, LIMIT, WINDOW)
    // depois da janela, hits antigos saem do cálculo
    expect(checkRateLimit(store, 'a', 1000 + WINDOW + 1, LIMIT, WINDOW).allowed).toBe(true)
  })

  it('isola chaves diferentes', () => {
    const store: RateLimitStore = new Map()
    checkRateLimit(store, 'a', 1000, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1100, LIMIT, WINDOW)
    checkRateLimit(store, 'a', 1200, LIMIT, WINDOW)
    expect(checkRateLimit(store, 'b', 1300, LIMIT, WINDOW).allowed).toBe(true)
  })
})
