# US-011 — Trilhas por situação
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Trilhas guiadas · **Fase:** 3
**Prioridade:** Alta (conecta as ferramentas num roteiro por situação)

## Contexto
As ferramentas existem soltas; a Trilha as costura num roteiro para a situação real da usuária (ele
sumiu, reconquistar o ex, casual, relação fria, despertar interesse). O guardrail de marca é
estrutural: nas situações de risco de insistência, o **primeiro passo é o Diagnóstico**, que segura
"não insistir" em sinal vermelho. Conteúdo concreto (sem "engine"), validado por função pura.

## 1. O que quero
Como usuária, quero **escolher a minha situação** e seguir uma trilha guiada que me leva pelas telas
certas, na ordem certa, para não me perder entre as ferramentas.

## 2. Como
5 trilhas em `src/content/trilhas.ts`, cada uma com passos que apontam para rotas **que já existem**
(diagnóstico, biblioteca, gerador, diário, checklist) por slug. A validação **pura**
`hrefTrilhaValido` (`src/lib/trilhas.ts`) garante que todo passo aponta para uma rota real, checada
nas invariantes de conteúdo. Telas `/trilhas` (lista) e `/trilhas/[slug]` (detalhe); slug
inexistente → `not-found`. Mantido **concreto** (regra dos 3 — sem abstração de "motor de trilha").

## 3. O que NÃO quero
- **Guardrail de marca:** nas situações de risco (ele sumiu / reconquistar o ex), o **1º passo é o
  Diagnóstico** — a trilha para ali se houver bloqueio/pedido de espaço.
- Passo apontando para rota inexistente (quebra `hrefTrilhaValido` / invariante).
- Slug de trilha inexistente navegável (deve dar `not-found`, não crash).
- Criar "engine" genérico de trilha antes de haver 3 usos reais (YAGNI).

## 4. Como validar
- [ ] Dado `/trilhas`, quando carrega, então lista as 5 trilhas por situação.
- [ ] Dado qualquer passo de qualquer trilha, quando valido, então `hrefTrilhaValido` é true (rota real).
- [ ] Dado uma trilha de risco (ele sumiu / reconquistar), quando abro, então o 1º passo é o Diagnóstico.
- [ ] Dado um passo com href inexistente (regressão), quando as invariantes rodam, então o teste falha.
- [ ] Dado um slug inexistente, quando acesso `/trilhas/[slug]`, então recebo `not-found` (não crash).

## Definição de Pronto (DoD)
- [ ] `hrefTrilhaValido` + invariantes cobrindo todos os passos das 5 trilhas (`trilhas.test.ts`, `content-invariants.test.ts`).
- [ ] 1º passo = Diagnóstico nas trilhas de risco (verificado no conteúdo).
- [ ] E2E de smoke da lista + detalhe (`trilhas.spec.ts`).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/trilhas.ts`
- Lógica pura: `src/lib/trilhas.ts` (`hrefTrilhaValido`, + `trilhas.test.ts`)
- Tela: `src/app/(app)/trilhas/` + `trilhas/[slug]/`
- Invariantes: `src/content/content-invariants.test.ts`
- E2E: `tests/trilhas.spec.ts`
- Relacionadas: [[US-005-diagnostico]] (1º passo), [[US-006-biblioteca]], [[US-013-aulas-video]] (ligar aulas quando existirem)
