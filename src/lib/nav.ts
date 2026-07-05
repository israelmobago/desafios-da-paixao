import type { LucideIcon } from 'lucide-react'
import { Home, Compass, BookHeart, MessageCircleHeart, ListChecks, NotebookPen, CalendarDays, Route, Gift } from 'lucide-react'

/** Item de navegação da área logada. */
export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

// Fonte única da navegação logada. Adicione novos itens aqui conforme o app
// cresce — `splitNav` garante que nenhum fique fora do menu mobile (o bug que
// o `NAV.slice(0, 5)` antigo causava: Diário/Plano/Trilhas sumiam no celular).
export const NAV: NavItem[] = [
  { href: '/dashboard', label: 'Início', icon: Home },
  { href: '/diagnostico', label: 'Diagnóstico', icon: Compass },
  { href: '/biblioteca', label: 'Biblioteca', icon: BookHeart },
  { href: '/gerador', label: 'Gerador', icon: MessageCircleHeart },
  { href: '/checklist', label: 'Checklist', icon: ListChecks },
  { href: '/diario', label: 'Diário', icon: NotebookPen },
  { href: '/plano', label: 'Plano', icon: CalendarDays },
  { href: '/trilhas', label: 'Trilhas', icon: Route },
  { href: '/bonus', label: 'Bônus', icon: Gift },
]

/** Nº de itens fixos no bottom-nav mobile antes do botão "Mais". */
export const PRIMARY_NAV_COUNT = 4

export interface SplitNav {
  /** Itens sempre visíveis no bottom-nav. */
  primary: NavItem[]
  /** Itens que ficam atrás do botão "Mais" (vazio se tudo couber). */
  overflow: NavItem[]
}

/**
 * Divide a navegação em `primary` (visíveis) e `overflow` (atrás do "Mais"),
 * sem nunca descartar um item. Função pura: recebe a lista, devolve a partição.
 *
 * Invariante: `primary` ∪ `overflow` === `items` (toda rota permanece alcançável).
 */
export function splitNav(items: NavItem[], primaryCount: number): SplitNav {
  if (primaryCount < 0) {
    throw new Error(`primaryCount deve ser >= 0, recebido: ${primaryCount}`)
  }
  // Se há overflow, o botão "Mais" ocupa um slot — reserve espaço para ele
  // deixando `primaryCount` itens fixos + "Mais". Se tudo couber, sem overflow.
  if (items.length <= primaryCount + 1) {
    return { primary: items, overflow: [] }
  }
  return {
    primary: items.slice(0, primaryCount),
    overflow: items.slice(primaryCount),
  }
}
