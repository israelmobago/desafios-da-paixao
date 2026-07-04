'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { parseLoginCredentials } from '@/lib/login'
import { authError } from '@/lib/auth-errors'
import { getPostAuthRedirect } from '@/lib/auth'
import { checkRateLimit, type RateLimitStore } from '@/lib/rate-limit'

export type LoginState = { status: 'idle' | 'error'; message?: string }

// Throttle best-effort por instância (IP+e-mail) contra brute force de senha.
const rateStore: RateLimitStore = new Map()
const RATE_LIMIT = 10
const RATE_WINDOW_MS = 15 * 60_000

export async function loginWithPassword(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = parseLoginCredentials(formData)
  if (!parsed) {
    return { status: 'error', message: 'Informe um e-mail válido e uma senha de ao menos 8 caracteres.' }
  }

  const hdrs = await headers()
  const ip = hdrs.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const rl = checkRateLimit(rateStore, `${ip}:${parsed.email}`, Date.now(), RATE_LIMIT, RATE_WINDOW_MS)
  if (!rl.allowed) {
    return { status: 'error', message: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.email,
    password: parsed.password,
  })
  if (error) {
    return { status: 'error', message: authError(error.message).message }
  }

  redirect(getPostAuthRedirect(data.user))
}
