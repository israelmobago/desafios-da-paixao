# US-010 — Plano de 7 dias
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Seguir uma trilha diária de 7 dias — diagnóstico → ajuste de postura → primeiros micro-desafios →
decisão consciente — marcando cada dia concluído e vendo meu progresso.

## 2. Como
Conteúdo dos 7 dias em `src/content/plano.ts`. Progresso persistido (model `SevenDayProgress`,
`@@unique([userId, day])`) via `src/server/plano.ts` (`getProgress`/`toggleDay`, upsert
idempotente, authz por dono). A lógica pura `resumoPlano` (`src/lib/plano.ts`) calcula
completos/percentual/próximo dia a partir dos dias concluídos.

## 3. O que NÃO quero
- **Guardrail de marca:** o Dia 1 é o Diagnóstico; se vier vermelho, a orientação é recolher e
  cuidar de si — não empurrar os próximos dias como reconquista.
- Marcar o mesmo dia duas vezes contar duplo (upsert idempotente por `[userId, day]`).
- Dia fora de 1..7 poluir o progresso.
- Calcular progresso na Server Action (vem de `src/lib`).

## 4. Como validar
- [ ] Dado nenhum dia feito, quando resumo, então diaAtual = 1, pct = 0, concluido = false.
- [ ] Dado dias 1..7 concluídos, quando resumo, então concluido = true, pct = 100, diaAtual = null.
- [ ] Dado o mesmo dia marcado 2x, quando resumo, então conta uma vez só (idempotente).
- [ ] Dado dias fora de 1..7 na lista, quando resumo, então são ignorados.

## Rastreabilidade
- Conteúdo: `src/content/plano.ts`
- Lógica pura: `src/lib/plano.ts` (+ `plano.test.ts`)
- Dados: `src/server/plano.ts`, model `SevenDayProgress`
- Tela: `src/app/(app)/plano/`
- E2E: `tests/plano.spec.ts`
