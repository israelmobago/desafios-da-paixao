'use client'

import { useActionState, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { resetPasswordAction, type ResetPasswordState } from './actions'

const initial: ResetPasswordState = { status: 'idle' }

// Redefinir senha de um usuário pelo admin. Fica recolhido até clicar; ao
// expandir, mostra um campo de senha nova. A senha é entregue por fora
// (WhatsApp/DM) — não há e-mail no fluxo.
export function ResetPasswordButton({ userId, email }: { userId: string; email: string }) {
  const [open, setOpen] = useState(false)
  const [state, action, pending] = useActionState(resetPasswordAction, initial)

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
      >
        Redefinir senha
      </button>
    )
  }

  return (
    <form action={action} className="flex flex-col items-end gap-1">
      <input type="hidden" name="userId" value={userId} />
      <div className="flex items-center gap-1">
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="nova senha"
          aria-label={`Nova senha para ${email}`}
          required
          minLength={8}
          disabled={pending}
          className="h-8 w-36 text-xs"
        />
        <Button type="submit" disabled={pending} className="h-8 px-2 text-xs">
          {pending ? '...' : 'Salvar'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={pending}
          onClick={() => setOpen(false)}
          className="h-8 px-2 text-xs"
        >
          Cancelar
        </Button>
      </div>
      {state.status === 'error' && state.message && (
        <p role="alert" className="text-xs text-danger">
          {state.message}
        </p>
      )}
      {state.status === 'success' && state.message && (
        <p role="status" className="text-xs text-success">
          {state.message}
        </p>
      )}
    </form>
  )
}
