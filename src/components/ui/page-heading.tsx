import { cn } from '@/lib/utils'

/**
 * Título de página no estilo display (grotesca bold, tracking apertado),
 * unificando o cabeçalho de todas as telas do app.
 */
export function PageHeading({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h1 className={cn('section-title text-2xl text-foreground', className)}>
      {children}
    </h1>
  )
}
