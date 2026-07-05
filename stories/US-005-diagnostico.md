# US-005 — Diagnóstico da situação
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Núcleo — ferramentas de decisão · **Fase:** 0 (MVP)
**Prioridade:** Alta (é o coração do guardrail de marca)

## Contexto
O Diagnóstico é onde o app materializa **estratégia ≠ manipulação**: ele precisa **segurar** a
usuária quando há sinal vermelho (bloqueio, pedido de espaço, comprometido com outra, desrespeito),
em vez de empurrar reaproximação. A classificação é lógica pura testável (`classificar`), sem tocar
infra.

## 1. O que quero
Como usuária, quero **responder 8 perguntas** sobre a minha situação amorosa e receber um veredito
claro — **verde** (há reciprocidade, estimular), **amarelo** (interesse instável, cautela) ou
**vermelho** (não insistir) — com orientações e micro-desafios sugeridos, para saber se ajo ou
recuo.

## 2. Como
Questionário em `src/content/diagnostico.ts`; a classificação **pura** vive em
`src/lib/diagnostico.ts` (`classificar`). **Gatilhos vermelhos têm prioridade absoluta** sobre a
pontuação: desrespeito, comprometido com outra, pedido de espaço, ou falta clara de reciprocidade
(ela puxa tudo e não há retorno). Sem gatilho, pontua proximidade/iniciativa/reciprocidade →
**verde** (pontos ≥ 4, com micro-desafios sugeridos) ou **amarelo** (< 4, orientação de cautela). A
tela (`diagnostico-quiz.tsx`) só coleta respostas e exibe o resultado — não calcula.

## 3. O que NÃO quero
- **Guardrail de marca:** em qualquer gatilho vermelho, forçar "não insistir" — sugestões vazias,
  nunca micro-desafio de reaproximação. Estratégia não é perseguir.
- Deixar a pontuação "amaciar" um sinal vermelho (o gatilho vence sempre).
- Calcular a classificação dentro do componente/Server Action (vem de `src/lib`, pura).
- Texto de resultado que soe como técnica de manipulação/controle.

## 4. Como validar
- [ ] Dado desrespeito **ou** comprometido **ou** pediu espaço, quando classifico, então cor = vermelho e sugestões vazias.
- [ ] Dado ela puxa tudo e sem reciprocidade, quando classifico, então cor = vermelho (gatilho de reciprocidade).
- [ ] Dado um sinal vermelho **junto** com respostas positivas, quando classifico, então ainda é vermelho (gatilho > pontuação).
- [ ] Dado reciprocidade + proximidade (pontos ≥ 4), quando classifico, então cor = verde com sugestões.
- [ ] Dado interesse instável (pontos < 4, sem gatilho), quando classifico, então cor = amarelo com orientação de cautela.

## Definição de Pronto (DoD)
- [ ] `classificar` coberta por testes puros incl. precedência do gatilho vermelho (`diagnostico.test.ts`).
- [ ] E2E de smoke do quiz até o resultado (`mvp.spec.ts`).
- [ ] Guardrail de marca verificado no texto/sugestões do resultado vermelho.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/diagnostico.ts`
- Lógica pura: `src/lib/diagnostico.ts` (`classificar`, + `diagnostico.test.ts`)
- Tela: `src/app/(app)/diagnostico/` (componente `src/components/diagnostico-quiz.tsx`)
- E2E: `tests/mvp.spec.ts`
- Relacionadas: [[US-006-biblioteca]] (sugestões), [[US-008-checklist]] (mesmo guardrail), [[US-011-trilhas]] (1º passo)
