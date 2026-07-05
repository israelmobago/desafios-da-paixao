# US-010 — Plano de 7 dias
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Ferramentas com estado · **Fase:** 4
**Prioridade:** Média-alta (dá um caminho guiado de 1 semana)

## Contexto
Muita usuária sabe o que fazer, mas não em que ordem. O Plano de 7 dias dá a sequência
(diagnóstico → ajuste de postura → primeiros micro-desafios → decisão), com o guardrail de marca já
no Dia 1: se o Diagnóstico vier vermelho, o plano é recolher, não seguir reconquistando. Progresso
persistido com upsert idempotente por dono.

## 1. O que quero
Como usuária, quero **seguir uma trilha diária de 7 dias**, marcando cada dia concluído e vendo meu
progresso, para avançar um passo de cada vez rumo a uma decisão consciente.

## 2. Como
Conteúdo dos 7 dias em `src/content/plano.ts`. Progresso persistido (model `SevenDayProgress`,
`@@unique([userId, day])`) via `src/server/plano.ts` (`getProgress`/`toggleDay`, **upsert
idempotente**, authz por dono via `requireUser`). A lógica **pura** `resumoPlano`
(`src/lib/plano.ts`) calcula, a partir dos dias concluídos: `completos`, `pct`, `diaAtual` (menor
não-feito) e `concluido` — ignorando dias fora de 1..7.

## 3. O que NÃO quero
- **Guardrail de marca:** o Dia 1 é o Diagnóstico; se vier vermelho, a orientação é recolher e
  cuidar de si — não empurrar os próximos dias como reconquista.
- Marcar o mesmo dia duas vezes contar duplo (upsert idempotente por `[userId, day]`).
- Dia fora de 1..7 poluir o progresso (é filtrado na função pura).
- Calcular progresso na Server Action (vem de `src/lib`).
- Progresso de uma usuária afetar o de outra (authz por dono).

## 4. Como validar
- [ ] Dado nenhum dia feito, quando resumo, então `diaAtual` = 1, `pct` = 0, `concluido` = false.
- [ ] Dado dias 1..7 concluídos, quando resumo, então `concluido` = true, `pct` = 100, `diaAtual` = null.
- [ ] Dado o mesmo dia marcado 2x, quando resumo, então conta uma vez só (idempotente).
- [ ] Dado dias fora de 1..7 na lista, quando resumo, então são ignorados.
- [ ] Dado a usuária A, quando marca/desmarca, então só altera o próprio progresso (nunca o de B).

## Definição de Pronto (DoD)
- [ ] `resumoPlano` coberta por testes puros (vazio, completo, duplicado, fora de faixa) (`plano.test.ts`).
- [ ] `toggleDay` idempotente por `@@unique([userId, day])`, com authz por dono.
- [ ] E2E com usuário efêmero: marcar dia → persiste → desmarcar (`plano.spec.ts`).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/plano.ts`
- Lógica pura: `src/lib/plano.ts` (`resumoPlano`, + `plano.test.ts`)
- Dados: `src/server/plano.ts`, model `SevenDayProgress`
- Tela: `src/app/(app)/plano/`
- E2E: `tests/plano.spec.ts`
- Relacionadas: [[US-005-diagnostico]] (Dia 1), [[US-006-biblioteca]] (micro-desafios), [[US-003-exclusao-conta]]
