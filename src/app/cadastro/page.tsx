'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/theme-toggle'
import { Wordmark } from '@/components/ui/wordmark'
import { signUpWithPassword, type SignupState } from './actions'

const initial: SignupState = { ok: true, data: undefined }

export default function CadastroPage() {
  const [state, action, pending] = useActionState(signUpWithPassword, initial)

  return (
    <main className="mesh-bg relative min-h-screen flex items-center justify-center px-4 py-8">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-sm card-glass p-7">
        <div className="mb-6 text-center">
          <Wordmark className="text-3xl" />
          <p className="mt-2 text-[15px] text-muted-foreground">Crie sua conta grátis</p>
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
              autoComplete="new-password"
              placeholder="Ao menos 8 caracteres"
              required
              minLength={8}
              disabled={pending}
              className="h-12 text-base"
            />
          </div>

          <div className="flex items-start gap-2.5">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              value="on"
              required
              disabled={pending}
              className="mt-0.5 h-5 w-5 shrink-0 accent-brand"
            />
            <Label htmlFor="consent" className="text-[13px] font-normal leading-snug text-muted-foreground">
              Li e aceito os{' '}
              <Link href="/termos" target="_blank" className="text-brand underline underline-offset-2">
                Termos de Uso
              </Link>{' '}
              e a{' '}
              <Link href="/privacidade" target="_blank" className="text-brand underline underline-offset-2">
                Política de Privacidade
              </Link>
              .
            </Label>
          </div>

          {!state.ok && (
            <p className="text-sm text-destructive" role="alert">
              {state.error}
            </p>
          )}

          <Button type="submit" disabled={pending} size="lg" className="w-full h-12 text-base">
            {pending ? 'Criando…' : 'Criar conta grátis'}
          </Button>
        </form>

        <p className="mt-6 text-center text-[13px] text-muted-foreground">
          Já tem conta?{' '}
          <Link href="/login" className="text-brand underline underline-offset-2">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  )
}
