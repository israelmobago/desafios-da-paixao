# US-007 — Gerador de frases
**Status:** shipped (main)
**Persona:** Usuária (logada)
**Épico:** Núcleo — ferramentas · **Fase:** 0 (MVP)
**Prioridade:** Média-alta (tira a usuária do "branco" na hora de escrever)

## Contexto
Na hora de mandar a mensagem, muita gente trava. O Gerador entrega opções prontas conforme o
contexto (situação × estado × objetivo × tom), sempre dentro da marca — inclusive o objetivo
"impor um limite" é firmeza **sem** ameaça. Seleção pura testável, com `default` garantido.

## 1. O que quero
Como usuária, quero **escolher situação × estado × objetivo × tom** e receber **3 frases** prontas
sob medida para mandar, sem ter que inventar o texto do zero.

## 2. Como
Eixos em `src/content/gerador.ts` (situações, estados, objetivos, tons). A seleção **pura**
`gerarFrases` (`src/lib/gerador.ts`) indexa por **objetivo** (chave principal) e **tom** (variação),
sempre com um `default` de fallback quando não há variação específica do tom — então **nunca**
retorna vazio. A tela só coleta as escolhas e exibe as frases (via `FraseCard`), sem selecionar.

## 3. O que NÃO quero
- **Guardrail de marca:** nenhuma frase ensina cobrança, chantagem, textão de desespero ou
  manipulação — "impor um limite" é firmeza respeitosa, sem ameaça.
- Combinação sem frase (todo objetivo tem `default` — resultado nunca vazio).
- Selecionar as frases dentro do componente (vem de `src/lib`, pura).

## 4. Como validar
- [ ] Dado situação/estado/objetivo/tom válidos, quando gero, então recebo 3 frases.
- [ ] Dado um objetivo sem variação para o tom escolhido, quando gero, então caio no `default` (nunca vazio).
- [ ] Dado qualquer combinação de eixos válidos, quando gero, então o resultado tem pelo menos uma frase.
- [ ] Dado o objetivo "impor um limite", quando gero, então as frases são firmes e respeitosas, sem ameaça.

## Definição de Pronto (DoD)
- [ ] `gerarFrases` coberta por testes puros incl. fallback para `default` (`gerador.test.ts`).
- [ ] Guardrail de marca revisado nas frases de cada objetivo (sobretudo "limite").
- [ ] Smoke da tela (escolher eixos → ver 3 frases).
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Conteúdo: `src/content/gerador.ts`
- Lógica pura: `src/lib/gerador.ts` (`gerarFrases`, + `gerador.test.ts`)
- Tela: `src/app/(app)/gerador/` (`FraseCard`)
- Relacionadas: [[US-005-diagnostico]], [[US-008-checklist]] (checar antes de enviar), [[US-011-trilhas]]
