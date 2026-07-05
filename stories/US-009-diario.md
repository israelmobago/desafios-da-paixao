# US-009 — Diário de reciprocidade
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Registrar quem puxou cada conversa (eu / ele) e a qualidade da resposta, e ver o **padrão** ao
longo do tempo — para enxergar se há reciprocidade real ou se estou investindo demais.

## 2. Como
Entradas persistidas (model `ReciprocityEntry`) via `src/server/reciprocidade.ts` com authz por
dono (`userId` da sessão, nunca do cliente). A análise pura `analisarReciprocidade`
(`src/lib/reciprocidade.ts`) devolve o veredito: `poucos-dados` (<3), `reciproco`,
`desequilibrado`, ou `voce-investe-demais` (ela ≥70% e qualidade média negativa).

## 3. O que NÃO quero
- **Guardrail de marca:** quando ela puxa quase tudo e recebe frieza, o veredito é recolher a
  energia — nunca "insista mais".
- Uma usuária ver/editar entrada de outra (authz por dono é obrigatório).
- Emitir veredito forte com menos de 3 registros (mínimo `poucos-dados`).
- Analisar dentro da Server Action (cálculo vem de `src/lib`).

## 4. Como validar
- [ ] Dado <3 entradas, quando analiso, então veredito = poucos-dados.
- [ ] Dado ela ≥70% da iniciativa e qualidade média < 0, quando analiso, então veredito = voce-investe-demais.
- [ ] Dado iniciativa equilibrada e qualidade positiva, quando analiso, então veredito = reciproco.
- [ ] Dado usuária A logada, quando lista/deleta, então só acessa as próprias entradas.

## Rastreabilidade
- Lógica pura: `src/lib/reciprocidade.ts` (+ `reciprocidade.test.ts`)
- Dados: `src/server/reciprocidade.ts` (list/add/delete com authz), model `ReciprocityEntry`
- Tela: `src/app/(app)/diario/`
- E2E: `tests/diario.spec.ts`
