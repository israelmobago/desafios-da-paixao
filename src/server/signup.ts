import { createAdminClient } from '@/lib/supabase/admin'

// Auto-cadastro grátis. Diferente de `admin-users.createUser`, NÃO exige admin —
// é o próprio visitante criando a conta. Usa service role só para já confirmar o
// e-mail (`email_confirm: true`), pois não enviamos e-mails de confirmação.
// A validação/rate-limit acontece na Server Action que chama esta função.
export async function signUp(email: string, password: string): Promise<void> {
  const admin = createAdminClient()
  const { error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })
  if (error) throw new Error(error.message)
}
