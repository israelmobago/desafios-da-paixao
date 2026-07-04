'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { parseFormData, loginSchema } from '@/lib/validation'
import { err, type ActionResult } from '@/lib/action-result'
import { authError } from '@/lib/auth-errors'
import { getPostAuthRedirect } from '@/lib/auth'
import { checkRateLimit, type RateLimitStore } from '@/lib/rate-limit'

// Estado do form de login: ActionResult sem payload (redireciona no sucesso).
export type LoginState = ActionResult

// Throttle best-effort por instância (IP+e-mail) contra brute force de senha.
const rateStore: RateLimitStore = new Map()
const RATE_LIMIT = 10
const RATE_WINDOW_MS = 15 * 60_000

export async function loginWithPassword(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = parseFormData(loginSchema, formData)
  if (!parsed.ok) {
    return err('Informe um e-mail válido e uma senha de ao menos 8 caracteres.')
  }
  const { email, password } = parsed.data

  const hdrs = await headers()
  const ip = hdrs.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const rl = checkRateLimit(rateStore, `${ip}:${email}`, Date.now(), RATE_LIMIT, RATE_WINDOW_MS)
  if (!rl.allowed) {
    return err('Muitas tentativas. Aguarde alguns minutos e tente novamente.')
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return err(authError(error.message).message)
  }

  redirect(getPostAuthRedirect(data.user))
}
