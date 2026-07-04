'use client'

import { useState } from 'react'
import { RotateCcw, ArrowLeft, Check } from 'lucide-react'
import { CHECKLIST, type ChecklistId, type ChecklistRespostas } from '@/content/checklist'
import { avaliarChecklist, type Veredito } from '@/lib/checklist'
import { StatusPill, type StatusTone } from '@/components/ui/status-pill'

const TONE: Record<Veredito, StatusTone> = {
  enviar: 'success',
  reescrever: 'warning',
  esperar: 'danger',
}

const LABEL: Record<Veredito, string> = {
  enviar: 'Pode enviar',
  reescrever: 'Reescreva',
  esperar: 'Espere',
}

const OPCOES = [
  { value: 'sim' as const, label: 'Sim' },
  { value: 'nao' as const, label: 'Não' },
]

export function ChecklistQuiz() {
  const [step, setStep] = useState(0)
  const [respostas, setRespostas] = useState<Partial<ChecklistRespostas>>({})

  const total = CHECKLIST.length
  const completo = Object.keys(respostas).length === total
  const showResult = step >= total

  function escolher(id: ChecklistId, value: 'sim' | 'nao') {
    setRespostas((prev) => ({ ...prev, [id]: value }))
    setStep((s) => s + 1)
  }

  function recomecar() {
    setRespostas({})
    setStep(0)
  }

  if (showResult && completo) {
    const resultado = avaliarChecklist(respostas as ChecklistRespostas)
    return (
      <div className="space-y-5">
        <div className="card-glass p-5">
          <StatusPill tone={TONE[resultado.veredito]}>{LABEL[resultado.veredito]}</StatusPill>
          <h2 className="mt-3 font-heading text-lg font-semibold text-foreground">
            {resultado.titulo}
          </h2>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{resultado.mensagem}</p>

          <ul className="mt-4 space-y-2">
            {resultado.dicas.map((d) => (
              <li key={d} className="flex gap-2 text-[13px] text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={recomecar}
          className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer checklist
        </button>
      </div>
    )
  }

  const pergunta = CHECKLIST[Math.min(step, total - 1)]
  const selecionada = respostas[pergunta.id]

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${(step / total) * 100}%` }}
          />
        </div>
        <span className="text-[12px] tabular-nums text-subtle">
          {step + 1}/{total}
        </span>
      </div>

      <div className="card-glass p-5">
        <h2 className="font-heading text-[16px] font-semibold text-foreground">{pergunta.texto}</h2>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {OPCOES.map((opcao) => {
            const active = selecionada === opcao.value
            return (
              <button
                key={opcao.value}
                type="button"
                onClick={() => escolher(pergunta.id, opcao.value)}
                className={[
                  'min-h-[44px] rounded-xl border px-3.5 py-3 text-center text-[14px] transition-colors',
                  active
                    ? 'border-brand bg-brand/10 text-brand'
                    : 'border-border bg-card text-foreground hover:border-brand/40 hover:bg-brand/5',
                ].join(' ')}
              >
                {opcao.label}
              </button>
            )
          })}
        </div>
      </div>

      {step > 0 && (
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </button>
      )}
    </div>
  )
}
