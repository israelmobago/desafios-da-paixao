'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Compass, BookHeart, MessageCircleHeart, ListChecks, NotebookPen, CalendarDays, Route } from 'lucide-react'

// Adicione novos itens aqui conforme as features do app crescem. O bottom-nav
// mobile mostra os 5 primeiros; o resto fica acessível pelo dashboard.
const NAV = [
  { href: '/dashboard', label: 'Início', icon: Home },
  { href: '/diagnostico', label: 'Diagnóstico', icon: Compass },
  { href: '/biblioteca', label: 'Biblioteca', icon: BookHeart },
  { href: '/gerador', label: 'Gerador', icon: MessageCircleHeart },
  { href: '/checklist', label: 'Checklist', icon: ListChecks },
  { href: '/diario', label: 'Diário', icon: NotebookPen },
  { href: '/plano', label: 'Plano', icon: CalendarDays },
  { href: '/trilhas', label: 'Trilhas', icon: Route },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sidebar-glass fixed inset-y-0 left-0 z-30 hidden w-[220px] flex-col border-r border-border lg:flex">
        {/* Nav — pt-16 acomoda o header fixo (h-14) */}
        <nav className="flex flex-1 flex-col gap-0.5 px-3 pt-16">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active =
              href === '/dashboard'
                ? pathname === href
                : pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={[
                  'flex items-center gap-2.5 rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-100',
                  active
                    ? 'bg-brand/10 text-brand'
                    : 'text-muted-foreground hover:bg-brand/10 hover:text-foreground',
                ].join(' ')}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="sidebar-glass fixed bottom-0 inset-x-0 z-30 flex h-14 items-center justify-around border-t border-border lg:hidden">
        {NAV.slice(0, 5).map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={[
                'flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-colors duration-100',
                active ? 'text-brand' : 'text-subtle',
              ].join(' ')}
            >
              <Icon className={['h-5 w-5', active ? 'text-brand' : 'text-subtle'].join(' ')} />
              {label}
            </Link>
          )
        })}
      </nav>
    </>
  )
}
