'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MoreHorizontal } from 'lucide-react'
import { NAV, PRIMARY_NAV_COUNT, splitNav } from '@/lib/nav'

// Uma rota está ativa na sua página exata ou em subrotas (ex.: /biblioteca/[slug]).
// /dashboard é a home, então casa só exatamente (não engole todas as subrotas).
function isActive(pathname: string, href: string) {
  if (href === '/dashboard') return pathname === href
  return pathname === href || pathname.startsWith(href + '/')
}

export function Sidebar() {
  const pathname = usePathname()
  const [maisAberto, setMaisAberto] = useState(false)
  const maisRef = useRef<HTMLDivElement>(null)

  // No mobile mostramos os primeiros itens + botão "Mais" com o resto num
  // bottom-sheet — nenhuma rota logada fica inacessível (US-014).
  const { primary, overflow } = splitNav(NAV, PRIMARY_NAV_COUNT)
  const overflowAtivo = overflow.some((item) => isActive(pathname, item.href))

  // Fecha por clique fora ou Esc — mesmo padrão do menu de usuário em header.tsx.
  // (O sheet fecha ao navegar pelo onClick de cada item de overflow.)
  useEffect(() => {
    if (!maisAberto) return
    function onClickOutside(e: MouseEvent) {
      if (maisRef.current && !maisRef.current.contains(e.target as Node)) {
        setMaisAberto(false)
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setMaisAberto(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [maisAberto])

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sidebar-glass fixed inset-y-0 left-0 z-30 hidden w-[220px] flex-col border-r border-border lg:flex">
        {/* Nav — pt-16 acomoda o header fixo (h-14) */}
        <nav className="flex flex-1 flex-col gap-0.5 px-3 pt-16">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href)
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

      {/* Mobile bottom nav — itens fixos + "Mais" (overflow) */}
      <nav
        aria-label="Navegação principal"
        className="sidebar-glass fixed bottom-0 inset-x-0 z-30 flex h-14 items-stretch justify-around border-t border-border lg:hidden"
      >
        {primary.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={[
                'flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                active ? 'text-brand' : 'text-subtle',
              ].join(' ')}
            >
              <Icon className={['h-5 w-5', active ? 'text-brand' : 'text-subtle'].join(' ')} />
              {label}
            </Link>
          )
        })}

        {overflow.length > 0 && (
          <div ref={maisRef} className="relative flex flex-1">
            <button
              type="button"
              onClick={() => setMaisAberto((v) => !v)}
              aria-haspopup="true"
              aria-expanded={maisAberto}
              aria-controls="nav-mais-sheet"
              className={[
                'flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                maisAberto || overflowAtivo ? 'text-brand' : 'text-subtle',
              ].join(' ')}
            >
              <MoreHorizontal
                className={['h-5 w-5', maisAberto || overflowAtivo ? 'text-brand' : 'text-subtle'].join(' ')}
              />
              Mais
            </button>

            {maisAberto && (
              <div
                id="nav-mais-sheet"
                role="menu"
                aria-label="Mais áreas"
                className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 absolute bottom-full right-1 mb-1 w-52 overflow-hidden rounded-2xl border border-border bg-popover py-1 text-popover-foreground shadow-lg"
              >
                {overflow.map(({ href, label, icon: Icon }) => {
                  const active = isActive(pathname, href)
                  return (
                    <Link
                      key={href}
                      href={href}
                      role="menuitem"
                      onClick={() => setMaisAberto(false)}
                      aria-current={active ? 'page' : undefined}
                      className={[
                        'flex min-h-[44px] items-center gap-2.5 px-4 text-[13px] font-medium transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand',
                        active ? 'bg-brand/10 text-brand' : 'text-foreground hover:bg-brand/10',
                      ].join(' ')}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {label}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </nav>
    </>
  )
}
