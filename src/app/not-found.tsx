import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// 404 global estilizado — substitui a tela crua padrão do Next.
export default function NotFound() {
  return (
    <div className="mesh-bg flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="section-title text-6xl text-brand">404</p>
      <h1 className="mt-4 section-title text-xl text-foreground">Página não encontrada</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        O endereço que você tentou acessar não existe.
      </p>
      <Link href="/dashboard" className={cn(buttonVariants(), 'mt-6')}>
        Voltar ao início
      </Link>
    </div>
  )
}
