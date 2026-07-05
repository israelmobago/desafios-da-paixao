# US-012 — Admin: criar/deletar usuários
**Status:** shipped (main)
**Persona:** Admin (equipe interna)
**Épico:** Operação & admin · **Fase:** 0 (MVP)
**Prioridade:** Média (operação interna; hoje é a mitigação de reset de senha)

## Contexto
Sem SMTP, não há auto-provisionamento por convite nem reset de senha por e-mail. O admin precisa de
uma tela restrita para criar/remover usuárias já confirmadas — inclusive é o **caminho atual** de
recuperação de acesso ([[US-019-recuperacao-senha]], Etapa A). Autorização pura por `ADMIN_EMAIL`.

## 1. O que quero
Como admin, quero **criar e deletar usuários** (já confirmados) por uma tela restrita, sem depender
de fluxo de e-mail, para gerir o acesso e socorrer quem ficou travada.

## 2. Como
Tela `/admin/usuarios`, restrita a `ADMIN_EMAIL`. A autorização **pura** (`src/lib/admin.ts`,
`isAdmin`) decide quem é admin (comparação robusta a case/espaços); a criação/remoção
(`src/lib/admin-users.ts`) usa o **service role** do Supabase para criar usuários já confirmados e
deletar (tratando dados órfãos, já que `userId` não tem FK cross-schema). Não-admin não acessa a
rota nem executa as ações (checagem no servidor, não só na UI).

## 3. O que NÃO quero
- Qualquer usuário não-admin acessar `/admin/usuarios` ou executar as ações (gate no servidor).
- Comparação de admin frágil (case/espaços/acento) liberar acesso indevido.
- Criar usuário que precise confirmar e-mail (é auto-confirmado por service role).
- Expor o service role fora de `src/server`/`src/lib` de admin.

## 4. Como validar
- [ ] Dado um e-mail = `ADMIN_EMAIL` (com variação de case/espaço), quando checo `isAdmin`, então true.
- [ ] Dado um e-mail qualquer, quando checo `isAdmin`, então false.
- [ ] Dado admin logado, quando cria um usuário, então ele nasce confirmado e consegue logar.
- [ ] Dado admin logado, quando deleta um usuário, então ele some e não consegue mais logar.
- [ ] Dado não-admin, quando acessa `/admin/usuarios` ou dispara a ação, então é bloqueado no servidor.

## Definição de Pronto (DoD)
- [ ] `isAdmin` coberta por testes puros incl. variações de case/espaço (`admin.test.ts`).
- [ ] `admin-users` (criar/deletar) testada (`admin-users.test.ts`); gate de rota no servidor.
- [ ] E2E do fluxo admin (`admin-users.spec.ts`).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Lógica pura: `src/lib/admin.ts` (`isAdmin`, + `admin.test.ts`), `src/lib/admin-users.ts` (+ `admin-users.test.ts`)
- Tela: `src/app/(app)/admin/usuarios/`
- E2E: `tests/admin-users.spec.ts`
- Relacionadas: [[US-019-recuperacao-senha]] (mitigação de reset), [[US-020-assinatura-pagamento]] (status de assinatura)
