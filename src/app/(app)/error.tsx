'use client'

import { Button } from '@/components/ui/button'

// Error boundary do grupo autenticado: captura throws em Server/Client
// Components das rotas internas sem derrubar o header/sidebar do layout.
export default function AppError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="section-title text-xl text-foreground">Algo deu errado</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Não conseguimos carregar esta seção. Tente novamente em alguns instantes.
      </p>
      <Button onClick={reset} className="mt-6">
        Tentar novamente
      </Button>
    </div>
  )
}
