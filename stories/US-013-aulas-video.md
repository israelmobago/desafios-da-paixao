# US-013 — Aulas em vídeo (Slice D)
**Status:** planned
**Persona:** Usuária (logada)
**Épico:** Aulas em vídeo · **Fase:** 2
**Prioridade:** Alta (traz o curso em vídeo para dentro do app)

## Contexto
O curso tem aulas em vídeo (Áreas 1, 2 e 6). Embed de YouTube carrega JS pesado por página →
precisa de **facade lazy** por Core Web Vitals (§10), e a CSP precisa liberar o host do vídeo
(§16), senão o embed quebra em silêncio. Os vídeos reais ainda não existem: construímos a
**máquina** com IDs placeholder que você preenche.

## 1. O que quero
Como usuária, quero **assistir às aulas em vídeo** do curso dentro do app — Como usar, Fundamentos
e Segurança Emocional — com a página carregando rápido mesmo antes de eu dar play.

## 2. Como
Tipo `Lesson` (slug, título, `videoId`/`provider`, descrição, área) em `src/content/types.ts`;
conteúdo em `src/content/aulas.ts` (IDs de vídeo **placeholder** até os vídeos reais existirem).
Player como **facade lazy** (`src/components/video-player.tsx`): mostra a capa clicável e só carrega
o iframe pesado **no clique**; provider-agnóstico, começando com YouTube (adicionar o host ao
`frame-src` da CSP em `next.config.ts`, já deixado extensível). Rotas `/aulas/como-usar`,
`/fundamentos`, `/seguranca` (esta reforça estratégia ≠ manipulação). Invariante: **toda `Lesson`
tem `videoId`**; os cards `AREAS` correspondentes viram `disponivel`.

## 3. O que NÃO quero
- Carregar o iframe do vídeo no load da página (tem de ser lazy, via facade — CWV).
- Host de vídeo fora da CSP `frame-src` (quebra silenciosa do embed).
- `Lesson` sem `videoId` passar batido (a invariante tem de falhar).
- **Guardrail de marca:** a aula de Segurança Emocional reforça estratégia ≠ manipulação e o
  "quando não insistir".
- Acoplar a um único provider a ponto de não dar para trocar (fase paga pode exigir URL assinada).

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado o catálogo de aulas, quando valido as invariantes, então toda `Lesson` tem `videoId` não-vazio.
- [ ] Dado a página de uma aula, quando carrega **sem** clique, então o iframe do vídeo ainda **não** foi montado (facade).
- [ ] Dado o clique no play, quando aciono, então o player real é montado e toca.
- [ ] Dado o host do vídeo, quando checo a CSP, então ele está em `frame-src` de `next.config.ts`.
- [ ] Dado os cards das áreas de aula, quando as invariantes rodam, então cada `disponivel` tem rota existente.

## Definição de Pronto (DoD)
- [ ] Tipos → invariantes (Red) → conteúdo (placeholder) → facade player → telas → CSP ajustada.
- [ ] Facade não monta iframe até o clique (verificado em teste/checagem).
- [ ] `AREAS` das aulas `disponivel` só quando a rota existe.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Tipos/Conteúdo: `src/content/types.ts` (`Lesson`), `src/content/aulas.ts` (a criar) — IDs placeholder
- Componente: `src/components/video-player.tsx` (a criar, facade lazy)
- Config: `frame-src` da CSP em `next.config.ts`
- Telas: `src/app/(app)/aulas/como-usar/`, `/fundamentos/`, `/seguranca/` (a criar)
- Invariantes: estender `src/content/content-invariants.test.ts`
- Relacionadas: [[US-011-trilhas]] (ligar aulas por slug), [[US-014-nav-polish]], [[US-020-assinatura-pagamento]] (URL assinada futura)
- Placeholder: vídeos reais/roteiros são pendência do usuário (Slice D fica com IDs placeholder).
