import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL } from './config'

// Cliente Supabase com SERVICE ROLE: poderes totais sobre auth e banco.
// Server-only. A chave não tem prefixo NEXT_PUBLIC_, então nunca é embarcada no
// bundle do browser; o guard abaixo falha rápido caso este módulo vaze para o
// cliente por engano.
if (typeof window !== 'undefined') {
  throw new Error('supabase/admin é server-only e não pode ser importado no cliente')
}

export function createAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY não configurada')
  }
  return createClient(SUPABASE_URL, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}
