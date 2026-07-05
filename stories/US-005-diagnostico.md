# US-005 — Diagnóstico da situação
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Responder 8 perguntas sobre a minha situação amorosa e receber um veredito claro — **verde**
(há reciprocidade, estimular), **amarelo** (interesse instável, cautela) ou **vermelho** (não
insistir) — com orientações e micro-desafios sugeridos.

## 2. Como
Questionário em `src/content/diagnostico.ts`; a classificação pura vive em
`src/lib/diagnostico.ts` (`classificar`). Gatilhos vermelhos têm prioridade absoluta: desrespeito,
comprometido com outra, pedido de espaço, ou falta clara de reciprocidade (ela puxa tudo). Fora
isso, pontua proximidade/iniciativa/reciprocidade → verde (≥4) ou amarelo.

## 3. O que NÃO quero
- **Guardrail de marca:** em qualquer gatilho vermelho, forçar "não insistir" — nunca sugerir
  micro-desafios de reaproximação (sugestões = []). Estratégia não é perseguir.
- Deixar a pontuação "amaciar" um sinal vermelho.
- Calcular a classificação dentro do componente/Server Action (tem de vir de `src/lib`).

## 4. Como validar
- [ ] Dado desrespeito/comprometido/pediu espaço, quando classifico, então cor = vermelho e sugestões vazias.
- [ ] Dado ela puxa tudo e sem reciprocidade, quando classifico, então cor = vermelho.
- [ ] Dado reciprocidade + proximidade (pontos ≥ 4), quando classifico, então cor = verde com sugestões.
- [ ] Dado interesse instável (pontos < 4, sem gatilho), quando classifico, então cor = amarelo com orientação de cautela.

## Rastreabilidade
- Conteúdo: `src/content/diagnostico.ts`
- Lógica pura: `src/lib/diagnostico.ts` (+ `diagnostico.test.ts`)
- Tela: `src/app/(app)/diagnostico/` (componente `src/components/diagnostico-quiz.tsx`)
- E2E: `tests/mvp.spec.ts`
