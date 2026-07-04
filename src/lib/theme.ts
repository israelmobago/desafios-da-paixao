// Lógica pura de tema — sem imports de React, next-themes ou DOM (Regra 1/3).
// O provider (next-themes) e o botão de toggle consomem estas funções.

export type Theme = 'light' | 'dark'

export const THEMES: readonly Theme[] = ['light', 'dark'] as const

/** Tema padrão do produto: light é explícito (não seguimos a preferência do SO). */
export const DEFAULT_THEME: Theme = 'light'

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

/** Alterna entre os dois temas. */
export function cycleTheme(current: Theme): Theme {
  return current === 'light' ? 'dark' : 'light'
}

/**
 * Resolve o tema inicial. Respeita a preferência salva se válida; caso
 * contrário cai para o padrão (light). Por decisão de produto NÃO seguimos a
 * preferência do SO — light é o padrão explícito.
 */
export function resolveInitialTheme(stored: string | null): Theme {
  return isTheme(stored) ? stored : DEFAULT_THEME
}
