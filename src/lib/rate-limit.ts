// Rate limiter de janela deslizante — função pura (Regra 1): recebe o store e o
// tempo, decide se permite. O store (Map) e o relógio vivem no Route Handler.
// Best-effort em serverless (memória por instância) — camada extra além do
// limite nativo da Supabase para OTP; não substitui um limitador distribuído.
export type RateLimitStore = Map<string, number[]>

export type RateLimitResult = {
  allowed: boolean
  remaining: number
  retryAfterMs: number
}

export function checkRateLimit(
  store: RateLimitStore,
  key: string,
  now: number,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const cutoff = now - windowMs
  const hits = (store.get(key) ?? []).filter((t) => t > cutoff)

  if (hits.length >= limit) {
    const retryAfterMs = hits[0] + windowMs - now
    store.set(key, hits)
    return { allowed: false, remaining: 0, retryAfterMs }
  }

  hits.push(now)
  store.set(key, hits)
  return { allowed: true, remaining: limit - hits.length, retryAfterMs: 0 }
}
