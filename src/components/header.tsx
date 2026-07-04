'use client'

import { useRef, useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { UserCircle, LogOut, Users, Settings } from 'lucide-react'
import { signOut } from '@/lib/auth-actions'
import { ThemeToggle } from '@/components/theme-toggle'
import { Wordmark } from '@/components/ui/wordmark'

interface HeaderProps {
  userEmail: string
  isAdmin: boolean
}

export function Header({ userEmail, isAdmin }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [, startTransition] = useTransition()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  return (
    <header className="sidebar-glass fixed inset-x-0 top-0 z-40 flex h-14 items-center border-b border-border lg:pl-[220px]">
      <div className="flex w-full items-center justify-between px-4">
        {/* Logo */}
        <Link href="/dashboard" className="hover:opacity-80 transition-opacity duration-100">
          <Wordmark className="text-[17px]" />
        </Link>

        <div className="flex items-center gap-1">
        <ThemeToggle />

        {/* User menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu do usuário"
            aria-expanded={open}
            className="flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[13px] text-muted-foreground hover:bg-brand/10 hover:text-foreground transition-colors duration-100"
          >
            <UserCircle className="h-5 w-5" />
            <span className="hidden sm:block max-w-[160px] truncate">{userEmail}</span>
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-1 w-56 rounded-2xl border border-border bg-popover py-1 text-popover-foreground shadow-lg">
              {/* Email label (mobile only — hidden on sm+) */}
              <div className="block sm:hidden border-b border-border px-3 py-2">
                <p className="truncate text-[12px] text-muted-foreground">{userEmail}</p>
              </div>

              <Link
                href="/conta"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-brand/10 transition-colors"
              >
                <Settings className="h-4 w-4 text-brand" />
                Minha conta
              </Link>

              {isAdmin && (
                <Link
                  href="/admin/usuarios"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-brand/10 transition-colors"
                >
                  <Users className="h-4 w-4 text-brand" />
                  Usuários
                </Link>
              )}

              <div className={isAdmin ? 'border-t border-border mt-1 pt-1' : ''}>
                <button
                  onClick={() => {
                    setOpen(false)
                    startTransition(() => { signOut() })
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-[13px] hover:bg-danger/10 hover:text-danger transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  Sair
                </button>
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </header>
  )
}
