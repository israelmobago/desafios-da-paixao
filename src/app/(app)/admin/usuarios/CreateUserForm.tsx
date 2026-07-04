'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createUserAction, type CreateUserState } from './actions'

const initial: CreateUserState = { status: 'idle' }

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUserAction, initial)

  return (
    <form action={action} className="space-y-4">
      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
          {state.message}
        </p>
      )}
      {state.status === 'success' && state.message && (
        <p role="status" className="rounded-md bg-success/10 px-3 py-2 text-sm text-success">
          {state.message}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" name="email" type="email" autoComplete="off" placeholder="cliente@email.com" required disabled={pending} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" placeholder="mín. 8 caracteres" required minLength={8} disabled={pending} />
        </div>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? 'Criando...' : 'Criar usuário'}
      </Button>
    </form>
  )
}
