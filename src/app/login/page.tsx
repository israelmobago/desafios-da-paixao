'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/theme-toggle'
import { Wordmark } from '@/components/ui/wordmark'
import { loginWithPassword, type LoginState } from './actions'

const initial: LoginState = { ok: true, data: undefined }

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginWithPassword, initial)

  return (
    <main className="mesh-bg relative min-h-screen flex items-center justify-center px-4 py-8">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm card-glass p-7">
        <div className="mb-6 text-center">
          <Wordmark className="text-3xl" />
          <p className="mt-2 text-[15px] text-muted-foreground">
            Acesse sua área exclusiva
          </p>
        </div>

        <form action={action} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[15px]">
              E-mail
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="seu@email.com"
              required
              disabled={pending}
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[15px]">
              Senha
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Sua senha"
              required
              minLength={8}
              disabled={pending}
              className="h-12 text-base"
            />
          </div>

          {!state.ok && (
            <p className="text-sm text-destructive" role="alert">
              {state.error}
            </p>
          )}

          <Button
            type="submit"
            disabled={pending}
            size="lg"
            className="w-full h-12 text-base"
          >
            {pending ? 'Entrando…' : 'Entrar'}
          </Button>
        </form>

        <p className="mt-6 text-center text-[13px] text-muted-foreground">
          Ainda não tem conta?{' '}
          <Link href="/cadastro" className="text-brand underline underline-offset-2">
            Criar conta grátis
          </Link>
        </p>
      </div>
    </main>
  )
}
