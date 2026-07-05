# US-001 — Login por e-mail+senha
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Entrar no app com meu e-mail e senha por um único ponto de entrada, sem depender de link mágico
no e-mail nem de configurar nada.

## 2. Como
Tela `/login` com formulário e-mail+senha (Supabase Auth via Server Action). O middleware protege
todas as rotas exceto as públicas listadas em `PUBLIC_PATHS`; quem não está logado é redirecionado
para `/login`. Mensagens de erro traduzidas para português amigável (credencial inválida etc.).

## 3. O que NÃO quero
- Magic link (removido — não há domínio/SMTP próprio).
- Vazar detalhe técnico do erro do Supabase para a usuária.
- Deixar qualquer rota protegida acessível sem sessão.

## 4. Como validar
- [ ] Dado um usuário válido, quando envia e-mail+senha corretos, então é autenticado e vai para a área logada.
- [ ] Dado credencial errada, quando envia o formulário, então vê uma mensagem de erro clara em português (sem stack técnico).
- [ ] Dado um visitante sem sessão, quando acessa uma rota protegida, então é redirecionado para `/login`.
- [ ] Dado um caminho em `PUBLIC_PATHS`, quando acessa sem sessão, então NÃO é redirecionado.

## Rastreabilidade
- Lógica pura: `src/lib/auth.ts` (+ `auth.test.ts`), `src/lib/auth-errors.ts` (+ `auth-errors.test.ts`), `src/lib/middleware-action.ts` (+ `middleware-action.test.ts`)
- Auth/infra: `src/lib/auth-actions.ts`, `src/lib/supabase/`
- Tela: `src/app/login/`
- E2E: `tests/auth.spec.ts`
