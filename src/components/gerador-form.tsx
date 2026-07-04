'use client'

import { useState } from 'react'
import { Sparkles, Compass, TriangleAlert } from 'lucide-react'
import {
  SITUACOES,
  ESTADOS,
  OBJETIVOS,
  TONS,
  type Opcao,
} from '@/content/gerador'
import { gerarFrases, type FrasesGeradas } from '@/lib/gerador'
import { FraseCard } from '@/components/frase-card'
import { Button } from '@/components/ui/button'

function Grupo({
  titulo,
  opcoes,
  valor,
  onChange,
}: {
  titulo: string
  opcoes: Opcao[]
  valor: string
  onChange: (v: string) => void
}) {
  return (
    <div>
      <p className="mb-2 text-[12px] font-medium text-subtle">{titulo}</p>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => {
          const active = valor === o.value
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              className={[
                'rounded-full border px-3 py-1.5 text-[13px] transition-colors',
                active
                  ? 'border-brand bg-brand/10 text-brand'
                  : 'border-border bg-card text-muted-foreground hover:border-brand/40 hover:text-foreground',
              ].join(' ')}
            >
              {o.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function GeradorForm() {
  const [situacao, setSituacao] = useState(SITUACOES[0].value)
  const [estado, setEstado] = useState(ESTADOS[0].value)
  const [objetivo, setObjetivo] = useState(OBJETIVOS[0].value)
  const [tom, setTom] = useState(TONS[0].value)
  const [resultado, setResultado] = useState<FrasesGeradas | null>(null)

  function gerar() {
    setResultado(gerarFrases({ situacao, estado, objetivo, tom }))
  }

  return (
    <div className="space-y-5">
      <div className="card-glass space-y-4 p-5">
        <Grupo titulo="Quem é ele" opcoes={SITUACOES} valor={situacao} onChange={setSituacao} />
        <Grupo titulo="Como ele está" opcoes={ESTADOS} valor={estado} onChange={setEstado} />
        <Grupo titulo="Seu objetivo" opcoes={OBJETIVOS} valor={objetivo} onChange={setObjetivo} />
        <Grupo titulo="Tom da mensagem" opcoes={TONS} valor={tom} onChange={setTom} />

        <Button onClick={gerar} className="w-full">
          <Sparkles className="h-4 w-4" />
          Gerar frases
        </Button>
      </div>

      {resultado && (
        <div className="space-y-4">
          <div className="space-y-2">
            {resultado.frases.map((frase) => (
              <FraseCard key={frase} frase={frase} />
            ))}
          </div>

          <div className="card-glass p-4">
            <div className="flex gap-2.5">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="text-[12px] font-medium text-brand">Como enviar</p>
                <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">
                  {resultado.orientacao}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-warning/10 p-4">
            <div className="flex gap-2.5">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <div>
                <p className="text-[12px] font-medium text-warning">O que não fazer</p>
                <p className="mt-0.5 text-[13px] leading-snug text-foreground">
                  {resultado.alerta}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
