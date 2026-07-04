'use client'

import { useActionState, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { deleteAccountAction, type DeleteAccountState } from './actions'

const initial: DeleteAccountState = { ok: true, data: undefined }

export function DeleteAccountForm() {
  const [confirming, setConfirming] = useState(false)
  const [acknowledged, setAcknowledged] = useState(false)
  const [state, action, pending] = useActionState(deleteAccountAction, initial)

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="destructive"
        className="h-11"
        onClick={() => setConfirming(true)}
      >
        Excluir minha conta
      </Button>
    )
  }

  return (
    <form action={action} className="space-y-4">
      <div className="flex gap-2.5 rounded-xl border border-danger/30 bg-danger/5 p-4">
        <AlertTriangle className="h-5 w-5 shrink-0 text-danger" />
        <p className="text-[13px] leading-snug text-muted-foreground">
          Esta ação é <span className="font-semibold text-foreground">permanente</span>. Sua conta e
          todos os seus registros serão apagados e não poderão ser recuperados.
        </p>
      </div>

      <label className="flex items-start gap-2.5 text-[13px] text-muted-foreground">
        <input
          type="checkbox"
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
          disabled={pending}
          className="mt-0.5 h-5 w-5 shrink-0 accent-danger"
        />
        Entendo que a exclusão é permanente e quero continuar.
      </label>

      {!state.ok && (
        <p className="text-sm text-destructive" role="alert">
          {state.error}
        </p>
      )}

      <div className="flex gap-2">
        <Button type="submit" variant="destructive" className="h-11" disabled={!acknowledged || pending}>
          {pending ? 'Excluindo…' : 'Confirmar exclusão'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-11"
          disabled={pending}
          onClick={() => {
            setConfirming(false)
            setAcknowledged(false)
          }}
        >
          Cancelar
        </Button>
      </div>
    </form>
  )
}
