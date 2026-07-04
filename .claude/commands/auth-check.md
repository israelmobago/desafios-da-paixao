---
description: Implementação de auth Supabase (e-mail+senha / magic link) + middleware Next.js
---

Checklist de implementação de auth:

**Arquivos já presentes no boilerplate:**
- `src/lib/supabase/server.ts` — cliente server-side (usando `@supabase/ssr`)
- `src/lib/supabase/client.ts` — cliente browser-side
- `src/middleware.ts` + `src/lib/middleware-action.ts` — proteção de rotas
- `src/app/login/page.tsx` — formulário de login

**Middleware (`src/lib/middleware-action.ts`) deve:**
- [ ] Manter só as rotas realmente públicas em `PUBLIC_PATHS` (ex.: webhooks de servidores externos sem sessão de usuário)
- [ ] Verificar sessão Supabase em toda rota protegida
- [ ] Redirecionar para `/login` se não autenticado
- [ ] Redirecionar para `/dashboard` (ou a rota pós-login que fizer sentido) se autenticado

**Fluxo magic link:**
```
POST /api/auth/send-link → supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: '/auth/callback' } })
→ usuário clica no link do e-mail
→ src/app/auth/callback/route.ts confirma a sessão
→ redirect via getPostAuthRedirect(user)
```

**Segurança:**
- [ ] `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` nunca usada server-side para operações privilegiadas
- [ ] `SUPABASE_SERVICE_ROLE_KEY` usada apenas em route handlers / server actions (nunca no browser)
- [ ] Cookies de sessão httpOnly via `@supabase/ssr`

**Validação:**
- Testar fluxo completo: enviar magic link → receber e-mail (Inbucket em dev) → clicar → entrar em `/dashboard`
- Testar middleware: rota protegida sem sessão → redirect para `/login`

Fonte: skill de auth do boilerplate
