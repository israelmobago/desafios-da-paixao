# US-012 — Admin: criar/deletar usuários
**Status:** shipped (main)
**Persona:** Admin

## 1. O que quero
Como admin, criar e deletar usuários do app (já confirmados) por uma tela restrita, sem depender de
fluxo de e-mail.

## 2. Como
Tela `/admin/usuarios`, restrita a `ADMIN_EMAIL`. A autorização pura (`src/lib/admin.ts`,
`isAdmin`) decide quem é admin; a criação/remoção (`src/lib/admin-users.ts`) usa o service role do
Supabase para criar usuários já confirmados e deletar. Não-admin não acessa a rota.

## 3. O que NÃO quero
- Qualquer usuário não-admin acessar `/admin/usuarios` ou executar as ações.
- Comparação de admin frágil (case/espaços) liberar acesso indevido.
- Criar usuário que precise confirmar e-mail (é auto-confirmado por service role).

## 4. Como validar
- [ ] Dado um e-mail = `ADMIN_EMAIL`, quando checo `isAdmin`, então true.
- [ ] Dado um e-mail qualquer, quando checo `isAdmin`, então false.
- [ ] Dado admin logado, quando cria um usuário, então ele nasce confirmado e consegue logar.
- [ ] Dado não-admin, quando acessa `/admin/usuarios`, então é bloqueado.

## Rastreabilidade
- Lógica pura: `src/lib/admin.ts` (+ `admin.test.ts`), `src/lib/admin-users.ts` (+ `admin-users.test.ts`)
- Tela: `src/app/(app)/admin/usuarios/`
- E2E: `tests/admin-users.spec.ts`
