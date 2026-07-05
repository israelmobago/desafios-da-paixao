# US-003 — Exclusão de conta (LGPD)
**Status:** shipped (main)
**Persona:** Usuária
**Épico:** LGPD & conformidade · **Fase:** 1
**Prioridade:** Alta (direito legal — bloqueante para operar no Brasil)

## Contexto
O Diário guarda **dados íntimos de relacionamento** (categoria sensível pela LGPD). O direito de
exclusão não é opcional: a usuária precisa poder apagar **tudo** por conta própria (antes, só o
admin removia — §3 do roadmap). A remoção tem de ser atômica para não deixar dados órfãos.

## 1. O que quero
Como usuária, quero **excluir minha conta e todos os meus dados** de forma definitiva — exercendo
meu direito à exclusão (LGPD) — sem deixar rastro de informação pessoal, com uma confirmação clara
antes de acontecer.

## 2. Como
Tela `/conta` com um fluxo de **confirmação explícita** (padrão `DeleteAccountForm` + `ActionResult`).
A Action dispara uma **purga transacional**: apaga as entradas do usuário (Diário —
`ReciprocityEntry`; Plano — `SevenDayProgress`) **e** o próprio usuário do Supabase Auth, **tudo ou
nada**. Como `userId` é UUID do `auth.users` (sem FK cross-schema no Prisma), a ordem trata os
dependentes antes do usuário (§5). Autorização por dono: só a própria sessão pode se excluir.

## 3. O que NÃO quero
- Exclusão parcial que deixe dados órfãos (entradas sem dono).
- Apagar conta sem confirmação da usuária.
- Falha silenciosa: se a transação falhar, **nada** é apagado (rollback).
- Uma usuária conseguir disparar a exclusão de outra (authz por dono).

## 4. Como validar
- [ ] Dado um usuário com entradas no Diário/Plano, quando exclui a conta, então usuário e todas as entradas somem juntos (transação).
- [ ] Dado o clique em excluir, quando **não** confirma, então nada é apagado.
- [ ] Dado a conta excluída, quando tento logar de novo, então não consigo (usuário não existe mais).
- [ ] Dado uma falha no meio da purga, quando ocorre, então a transação faz rollback e nada é apagado.
- [ ] Dado a sessão da usuária A, quando a Action roda, então só apaga dados cujo `userId` = A.

## Definição de Pronto (DoD)
- [ ] Purga transacional (dependentes + usuário) validada; sem dado órfão (confirmado por script direto — ver handoff).
- [ ] E2E de signup→delete cobrindo o caminho feliz.
- [ ] Texto de privacidade descreve este direito ([[US-016-legais]]).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Auth/infra: `src/lib/auth-actions.ts`, purga em `src/server/`
- Tela: `src/app/(app)/conta/` (`DeleteAccountForm`)
- Models: `ReciprocityEntry`, `SevenDayProgress` (`prisma/schema.prisma`)
- E2E: `tests/signup-delete.spec.ts`
- Relacionadas: [[US-002-cadastro]], [[US-009-diario]], [[US-010-plano]], [[US-016-legais]]
