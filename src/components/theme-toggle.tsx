'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { cycleTheme, type Theme } from '@/lib/theme'

// Só sabemos o tema real no cliente; evita mismatch de hidratação sem
// setState-em-effect.
function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const mounted = useIsClient()

  const current = ((theme ?? resolvedTheme) as Theme) ?? 'light'
  const isDark = mounted && current === 'dark'
  const next = cycleTheme(current)
  const label = next === 'dark' ? 'Ativar modo escuro' : 'Ativar modo claro'

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-brand/10 hover:text-foreground"
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  )
}
