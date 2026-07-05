# US-009 — Diário de reciprocidade
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Ferramentas com estado · **Fase:** 4
**Prioridade:** Alta (mostra o padrão real — antídoto ao autoengano)

## Contexto
Registros de "quem puxa a conversa" são **dados sensíveis de relacionamento** por usuária → exigem
autorização por dono via `src/server` como choke point (§2). O valor é revelar o **padrão** que a
emoção esconde; o guardrail de marca aparece quando ela investe demais e recebe frieza: recolher, não
insistir.

## 1. O que quero
Como usuária, quero **registrar quem puxou cada conversa** (eu / ele) e a qualidade da resposta, e
**ver o padrão** ao longo do tempo — para enxergar se há reciprocidade real ou se estou investindo
demais.

## 2. Como
Entradas persistidas (model `ReciprocityEntry`) via `src/server/reciprocidade.ts`
(`addEntry`/`listEntries`/`deleteEntry`) com **authz por dono**: `userId` derivado da sessão
(`requireUser`), **nunca** do cliente; todo `where` inclui `userId`. Schema Zod da nova entrada em
`src/lib/validation.ts`; Action devolve `ActionResult`. A análise **pura** `analisarReciprocidade`
(`src/lib/reciprocidade.ts`) devolve o veredito: `poucos-dados` (< 3), `reciproco`, `desequilibrado`,
ou `voce-investe-demais` (ela ≥ 70% da iniciativa **e** qualidade média negativa).

## 3. O que NÃO quero
- **Guardrail de marca:** quando ela puxa quase tudo e recebe frieza, o veredito é recolher a
  energia — nunca "insista mais".
- Uma usuária ver/editar/excluir entrada de outra (authz por dono é obrigatório).
- Emitir veredito forte com menos de 3 registros (mínimo `poucos-dados`).
- Analisar/pontuar dentro da Server Action (cálculo vem de `src/lib`, puro).
- Logar o conteúdo do Diário (dado sensível — sem PII nos logs, §21).

## 4. Como validar
- [ ] Dado < 3 entradas, quando analiso, então veredito = `poucos-dados`.
- [ ] Dado ela ≥ 70% da iniciativa **e** qualidade média < 0, quando analiso, então veredito = `voce-investe-demais`.
- [ ] Dado ela ≥ 70% **ou** qualidade média < 0 (mas não ambos), quando analiso, então veredito = `desequilibrado`.
- [ ] Dado iniciativa equilibrada e qualidade positiva, quando analiso, então veredito = `reciproco`.
- [ ] Dado a usuária A logada, quando lista/deleta, então só acessa as próprias entradas (nunca as de B).

## Definição de Pronto (DoD)
- [ ] `analisarReciprocidade` coberta por testes puros nos 4 vereditos + limiares (`reciprocidade.test.ts`).
- [ ] `src/server` com authz por dono em todas as operações; Action com `ActionResult`.
- [ ] E2E com usuário efêmero: adicionar → ver padrão → excluir (`diario.spec.ts`).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Lógica pura: `src/lib/reciprocidade.ts` (`analisarReciprocidade`, + `reciprocidade.test.ts`)
- Validação: `src/lib/validation.ts` (schema da entrada)
- Dados: `src/server/reciprocidade.ts` (list/add/delete com authz), model `ReciprocityEntry`
- Tela: `src/app/(app)/diario/`
- E2E: `tests/diario.spec.ts`
- Relacionadas: [[US-003-exclusao-conta]] (purga), [[US-008-checklist]], [[US-010-plano]]
