import type { Metadata } from 'next'
import { Trash2 } from 'lucide-react'
import { PageHeading } from '@/components/ui/page-heading'
import { StatusPill, type StatusTone } from '@/components/ui/status-pill'
import { analisarReciprocidade, type PadraoVeredito } from '@/lib/reciprocidade'
import { listReciprocityEntries } from '@/server/reciprocidade'
import { DiarioForm } from './DiarioForm'
import { deleteEntryAction } from './actions'

export const metadata: Metadata = {
  title: 'Diário de Reciprocidade — Desafios da Paixão',
  description: 'Registre quem puxa conversa e a qualidade das respostas para enxergar o padrão.',
}

const TONE: Record<PadraoVeredito, StatusTone> = {
  'poucos-dados': 'neutral',
  reciproco: 'success',
  desequilibrado: 'warning',
  'voce-investe-demais': 'danger',
}

const INICIATIVA_LABEL = { ELA: 'Você puxou', ELE: 'Ele puxou' } as const
const QUALIDADE_LABEL = { POSITIVA: 'Positiva', NEUTRA: 'Neutra', NEGATIVA: 'Negativa' } as const
const QUALIDADE_TONE: Record<'POSITIVA' | 'NEUTRA' | 'NEGATIVA', StatusTone> = {
  POSITIVA: 'success',
  NEUTRA: 'neutral',
  NEGATIVA: 'danger',
}

export default async function DiarioPage() {
  const entries = await listReciprocityEntries()
  const padrao = analisarReciprocidade(
    entries.map((e) => ({ initiator: e.initiator, quality: e.quality })),
  )

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <PageHeading>Diário de Reciprocidade</PageHeading>
        <p className="mt-1 text-[13px] text-subtle">
          Registre quem puxa conversa e a qualidade das respostas. O padrão te mostra se há troca de
          verdade — ou se você está investindo sozinha.
        </p>
      </div>

      <section className="card-glass p-5">
        <StatusPill tone={TONE[padrao.veredito]}>{padrao.titulo}</StatusPill>
        <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{padrao.mensagem}</p>
        {padrao.veredito !== 'poucos-dados' && (
          <p className="mt-3 text-[12px] text-subtle">
            {padrao.total} registros · você puxou {padrao.iniciativaElaPct}%
          </p>
        )}
      </section>

      <DiarioForm resetKey={entries.length} />

      {entries.length > 0 && (
        <ul className="space-y-2">
          {entries.map((e) => (
            <li key={e.id} className="card-glass flex items-start justify-between gap-3 p-3.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-medium text-foreground">
                    {INICIATIVA_LABEL[e.initiator]}
                  </span>
                  <StatusPill tone={QUALIDADE_TONE[e.quality]}>
                    {QUALIDADE_LABEL[e.quality]}
                  </StatusPill>
                  <span className="text-[12px] text-subtle">
                    {e.occurredOn.toLocaleDateString('pt-BR')}
                  </span>
                </div>
                {e.nota && (
                  <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{e.nota}</p>
                )}
              </div>
              <form action={deleteEntryAction}>
                <input type="hidden" name="id" value={e.id} />
                <button
                  type="submit"
                  aria-label="Excluir registro"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-subtle transition-colors hover:bg-danger/10 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
