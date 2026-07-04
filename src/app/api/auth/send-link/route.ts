import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isValidEmail } from '@/lib/auth'
import { authError } from '@/lib/auth-errors'
import { checkRateLimit, type RateLimitStore } from '@/lib/rate-limit'

// Throttle best-effort por instância (IP+e-mail) — camada extra ao limite nativo
// da Supabase, para conter spam de magic link. Ver src/lib/rate-limit.ts.
const rateStore: RateLimitStore = new Map()
const RATE_LIMIT = 10
const RATE_WINDOW_MS = 15 * 60_000

function clientIp(request: NextRequest): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}))
  const email: unknown = body?.email

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'E-mail inválido' }, { status: 400 })
  }

  const key = `${clientIp(request)}:${email.toLowerCase()}`
  const rl = checkRateLimit(rateStore, key, Date.now(), RATE_LIMIT, RATE_WINDOW_MS)
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil(rl.retryAfterMs / 1000)) } },
    )
  }

  const origin = request.headers.get('origin') ?? process.env.NEXT_PUBLIC_APP_URL!
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${origin}/auth/callback` },
  })

  if (error) {
    const mapped = authError(error.message)
    return NextResponse.json({ error: mapped.message }, { status: mapped.status })
  }

  return NextResponse.json({ ok: true })
}
