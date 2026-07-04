'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { addEntryAction, type DiarioState } from './actions'

const initial: DiarioState = { ok: true, data: undefined }

const SELECT_CLASS =
  'h-11 w-full rounded-lg border border-border bg-card px-3 text-[14px] text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none'

// `resetKey` vem do servidor (nº de entradas). Quando uma entrada é adicionada e
// a lista revalida, o key muda e os campos remontam limpos.
export function DiarioForm({ resetKey }: { resetKey: number }) {
  const [state, action, pending] = useActionState(addEntryAction, initial)

  return (
    <form action={action} className="card-glass space-y-4 p-4">
      <div className="space-y-2">
        <Label htmlFor="initiator" className="text-[14px]">
          Quem puxou a conversa?
        </Label>
        <select key={`init-${resetKey}`} id="initiator" name="initiator" required disabled={pending} className={SELECT_CLASS}>
          <option value="ELA">Eu puxei</option>
          <option value="ELE">Ele puxou</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="quality" className="text-[14px]">
          Como foi a resposta dele?
        </Label>
        <select key={`qual-${resetKey}`} id="quality" name="quality" required disabled={pending} className={SELECT_CLASS} defaultValue="NEUTRA">
          <option value="POSITIVA">Positiva — calorosa, com interesse</option>
          <option value="NEUTRA">Neutra — respondeu sem muito</option>
          <option value="NEGATIVA">Negativa — fria ou sumida</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="nota" className="text-[14px]">
          Nota (opcional)
        </Label>
        <textarea
          key={`nota-${resetKey}`}
          id="nota"
          name="nota"
          maxLength={280}
          rows={2}
          disabled={pending}
          placeholder="Um detalhe curto para lembrar do contexto."
          className="w-full rounded-lg border border-border bg-card px-3 py-2 text-[14px] text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none"
        />
      </div>

      {!state.ok && (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? 'Registrando…' : 'Registrar interação'}
      </Button>
    </form>
  )
}
