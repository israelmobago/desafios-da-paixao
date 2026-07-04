'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { DEFAULT_THEME, THEMES } from '@/lib/theme'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={DEFAULT_THEME}
      enableSystem={false}
      themes={[...THEMES]}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  )
}
