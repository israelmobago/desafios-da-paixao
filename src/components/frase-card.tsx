'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

// Frase pronta com botão de copiar. Usado na biblioteca e no gerador.
export function FraseCard({ frase }: { frase: string }) {
  const [copied, setCopied] = useState(false)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(frase)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard indisponível (ex.: contexto inseguro) — silencioso
    }
  }

  return (
    <div className="flex items-start justify-between gap-3 rounded-xl bg-secondary px-3.5 py-3">
      <p className="text-[13px] leading-snug text-foreground">{frase}</p>
      <button
        type="button"
        onClick={copiar}
        aria-label="Copiar frase"
        className="mt-0.5 shrink-0 rounded-full p-1.5 text-subtle transition-colors hover:bg-brand/10 hover:text-brand"
      >
        {copied ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  )
}
