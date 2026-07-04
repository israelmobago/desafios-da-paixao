'use client'

import { useState } from 'react'
import Link from 'next/link'
import { RotateCcw, ArrowLeft, ArrowRight } from 'lucide-react'
import { PERGUNTAS, type Respostas } from '@/content/diagnostico'
import { classificar, type Cor } from '@/lib/diagnostico'
import { getMicroDesafio } from '@/content/micro-desafios'
import { StatusPill, type StatusTone } from '@/components/ui/status-pill'

const TONE: Record<Cor, StatusTone> = {
  verde: 'success',
  amarelo: 'warning',
  vermelho: 'danger',
}

const LABEL: Record<Cor, string> = {
  verde: 'Verde',
  amarelo: 'Amarelo',
  vermelho: 'Vermelho',
}

// Classes estáticas (Tailwind não gera a partir de strings interpoladas).
const DOT: Record<Cor, string> = {
  verde: 'bg-success',
  amarelo: 'bg-warning',
  vermelho: 'bg-danger',
}

export function DiagnosticoQuiz() {
  const [step, setStep] = useState(0)
  const [respostas, setRespostas] = useState<Partial<Respostas>>({})

  const total = PERGUNTAS.length
  const completo = Object.keys(respostas).length === total
  const showResult = step >= total

  function escolher(id: keyof Respostas, value: string) {
    setRespostas((prev) => ({ ...prev, [id]: value }))
    setStep((s) => s + 1)
  }

  function recomecar() {
    setRespostas({})
    setStep(0)
  }

  if (showResult && completo) {
    const resultado = classificar(respostas as Respostas)
    const sugestoes = resultado.sugestoes
      .map((slug) => getMicroDesafio(slug))
      .filter((d): d is NonNullable<typeof d> => Boolean(d))

    return (
      <div className="space-y-5">
        <div className="card-glass p-5">
          <StatusPill tone={TONE[resultado.cor]}>
            Situação {LABEL[resultado.cor]}
          </StatusPill>
          <h2 className="mt-3 font-heading text-lg font-semibold text-foreground">
            {resultado.titulo}
          </h2>
          <p className="mt-2 text-[13px] leading-snug text-muted-foreground">
            {resultado.mensagem}
          </p>

          <ul className="mt-4 space-y-2">
            {resultado.orientacoes.map((o) => (
              <li key={o} className="flex gap-2 text-[13px] text-foreground">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${DOT[resultado.cor]}`}
                />
                {o}
              </li>
            ))}
          </ul>
        </div>

        {sugestoes.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-heading text-[14px] font-semibold text-foreground">
              Micro-desafios sugeridos
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {sugestoes.map((d) => (
                <Link
                  key={d.slug}
                  href={`/biblioteca/${d.slug}`}
                  className="card-glass flex items-center justify-between gap-2 p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="text-[13px] font-medium text-foreground">{d.nome}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-subtle" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={recomecar}
          className="inline-flex items-center gap-1.5 text-[13px] text-subtle transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer diagnóstico
        </button>
      </div>
    )
  }

  const pergunta = PERGUNTAS[Math.min(step, total - 1)]
  const selecionada = respostas[pergunta.id]

  return (
    <div className="space-y-5">
      {/* Progresso */}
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
        <h2 className="font-heading text-[16px] font-semibold text-foreground">
          {pergunta.texto}
        </h2>
        <div className="mt-4 space-y-2">
          {pergunta.opcoes.map((opcao) => {
            const active = selecionada === opcao.value
            return (
              <button
                key={opcao.value}
                type="button"
                onClick={() => escolher(pergunta.id, opcao.value)}
                className={[
                  'flex w-full items-center rounded-xl border px-3.5 py-3 text-left text-[13px] transition-colors',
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
