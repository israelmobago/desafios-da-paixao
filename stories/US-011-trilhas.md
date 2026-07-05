# US-011 — Trilhas por situação
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Escolher a minha situação (ele sumiu, reconquistar o ex, algo casual, relação fria, despertar
interesse) e seguir uma trilha guiada que me leva pelas telas certas, na ordem certa.

## 2. Como
5 trilhas em `src/content/trilhas.ts`, cada uma com passos que apontam para rotas que já existem
(diagnóstico, biblioteca, gerador, diário, checklist). A validação pura `hrefTrilhaValido`
(`src/lib/trilhas.ts`) garante que todo passo aponta para uma rota real; checado nas invariantes
de conteúdo. Telas `/trilhas` (lista) e `/trilhas/[slug]` (detalhe).

## 3. O que NÃO quero
- **Guardrail de marca:** quando há risco de insistência (ele sumiu / reconquistar o ex), o
  **primeiro passo é o Diagnóstico** — que segura "não insistir" em sinal vermelho. A trilha para
  ali se houver bloqueio/pedido de espaço.
- Passo apontando para rota inexistente (quebra `hrefTrilhaValido`).
- Slug de trilha inexistente navegável (404 quebrado).

## 4. Como validar
- [ ] Dado `/trilhas`, quando carrega, então lista as 5 trilhas por situação.
- [ ] Dado qualquer passo de qualquer trilha, quando valido, então `hrefTrilhaValido` é true (rota real).
- [ ] Dado uma trilha de risco (ele sumiu / reconquistar), quando abro, então o 1º passo é o Diagnóstico.
- [ ] Dado um slug inexistente, quando acesso `/trilhas/[slug]`, então recebo not-found (não crash).

## Rastreabilidade
- Conteúdo: `src/content/trilhas.ts`
- Lógica pura: `src/lib/trilhas.ts` (`hrefTrilhaValido`, + `trilhas.test.ts`)
- Tela: `src/app/(app)/trilhas/` + `trilhas/[slug]/`
- Invariantes: `src/content/content-invariants.test.ts`
- E2E: `tests/trilhas.spec.ts`
