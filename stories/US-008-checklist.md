# US-008 — Checklist antes de enviar
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Antes de mandar aquela mensagem, responder 7 perguntas rápidas e saber se ela sai de **estratégia**
ou de **ansiedade** — recebendo um veredito: **enviar**, **reescrever** ou **esperar**.

## 2. Como
Perguntas sim/não em `src/content/checklist.ts`; algumas marcadas como `guardrail` (sinais
vermelhos). A avaliação pura `avaliarChecklist` (`src/lib/checklist.ts`) aplica a regra dura:
qualquer guardrail aceso → **esperar** (não enviar), independentemente do resto. Sem guardrail,
conta os sinais de ansiedade: ≥4 → esperar, ≥2 → reescrever, senão → enviar.

## 3. O que NÃO quero
- **Guardrail de marca:** guardrail aceso (bloqueou / pediu espaço / comprometido) **sempre**
  resulta em "esperar", mesmo que todo o resto esteja perfeito. Nunca liberar envio nesse caso.
- Veredito "enviar" quando o texto sai de medo de perder.
- Calcular o veredito fora de `src/lib`.

## 4. Como validar
- [ ] Dado um guardrail aceso, quando avalio, então veredito = esperar (mesmo com o resto ok).
- [ ] Dado ≥4 sinais de ansiedade (sem guardrail), quando avalio, então veredito = esperar.
- [ ] Dado 2–3 sinais de ansiedade, quando avalio, então veredito = reescrever.
- [ ] Dado nenhum sinal, quando avalio, então veredito = enviar.

## Rastreabilidade
- Conteúdo: `src/content/checklist.ts`
- Lógica pura: `src/lib/checklist.ts` (+ `checklist.test.ts`)
- Tela: `src/app/(app)/checklist/`
