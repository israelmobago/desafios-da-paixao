# US-008 — Checklist antes de enviar
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Ferramentas de decisão · **Fase:** 4
**Prioridade:** Alta (freia o envio impulsivo — núcleo da marca)

## Contexto
O momento de maior risco é o impulso de mandar mensagem por ansiedade. O Checklist é o freio: 7
perguntas que separam **estratégia** de **ansiedade**, com uma **regra dura** — qualquer sinal
vermelho (guardrail) manda **esperar**, não importa o resto. Avaliação pura testável.

## 1. O que quero
Como usuária, quero **antes de enviar** responder 7 perguntas rápidas e saber se a mensagem sai de
**estratégia** ou de **ansiedade** — recebendo um veredito: **enviar**, **reescrever** ou
**esperar** — para não mandar algo de que vou me arrepender.

## 2. Como
Perguntas sim/não em `src/content/checklist.ts`; algumas marcadas como `guardrail` (sinais
vermelhos: bloqueou / pediu espaço / comprometido). A avaliação **pura** `avaliarChecklist`
(`src/lib/checklist.ts`) aplica: **qualquer guardrail aceso → `esperar`**, independentemente do
resto. Sem guardrail, conta os sinais de ansiedade: **≥4 → esperar**, **≥2 → reescrever**, senão
**→ enviar**. Tela client interativa (espelha `diagnostico-quiz.tsx`), **sem persistência**.

## 3. O que NÃO quero
- **Guardrail de marca:** guardrail aceso **sempre** resulta em `esperar`, mesmo com o resto
  perfeito — nunca liberar envio nesse caso.
- Veredito `enviar` quando o texto sai de medo de perder (≥4 sinais → esperar).
- Calcular o veredito fora de `src/lib` (a tela não decide).
- Persistir as respostas (é uma checagem de momento, sem estado).

## 4. Como validar
- [ ] Dado um guardrail aceso, quando avalio, então veredito = `esperar` (mesmo com o resto ok).
- [ ] Dado guardrail aceso **e** vários sinais de ansiedade, quando avalio, então ainda é `esperar` (guardrail vence).
- [ ] Dado ≥4 sinais de ansiedade (sem guardrail), quando avalio, então veredito = `esperar`.
- [ ] Dado 2–3 sinais de ansiedade, quando avalio, então veredito = `reescrever`.
- [ ] Dado nenhum sinal, quando avalio, então veredito = `enviar`.

## Definição de Pronto (DoD)
- [ ] `avaliarChecklist` coberta por testes puros nos 4 vereditos + precedência do guardrail (`checklist.test.ts`).
- [ ] Card do Checklist `disponivel` na home apontando para `/checklist`.
- [ ] Smoke da tela interativa (responder → ver veredito).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/checklist.ts`
- Lógica pura: `src/lib/checklist.ts` (`avaliarChecklist`, + `checklist.test.ts`)
- Tela: `src/app/(app)/checklist/`
- Relacionadas: [[US-005-diagnostico]] (mesmo guardrail), [[US-007-gerador]] (checar a frase antes), [[US-009-diario]]
