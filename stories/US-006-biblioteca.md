# US-006 — Biblioteca de 7 micro-desafios
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Navegar pelos 7 micro-desafios de conversa e abrir cada um com passo a passo, quando usar / quando
NÃO usar, frases prontas e o erro comum a evitar.

## 2. Como
Lista em `/biblioteca` e detalhe em `/biblioteca/[slug]`, a partir de `src/content/micro-desafios.ts`
(slugs: `saudade`, `cleopatra`, `curiosidade`, `inversao`, `vinculo`, `limite`,
`intimidade-profunda`). Cada desafio traz `objetivo`, `quandoUsar`, `quandoNaoUsar`, `passoAPasso`,
`frases` e `erroComum` (errado × melhor). Lookup por `getMicroDesafio(slug)`.

## 3. O que NÃO quero
- **Guardrail de marca:** todo desafio deve listar `quandoNaoUsar` cobrindo os sinais vermelhos
  (bloqueou, pediu para não procurar, desrespeito, está em outro relacionamento).
- Slug de detalhe que não exista no conteúdo (404 quebrado).
- Frase que ensine cobrança/textão/desespero como técnica.

## 4. Como validar
- [ ] Dado `/biblioteca`, quando carrega, então lista os 7 micro-desafios.
- [ ] Dado um slug válido, quando abro `/biblioteca/[slug]`, então vejo objetivo, passo a passo, frases e erro comum.
- [ ] Dado um slug inexistente, quando acesso, então recebo 404/not-found (não crash).
- [ ] Dado qualquer desafio, quando leio, então há uma seção "quando NÃO usar" com os sinais vermelhos.

## Rastreabilidade
- Conteúdo: `src/content/micro-desafios.ts` (`getMicroDesafio`)
- Tela: `src/app/(app)/biblioteca/` + `biblioteca/[slug]/`
- Invariantes: `src/content/content-invariants.test.ts`
