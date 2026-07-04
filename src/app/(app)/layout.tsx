import { Sidebar } from '@/components/sidebar'
import { Header } from '@/components/header'
import { requireUser } from '@/lib/auth-actions'
import { isAdminEmail } from '@/lib/admin'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // requireUser é cache()-ado: layout e páginas compartilham a mesma chamada
  // getUser() por render, em vez de o layout abrir um client Supabase próprio.
  const user = await requireUser()
  const userEmail = user.email ?? ''
  const isAdmin = isAdminEmail(userEmail)

  return (
    <div className="mesh-bg relative min-h-screen">
      {/* Partículas (cores via tokens, trocam entre light/dark) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="8%"  cy="12%" r="1.5" fill="var(--particle-a)" />
        <circle cx="92%" cy="8%"  r="1"   fill="var(--particle-b)" />
        <circle cx="75%" cy="25%" r="2"   fill="var(--particle-a)" />
        <circle cx="20%" cy="40%" r="1"   fill="var(--particle-c)" />
        <circle cx="88%" cy="45%" r="1.5" fill="var(--particle-b)" />
        <circle cx="35%" cy="70%" r="1"   fill="var(--particle-a)" />
        <circle cx="60%" cy="80%" r="2"   fill="var(--particle-b)" />
        <circle cx="5%"  cy="85%" r="1.5" fill="var(--particle-c)" />
        <circle cx="95%" cy="78%" r="1"   fill="var(--particle-a)" />
        <circle cx="50%" cy="55%" r="1"   fill="var(--particle-c)" />
        <circle cx="42%" cy="18%" r="1.5" fill="var(--particle-b)" />
        <circle cx="15%" cy="95%" r="1"   fill="var(--particle-a)" />
      </svg>

      <Header userEmail={userEmail} isAdmin={isAdmin} />
      <Sidebar />

      {/* Conteúdo: margem esquerda no desktop, padding top para o header fixo */}
      <main className="relative pt-14 lg:pl-[220px]">
        <div className="px-4 py-8 pb-20 lg:pb-8">
          {children}
        </div>
      </main>
    </div>
  )
}
