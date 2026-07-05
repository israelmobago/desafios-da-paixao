'use client'

import { useActionState, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { changePasswordAction, type ChangePasswordState } from './actions'

const initial: ChangePasswordState = { ok: true, data: undefined }

// Troca da própria senha (usuário logado). Dois campos com confirmação; no
// sucesso limpa o formulário e mostra feedback inline. `changed` distingue o
// estado inicial (ok:true) de um sucesso real, já que ambos são ok:true.
export function ChangePasswordForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [changed, setChanged] = useState(false)
  const [state, action, pending] = useActionState(
    async (prev: ChangePasswordState, formData: FormData) => {
      const result = await changePasswordAction(prev, formData)
      setChanged(result.ok)
      if (result.ok) formRef.current?.reset()
      return result
    },
    initial,
  )

  return (
    <form ref={formRef} action={action} className="space-y-3">
      <div className="space-y-1">
        <Label htmlFor="password">Nova senha</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="mín. 8 caracteres"
          required
          minLength={8}
          disabled={pending}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="confirmPassword">Confirmar nova senha</Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="repita a senha"
          required
          minLength={8}
          disabled={pending}
        />
      </div>

      {!state.ok && (
        <p className="text-sm text-danger" role="alert">
          {state.error}
        </p>
      )}
      {state.ok && changed && (
        <p className="text-sm text-success" role="status" aria-live="polite">
          Senha alterada.
        </p>
      )}

      <Button type="submit" className="h-11" disabled={pending}>
        {pending ? 'Salvando…' : 'Trocar senha'}
      </Button>
    </form>
  )
}
