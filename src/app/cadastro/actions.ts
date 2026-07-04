'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { parseFormData, signupSchema } from '@/lib/validation'
import { err, type ActionResult } from '@/lib/action-result'
import { authError } from '@/lib/auth-errors'
import { getPostAuthRedirect } from '@/lib/auth'
import { checkRateLimit, type RateLimitStore } from '@/lib/rate-limit'
import { signUp } from '@/server/signup'

// Estado do form de cadastro: ActionResult sem payload (redireciona no sucesso).
export type SignupState = ActionResult

// Throttle best-effort por instância (por IP) contra abuso do cadastro aberto
// (§9/§14): em serverless é por-instância e some no cold start — camada extra,
// não proteção definitiva.
const rateStore: RateLimitStore = new Map()
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60_000

export async function signUpWithPassword(
  _prev: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const parsed = parseFormData(signupSchema, formData)
  if (!parsed.ok) return parsed
  const { email, password } = parsed.data

  const hdrs = await headers()
  const ip = hdrs.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const rl = checkRateLimit(rateStore, ip, Date.now(), RATE_LIMIT, RATE_WINDOW_MS)
  if (!rl.allowed) {
    return err('Muitas tentativas de cadastro. Tente novamente mais tarde.')
  }

  try {
    await signUp(email, password)
  } catch (e) {
    return err(authError(e instanceof Error ? e.message : '').message)
  }

  // Cadastro OK → já loga o usuário e leva ao dashboard.
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return err('Conta criada! Faça login para continuar.')
  }

  redirect(getPostAuthRedirect(data.user))
}
