# US-014 — Nav mobile + polish (Slice F)
**Status:** planned
**Persona:** Usuária

## 1. O que quero
Chegar a todas as áreas do app pelo celular (hoje algumas ficam fora da navegação) e ter uma
experiência acabada: telas de erro/carregando, títulos/SEO por página e a home toda liberada.

## 2. Como
**Nav mobile:** hoje o bottom-nav mostra só `NAV.slice(0,5)` em `sidebar.tsx`, mas já há 8 rotas —
Diário, Plano e Trilhas ficam de fora no mobile. Repensar a navegação (ex.: item "Mais"/overflow ou
agrupamento) para alcançar todas as rotas. **Polish:** metadata/SEO por rota, estados de
`error`/`loading`, home com todos os cards `disponivel`, e as seções de FAQ/bônus (rascunho).

## 3. O que NÃO quero
- Deixar qualquer rota logada inacessível no mobile.
- Regressão de a11y/mobile (respeitar a skill `/mobile-first`).
- Marcar card como `disponivel` apontando para rota ainda inexistente.
- Pode virar **2 histórias** (nav mobile vs. polish) se preferir granularidade no PR.

## 4. Como validar   (testes a criar — bloco vira os Red)
- [ ] Dado o app no mobile, quando abro a navegação, então alcanço todas as 8 rotas (incl. Diário/Plano/Trilhas).
- [ ] Dado uma rota que lança erro, quando ocorre, então vejo uma tela de `error` amigável (não crash branco).
- [ ] Dado uma rota, quando carrega, então tem `metadata`/título próprio.
- [ ] Dado a home, quando carrega, então nenhum card fica `em-breve` (todos `disponivel`).

## Rastreabilidade
- Nav: `src/components/sidebar.tsx` (`NAV.slice(0,5)` → repensar)
- Conteúdo: `src/content/areas.ts` (status dos cards)
- Telas: `error.tsx`/`loading.tsx` por rota, `metadata` por página (a criar)
- Skill: `/mobile-first` antes de finalizar
