# US-006 — Biblioteca de 7 micro-desafios
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Núcleo — conteúdo · **Fase:** 0 (MVP)
**Prioridade:** Alta (é o acervo prático central do curso)

## Contexto
Os 7 micro-desafios são o repertório concreto que a usuária aplica na conversa. Cada um precisa
deixar explícito **quando NÃO usar** — é onde o guardrail de marca vive no conteúdo (não procurar
quem bloqueou/pediu distância). Conteúdo estático tipado; tela burra.

## 1. O que quero
Como usuária, quero **navegar pelos 7 micro-desafios** e abrir cada um com objetivo, passo a passo,
**quando usar / quando NÃO usar**, frases prontas e o erro comum a evitar — para aplicar com
segurança na conversa certa.

## 2. Como
Lista em `/biblioteca` e detalhe em `/biblioteca/[slug]`, a partir de `src/content/micro-desafios.ts`
(slugs: `saudade`, `cleopatra`, `curiosidade`, `inversao`, `vinculo`, `limite`,
`intimidade-profunda`). Cada desafio traz `objetivo`, `quandoUsar`, `quandoNaoUsar`, `passoAPasso`,
`frases` e `erroComum` (errado × melhor). Lookup por `getMicroDesafio(slug)`; slug inexistente →
`not-found`. Invariantes garantem slugs únicos e a presença de `quandoNaoUsar`.

## 3. O que NÃO quero
- **Guardrail de marca:** todo desafio precisa de `quandoNaoUsar` cobrindo os sinais vermelhos
  (bloqueou, pediu para não procurar, desrespeito, está em outro relacionamento).
- Slug de detalhe que não exista no conteúdo (deve dar `not-found`, não crash).
- Frase que ensine cobrança/textão/desespero como técnica.
- Slugs duplicados no acervo (invariante deve barrar).

## 4. Como validar
- [ ] Dado `/biblioteca`, quando carrega, então lista os 7 micro-desafios.
- [ ] Dado um slug válido, quando abro `/biblioteca/[slug]`, então vejo objetivo, passo a passo, frases e erro comum.
- [ ] Dado um slug inexistente, quando acesso, então recebo `not-found` (não crash).
- [ ] Dado qualquer desafio, quando leio, então há uma seção "quando NÃO usar" com os sinais vermelhos.
- [ ] Dado as invariantes de conteúdo, quando rodam, então os 7 slugs são únicos e nenhum campo obrigatório está vazio.

## Definição de Pronto (DoD)
- [ ] Invariantes de conteúdo (slugs únicos, `quandoNaoUsar` presente) verdes.
- [ ] `getMicroDesafio` resolve slug válido e retorna `undefined` para inexistente.
- [ ] Detalhe com `not-found` para slug fora do acervo.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/micro-desafios.ts` (`getMicroDesafio`)
- Tela: `src/app/(app)/biblioteca/` + `biblioteca/[slug]/`
- Invariantes: `src/content/content-invariants.test.ts`
- Relacionadas: [[US-005-diagnostico]] (sugere micro-desafios), [[US-011-trilhas]] (liga por slug)
