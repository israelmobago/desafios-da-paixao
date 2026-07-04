'use client'

// global-error substitui o html/body raiz quando um erro acontece no
// RootLayout ou acima dele. É o último recurso — precisa renderizar <html>.
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm rounded-xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-brand">Algo deu errado</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tivemos um problema ao carregar a página. Tente novamente.
          </p>
          <button
            onClick={reset}
            className="mt-6 h-12 w-full rounded-md bg-primary px-4 text-base font-medium text-primary-foreground hover:bg-primary/90"
          >
            Tentar novamente
          </button>
        </div>
      </body>
    </html>
  )
}
