import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeading } from '@/components/ui/page-heading'
import { StatusPill } from '@/components/ui/status-pill'
import { PLANO } from '@/content/plano'
import { resumoPlano } from '@/lib/plano'
import { getDiasCompletos } from '@/server/plano'
import { toggleDayAction } from './actions'

export const metadata: Metadata = {
  title: 'Plano de 7 Dias — Desafios da Paixão',
  description: 'Uma trilha diária: diagnóstico, ajuste de postura, primeiros micro-desafios e decisão.',
}

export default async function PlanoPage() {
  const diasCompletos = await getDiasCompletos()
  const progresso = resumoPlano(diasCompletos)
  const feitos = new Set(diasCompletos)

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <PageHeading>Plano de 7 Dias</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Uma trilha no seu tempo: do diagnóstico ao ajuste de postura, aos primeiros micro-desafios
          e à decisão. Um dia de cada vez — sem pressa, sem cobrança.
        </p>
      </div>

      <section className="card-glass p-5">
        <StatusPill tone={progresso.concluido ? 'success' : 'brand'}>
          {progresso.concluido ? 'Trilha concluída' : `Dia ${progresso.diaAtual} de ${progresso.total}`}
        </StatusPill>
        <p className="mt-2 text-[13px] leading-snug text-muted-foreground">
          {progresso.concluido
            ? 'Você percorreu os 7 dias. Releia o seu padrão e siga com a decisão que respeita o seu valor.'
            : 'Avance no seu ritmo. Cada dia concluído é um passo de estratégia, não de ansiedade.'}
        </p>
        <p className="mt-3 text-[12px] text-subtle">
          {progresso.completos} de {progresso.total} dias · {progresso.pct}%
        </p>
      </section>

      <ol className="space-y-2">
        {PLANO.map((d) => {
          const done = feitos.has(d.dia)
          return (
            <li key={d.dia} className="card-glass p-4">
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${
                    done ? 'bg-success/15 text-success' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : d.dia}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[15px] font-semibold text-foreground">{d.titulo}</h2>
                  <p className="text-[12px] text-subtle">{d.foco}</p>
                  <p className="mt-1.5 text-[13px] leading-snug text-muted-foreground">{d.descricao}</p>
                  <p className="mt-2 text-[13px] leading-snug text-foreground">
                    <span className="font-medium">Tarefa: </span>
                    {d.tarefa}
                  </p>
                  <form action={toggleDayAction} className="mt-3">
                    <input type="hidden" name="day" value={d.dia} />
                    <input type="hidden" name="completed" value={done ? 'false' : 'true'} />
                    <Button type="submit" variant={done ? 'outline' : 'default'} size="sm">
                      {done ? 'Desmarcar' : 'Marcar como feito'}
                    </Button>
                  </form>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
