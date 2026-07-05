# US-003 — Exclusão de conta (LGPD)
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Excluir minha conta e todos os meus dados de forma definitiva, exercendo meu direito à exclusão
(LGPD), sem deixar rastro de informação pessoal.

## 2. Como
Tela `/conta` com ação de exclusão que roda uma **purga transacional**: apaga as entradas do
usuário (Diário de Reciprocidade, progresso do Plano) e o próprio usuário do Supabase Auth, tudo
ou nada. Confirmação explícita antes de executar.

## 3. O que NÃO quero
- Exclusão parcial que deixe dados órfãos (entradas sem dono).
- Apagar conta sem confirmação da usuária.
- Falha silenciosa: se a transação falhar, nada é apagado.

## 4. Como validar
- [ ] Dado um usuário com entradas no Diário/Plano, quando exclui a conta, então usuário e todas as entradas somem juntos (transação).
- [ ] Dado o clique em excluir, quando não confirma, então nada é apagado.
- [ ] Dado a conta excluída, quando tenta logar de novo, então não consegue (usuário não existe mais).

## Rastreabilidade
- Auth/infra: `src/lib/auth-actions.ts`, purga em `src/server/`
- Tela: `src/app/(app)/conta/`
- E2E: `tests/signup-delete.spec.ts`
- Nota: purga transacional confirmada por script direto (ver handoff) — não há bug de dado órfão.
