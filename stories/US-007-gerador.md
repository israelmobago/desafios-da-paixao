# US-007 — Gerador de frases
**Status:** shipped (main)
**Persona:** Usuária

## 1. O que quero
Escolher **situação × estado × objetivo × tom** e receber 3 frases prontas sob medida para mandar,
sem ter que inventar o texto do zero.

## 2. Como
Eixos em `src/content/gerador.ts` (situações, estados, objetivos, tons). A seleção pura
`gerarFrases` vive em `src/lib/gerador.ts`: indexa por objetivo (chave principal) e tom (variação),
sempre com um `default` de fallback quando não há variação específica do tom.

## 3. O que NÃO quero
- **Guardrail de marca:** nenhuma frase pode ensinar cobrança, chantagem, textão de desespero ou
  manipulação — o objetivo "impor um limite" é sobre firmeza sem ameaça.
- Combinação sem frase (todo objetivo tem `default`).
- Gerar as frases dentro do componente (a seleção vem de `src/lib`).

## 4. Como validar
- [ ] Dado situação/estado/objetivo/tom válidos, quando gero, então recebo 3 frases.
- [ ] Dado um objetivo sem variação para o tom escolhido, quando gero, então caio no `default` (nunca vazio).
- [ ] Dado o objetivo "impor um limite", quando gero, então as frases são firmes e respeitosas, sem ameaça.

## Rastreabilidade
- Conteúdo: `src/content/gerador.ts`
- Lógica pura: `src/lib/gerador.ts` (+ `gerador.test.ts`)
- Tela: `src/app/(app)/gerador/`
