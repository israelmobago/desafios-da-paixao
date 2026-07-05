# US-013 — Aulas em vídeo (Slice D)
**Status:** planned
**Persona:** Usuária

## 1. O que quero
Assistir às aulas em vídeo do curso dentro do app — Como usar, Fundamentos e Segurança Emocional —
com a página carregando rápido mesmo antes de eu dar play.

## 2. Como
Tipo `Lesson` novo; conteúdo em `src/content/aulas.ts` (IDs de vídeo **placeholder** até os vídeos
reais existirem). Player como **facade lazy** (`src/components/video-player.tsx`): mostra a capa e
só carrega o iframe pesado no clique; começa com YouTube (adicionar o host ao `frame-src` da CSP em
`next.config.ts`). Rotas `/aulas/como-usar`, `/fundamentos`, `/seguranca`. Invariante de conteúdo:
**toda `Lesson` tem `videoId`**.

## 3. O que NÃO quero
- Carregar o iframe do vídeo no load da página (tem de ser lazy, via facade).
- Host de vídeo fora da CSP `frame-src` (quebra silenciosa do embed).
- `Lesson` sem `videoId` passar batido (invariante tem de falhar).
- **Guardrail de marca:** a aula de Segurança Emocional reforça estratégia ≠ manipulação e o
  "quando não insistir".

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado o catálogo de aulas, quando valido invariantes, então toda Lesson tem `videoId` não-vazio.
- [ ] Dado a página de uma aula, quando carrega sem clique, então o iframe do vídeo ainda NÃO foi montado (facade).
- [ ] Dado o clique no play, quando aciono, então o player real é montado e toca.
- [ ] Dado o host do vídeo, quando checo a CSP, então ele está em `frame-src` de `next.config.ts`.

## Rastreabilidade
- Conteúdo: `src/content/aulas.ts` (a criar) — IDs placeholder
- Componente: `src/components/video-player.tsx` (a criar, facade lazy)
- Config: `frame-src` da CSP em `next.config.ts`
- Telas: `src/app/(app)/aulas/como-usar/`, `/fundamentos/`, `/seguranca/` (a criar)
- Invariantes: estender `src/content/content-invariants.test.ts`
- Nota: vídeos reais/roteiros são pendência do usuário (Slice D fica com IDs placeholder).
