'use server'

import { cache } from 'react'
import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isAdminEmail } from '@/lib/admin'
import type { User } from '@supabase/supabase-js'

// cache() deduplica dentro do mesmo render — Supabase é consultado uma única vez por request
export const requireUser = cache(async (): Promise<User> => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  return user
})

// Choke point único de autorização de admin: reforça no servidor (nunca só na
// UI). Usado por páginas e actions administrativas. Não-admin é mandado embora.
export const requireAdmin = cache(async (): Promise<User> => {
  const user = await requireUser()
  if (!isAdminEmail(user.email)) redirect('/dashboard')
  return user
})

export async function signOut(): Promise<never> {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

// Para API Route Handlers — retorna 401 Response se não autenticado
export async function requireUserForApi(): Promise<User | NextResponse> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  return user
}
