# US-014 — Navegação mobile + polish de lançamento
**Status:** shipped (PR #12)
**Persona:** Usuária (logada)
**Épico:** Lançamento & polish · **Fase:** 5
**Prioridade:** Alta (é o acabamento que fecha o app para o lançamento)

## Contexto
Ao longo dos slices, o número de rotas cresceu mais rápido que a navegação. O bottom-nav mobile
mostra só `NAV.slice(0, 5)` (`src/components/sidebar.tsx`), mas já há 8 rotas na área logada —
**Diário, Plano e Trilhas ficam inacessíveis pelo menu no celular**, o caso de uso primário do
público (35+, majoritariamente mobile). Além disso faltam acabamentos transversais (SEO, estados
de erro/carregando, home 100% liberada) antes de considerar o app "pronto". FAQ e Bônus, antes
embutidos aqui, viraram histórias próprias ([[US-017-faq]], [[US-018-bonus]]).

## 1. O que quero
Como usuária no celular, quero **alcançar todas as áreas** pelo menu (nada escondido) e ter uma
experiência **acabada** — telas de erro/carregamento amigáveis, títulos/SEO corretos por página, e
a home sem cards "em breve" pendurados — para usar o app com fluidez e confiança.

## 2. Como
**Navegação mobile:**
- Repensar o bottom-nav de `src/components/sidebar.tsx`: hoje `NAV.slice(0, 5)` corta itens.
  Soluções possíveis (decidir na implementação, sem over-engineering): item **"Mais"/overflow**
  que abre as rotas restantes, ou **agrupamento** por seção. Requisito: **toda rota logada
  alcançável** no mobile, com alvos de toque ≥44px e foco visível (skill `/mobile-first`).

**Polish transversal:**
- **SEO/metadata:** `export const metadata` (title/description) por rota que ainda não tem.
- **Estados:** `loading.tsx` e `error.tsx` onde faltarem (sem "tela branca" em erro/carregamento).
- **Home completa:** quando as features das outras histórias estiverem no ar, os cards de `AREAS`
  (`src/content/areas.ts`) passam todos a `disponivel` (o último `em-breve` é a Segurança Emocional,
  entregue por [[US-013-aulas-video]]).
- **A11y/contraste:** revisar contraste AA da paleta e `prefers-reduced-motion`.

## 3. O que NÃO quero
- Qualquer rota logada inacessível pelo menu no mobile (é o bug central que a história corrige).
- Regressão de acessibilidade/mobile — alvos <44px, foco não-visível, contraste abaixo de AA.
- Card `disponivel` apontando para rota inexistente (invariante de conteúdo deve barrar).
- Reescrever a navegação com abstração especulativa — resolver o concreto das 8 rotas (regra dos 3).
- Incluir FAQ/Bônus aqui — são [[US-017-faq]] e [[US-018-bonus]].
- Pode ser dividida em **2 PRs** (nav mobile · polish) se ajudar o review.

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado o app no mobile, quando abro o menu, então alcanço **todas** as rotas logadas (incl. Diário, Plano, Trilhas).
- [ ] Dado os alvos de navegação, quando meço, então todos têm ≥44px e foco visível por teclado.
- [ ] Dado uma rota que lança erro, quando ocorre, então vejo uma `error.tsx` amigável (sem tela branca).
- [ ] Dado uma navegação lenta, quando a rota carrega, então vejo o estado de `loading.tsx`.
- [ ] Dado cada rota, quando inspeciono o `<head>`, então há `metadata` (title/description) própria.
- [ ] Dado a home após as features no ar, quando carrega, então **nenhum** card fica `em-breve`.
- [ ] Dado as invariantes de conteúdo, quando rodam, então todo card `disponivel` tem rota existente.

## Definição de Pronto (DoD)
- [ ] Todas as rotas logadas acessíveis no mobile (E2E/checagem no viewport de celular).
- [ ] `metadata` + `loading`/`error` cobrindo as rotas que faltavam.
- [ ] `AREAS` sem `em-breve`; invariante garante rota para cada `disponivel`.
- [ ] Skill `/mobile-first` aplicada antes de fechar; contraste AA verificado.
- [ ] CI verde → merge no `main`.

## Rastreabilidade
- Nav: `src/components/sidebar.tsx` (`NAV.slice(0, 5)` → repensar overflow/agrupamento)
- Conteúdo/home: `src/content/areas.ts` (status dos cards) + `src/content/content-invariants.test.ts`
- Telas: `error.tsx`/`loading.tsx` por rota + `metadata` por página (a criar/estender)
- Skill: `/mobile-first`
- Relacionadas: [[US-004-dashboard]], [[US-013-aulas-video]], [[US-017-faq]], [[US-018-bonus]]
