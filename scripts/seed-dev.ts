/**
 * Seed de desenvolvimento — cria o usuário admin no Supabase Auth.
 * Uso: pnpm run seed:dev
 *
 * Local (supabase start): sem configuração extra — usa chave padrão do CLI.
 * Remoto: adicionar SUPABASE_SERVICE_ROLE_KEY ao .env.local.
 */
import { createClient } from '@supabase/supabase-js'

// Chave de service_role local gerada pelo Supabase CLI — não é um segredo,
// é específica do ambiente local e não tem acesso a produção.
const LOCAL_SERVICE_ROLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://localhost:54321'
const isLocal = SUPABASE_URL.includes('localhost') || SUPABASE_URL.includes('127.0.0.1')
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? (isLocal ? LOCAL_SERVICE_ROLE_KEY : '')
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@admin.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin1234'

if (!SERVICE_ROLE_KEY) {
  console.error('❌  SUPABASE_SERVICE_ROLE_KEY é obrigatório no .env.local para projetos remotos')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})

async function main() {
  console.log(`\n🌱  Criando usuário admin: ${ADMIN_EMAIL}\n`)

  const { data: existing } = await supabase.auth.admin.listUsers()
  const alreadyExists = existing.users.some((u) => u.email === ADMIN_EMAIL)

  if (alreadyExists) {
    console.log('ℹ️   Usuário já existe — nada a fazer.')
  } else {
    const { error } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    })

    if (error) {
      console.error('❌  Erro ao criar usuário no Supabase:', error.message)
      process.exit(1)
    }

    console.log('✅  Usuário criado')
  }

  console.log(`
✨  Seed completo!

   1. Acesse /login
   2. Entre com ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}
   3. Será redirecionado para /dashboard
`)
}

main().catch((e) => { console.error(e); process.exit(1) })
