import { cn } from '@/lib/utils'

const GRADIENT_STYLE: React.CSSProperties = {
  backgroundImage: 'linear-gradient(120deg, var(--brand), var(--brand-3))',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}

// Logotipo em gradiente da marca.
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('section-title', className)} style={GRADIENT_STYLE}>
      Desafios da Paixão
    </span>
  )
}
